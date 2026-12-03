import { createHash } from 'node:crypto';
import { readFile, open } from 'node:fs/promises';
import { createServer } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';
import { consentVersion, instrumentVersion, trialLimitSeconds } from '../research-demo/study-config.mjs';
import { validateSurvey } from './research-survey.mjs';

const day = 86_400_000;
const staticFiles = new Map([
  ['/', 'text/html; charset=utf-8'], ['/index.html', 'text/html; charset=utf-8'],
  ['/study.html', 'text/html; charset=utf-8'], ['/lab.css', 'text/css; charset=utf-8'],
  ['/lab.mjs', 'text/javascript; charset=utf-8'], ['/study.mjs', 'text/javascript; charset=utf-8'],
  ['/study-config.mjs', 'text/javascript; charset=utf-8'], ['/locales.mjs', 'text/javascript; charset=utf-8'],
  ['/questionnaire.mjs', 'text/javascript; charset=utf-8'], ['/policies.mjs', 'text/javascript; charset=utf-8'],
  ['/public-facilities-v2.json', 'application/json; charset=utf-8']
]);
const digest = value => createHash('sha256').update(value).digest('hex');
const validCode = value => typeof value === 'string' && /^[0-9A-F]{32}$/.test(value);

export function pilotPolicy(config) {
  const { controller, contact, retentionDays } = config ?? {};
  if (![controller, contact].every(value => typeof value === 'string' && value.trim()) ||
      !Number.isSafeInteger(retentionDays) || retentionDays <= 0 || !Number.isSafeInteger(retentionDays * day + Date.now())) {
    throw new Error('Supply the confirmed study controller, contact and positive retention days.');
  }
  return {
    controller, contact, retentionDays,
    policyId: digest(JSON.stringify([instrumentVersion, consentVersion, controller, contact, retentionDays]))
  };
}

export function openPilotStore(path, now = Date.now) {
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA secure_delete = ON;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS receipts (
      id TEXT PRIMARY KEY, expires INTEGER NOT NULL, state TEXT NOT NULL, was_stored INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS consents (
      receipt TEXT PRIMARY KEY REFERENCES receipts(id) ON DELETE CASCADE,
      version TEXT NOT NULL, accepted INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS responses (
      receipt TEXT PRIMARY KEY REFERENCES receipts(id) ON DELETE CASCADE,
      code TEXT UNIQUE NOT NULL, payload TEXT NOT NULL
    );
  `);
  const removeExpired = db.prepare('DELETE FROM receipts WHERE expires <= ?');
  const getReceipt = db.prepare('SELECT state, expires FROM receipts WHERE id = ?');
  const getPayload = db.prepare('SELECT payload FROM responses WHERE receipt = ?');
  const transaction = work => {
    db.exec('BEGIN IMMEDIATE');
    try {
      const result = work();
      db.exec('COMMIT');
      return result;
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  };

  function complete(input, policy) {
    const { consent, consentedAt, participant, withdrawalCode } = input ?? {};
    if (consent !== policy.policyId || !validCode(withdrawalCode) ||
        !Number.isSafeInteger(consentedAt) ||
        Object.keys(input).some(key => !['consent', 'consentedAt', 'participant', 'withdrawalCode'].includes(key))) return 400;
    try {
      validateSurvey({ schemaVersion: 1, dataset: 'participant-pilot', participants: [participant] });
    } catch {
      return 400;
    }
    if (participant.status !== 'completed' || participant.trials.some(trial =>
      trial.seconds === null || trial.seconds > trialLimitSeconds ||
      (trial.outcome === 'timeout') !== (trial.seconds === trialLimitSeconds) ||
      (trial.workflow === 'A' && (trial.answers.q2 !== 'na' || !['unresolved', 'timeout'].includes(trial.outcome)))
    )) return 400;
    const id = digest(withdrawalCode);
    const payload = JSON.stringify(participant);
    return transaction(() => {
      const when = now();
      removeExpired.run(when);
      const existing = getReceipt.get(id);
      if (existing) return existing.state === 'stored' && getPayload.get(id)?.payload === payload ? 200 : 409;
      const expires = consentedAt + policy.retentionDays * day;
      if (consentedAt > when || expires <= when) return 409;
      if (db.prepare('SELECT code FROM responses WHERE code = ?').get(participant.code)) return 409;
      db.prepare("INSERT INTO receipts VALUES (?, ?, 'stored', 1)").run(id, expires);
      db.prepare('INSERT INTO consents VALUES (?, ?, ?)').run(id, consent, consentedAt);
      db.prepare('INSERT INTO responses VALUES (?, ?, ?)').run(id, participant.code, payload);
      return 201;
    });
  }

  function withdraw(withdrawalCode, policy) {
    if (!validCode(withdrawalCode)) return 400;
    const id = digest(withdrawalCode);
    return transaction(() => {
      const when = now();
      removeExpired.run(when);
      const existing = getReceipt.get(id);
      if (existing) {
        db.prepare('DELETE FROM responses WHERE receipt = ?').run(id);
        db.prepare('DELETE FROM consents WHERE receipt = ?').run(id);
        db.prepare("UPDATE receipts SET state = 'withdrawn' WHERE id = ?").run(id);
      } else {
        db.prepare("INSERT INTO receipts VALUES (?, ?, 'withdrawn', 0)").run(id, when + policy.retentionDays * day);
      }
      return 200;
    });
  }

  function exportDataset() {
    return transaction(() => {
      removeExpired.run(now());
      const participants = db.prepare('SELECT payload FROM responses ORDER BY code').all().map(row => JSON.parse(row.payload));
      const { count } = db.prepare("SELECT count(*) AS count FROM receipts WHERE state = 'withdrawn' AND was_stored = 1").get();
      return { schemaVersion: 1, dataset: 'participant-pilot', participants, withdrawnCount: count };
    });
  }

  return { complete, withdraw, exportDataset, purge: () => removeExpired.run(now()), close: () => db.close() };
}

export function pilotServer(store, policy) {
  const screenConfig = JSON.stringify(policy).replaceAll('<', '\\u003c');
  const security = {
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'content-security-policy': "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"
  };
  return createServer(async (req, res) => {
    const reply = (code, body = '', type = 'application/json; charset=utf-8') => {
      res.writeHead(code, { ...security, 'content-type': type }).end(body);
    };
    const host = '127.0.0.1:' + req.socket.localPort;
    if (req.headers.host !== host) return reply(403);
    const path = new URL(req.url, 'http://' + host).pathname;
    try {
      if (req.method === 'GET' && staticFiles.has(path)) {
        const name = path === '/' ? 'index.html' : path.slice(1);
        let file = await readFile(new URL('../research-demo/' + name, import.meta.url), 'utf8');
        if (name === 'study.html') file = file.replace('id="pilotConfig">null<', 'id="pilotConfig">' + screenConfig + '<');
        return reply(200, file, staticFiles.get(path));
      }
      if (req.method !== 'POST' || !['/api/study/complete', '/api/study/withdraw'].includes(path)) return reply(404);
      if (req.headers.origin !== 'http://' + host || req.headers['content-type']?.split(';')[0] !== 'application/json') {
        return reply(403);
      }
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 8192) {
          reply(413);
          return;
        }
        chunks.push(chunk);
      }
      let input;
      try {
        input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      } catch {
        return reply(400);
      }
      const status = path.endsWith('/complete') ? store.complete(input, policy) : store.withdraw(input?.withdrawalCode, policy);
      reply(status);
    } catch {
      reply(500);
    }
  });
}

async function main() {
  const [command, database, config, output] = process.argv.slice(2);
  if (!database || !['serve', 'export', 'withdraw'].includes(command) || (command === 'serve' && !config) ||
      (command === 'export' && !config) || (command === 'withdraw' && !config) || output) {
    throw new Error('Use serve <database> <policy.json>, export <database> <new-output.json>, or withdraw <database> <policy.json> (code on stdin).');
  }
  const store = openPilotStore(database);
  if (command === 'serve') {
    const policy = pilotPolicy(JSON.parse(await readFile(config, 'utf8')));
    store.purge();
    const server = pilotServer(store, policy);
    server.listen(43776, '127.0.0.1', () => console.log('Private facilitator pilot: http://127.0.0.1:43776/study.html'));
    const timer = setInterval(() => store.purge(), 60 * 60 * 1000).unref();
    server.once('close', () => {
      clearInterval(timer);
      store.close();
    });
  } else {
    try {
      if (command === 'export') {
        const file = await open(config, 'wx', 0o600);
        try {
          await file.writeFile(JSON.stringify(store.exportDataset(), null, 2) + '\n');
        } finally {
          await file.close();
        }
      } else {
        const policy = pilotPolicy(JSON.parse(await readFile(config, 'utf8')));
        const chunks = [];
        for await (const chunk of process.stdin) chunks.push(chunk);
        if (store.withdraw(Buffer.concat(chunks).toString('utf8').trim(), policy) !== 200) {
          throw new Error('Invalid withdrawal code.');
        }
      }
    } finally {
      store.close();
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
