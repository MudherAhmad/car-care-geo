# Participant instructions · Deltagarinstruktion · تعليمات المشاركة

Mudher Ahmad · Draft P2 · 2026-12-03

## English

Imagine that a vehicle pickup app cannot confirm the address. Try two ways to handle this situation using fictional locations. Read each task before starting its 90-second clock. In one task, finish with the address unresolved. In the other, choose the spot where the vehicle should arrive and send it for review. After each task, you may answer or skip the five questions.

Participation in a future pilot is voluntary. You can skip questions and stop the session. The research record is intended to include a study code, task sequence, outcome, duration and answers. It excludes your real address and current location. The public lab is a preview and sends no questionnaire answers.

## Svenska

Tänk dig att en app för bilhämtning inte kan bekräfta adressen. Prova två sätt att hantera situationen med fiktiva platser. Läs varje uppgift innan du startar tidtagningen på 90 sekunder. I den ena uppgiften avslutar du med adressen olöst. I den andra väljer du platsen dit bilen ska komma och skickar den för granskning. Du kan svara på eller hoppa över de fem frågorna efter varje uppgift.

Deltagande i en framtida pilot är frivilligt. Du kan hoppa över frågor och avbryta. I forskningsunderlaget planeras en studiekod, uppgiftsordning, resultat, tid och svar. Din riktiga adress och nuvarande position ingår inte. Det offentliga labbet visar en förhandsversion och skickar inga enkätsvar.

## العربية

تخيّل أن تطبيقًا لاستلام سيارتك تعذّر عليه تأكيد العنوان. جرّب طريقتين للتعامل مع هذا الموقف باستخدام مواقع خيالية. اقرأ كل مهمة قبل تشغيل مؤقتها البالغ ٩٠ ثانية. في إحدى المهمتين تُنهي المهمة والعنوان غير محسوم. وفي الأخرى تختار المكان الذي ينبغي أن تصل إليه السيارة وترسله للمراجعة. بعد كل مهمة يمكنك الإجابة عن الأسئلة الخمسة أو تجاوزها.

المشاركة في الدراسة التجريبية المستقبلية طوعية. يمكنك تجاوز الأسئلة أو إيقاف الجلسة. يُخطط لتسجيل رمز دراسة وترتيب المهمات والنتيجة والمدة والإجابات. ولا يشمل التسجيل عنوانك الحقيقي أو موقعك الحالي. يعرض المختبر العام نسخة معاينة ولا يرسل أي إجابات.

## Study team

Use the [question items and response scale](evaluation-and-survey.md) with the [analysis plan](survey-analysis-plan.md). Ask independent bilingual reviewers who have not seen the English source to translate the Arabic and Swedish questions and all five response anchors back into English. Reconcile shifts in meaning or intensity before the pre-pilot. On physical phones, ask three to four volunteers across the three languages to explain the consent text, the intended vehicle access point, the difference between pending review and verified, and the middle and not-applicable options in their own words. Record issues by item, locale and revision. Keep translation and think-aloud checks out of the timed analysis.

Run the [fictional rehearsal](https://car-care-geo-research.vercel.app/study.html?lang=en) in English, [Swedish](https://car-care-geo-research.vercel.app/study.html?lang=sv) or [Arabic](https://car-care-geo-research.vercel.app/study.html?lang=ar). Vary the first scenario and AB/BA order independently to exercise all four assignments. The timer starts only at the explicit start button. A timeout ends the task and opens the optional questions. Workflow A automatically records the pin-placement item as not applicable. Conduct 3-4 supervised wording and device checks, with each language represented, before recruiting for the main pilot. Use bilingual review and participant paraphrasing for equivalence. Record wording issues separately from task records and retain the instrument version used.

## Private facilitated collection

The collector runs only on the facilitator's computer. Fill a private policy JSON with the confirmed `controller`, `contact` and integer `retentionDays`. Review the consent text in all three languages and determine whether an ethics review or other approval is required before inviting participants. Complete those decisions and confirm local access and backup arrangements. The public rehearsal cannot send records.

Run `node scripts/research-pilot.mjs serve path/to/pilot.sqlite path/to/policy.json` with Node 24, then open the printed loopback address on that computer. The consent screen presents purpose, task duration, foreseeable inconvenience, expected benefit, contact, retention and withdrawal. Before submission, participants can leave and clear the draft from the tab. After submission, participants can request removal using the browser or a withdrawal code they share with the facilitator. The server stores consent separately from task responses and prevents repeated submissions with the same receipt or participant code. This check operates at the server. It does not identify a person who starts again with a fresh code. For a facilitated pilot assign one session per invitation and mark the invitation as used separately from task data, with no identity fields added to the study instrument.

Use `node scripts/research-pilot.mjs export path/to/pilot.sqlite path/to/new-private-export.json` to produce the input for the analysis script. Use `node scripts/research-pilot.mjs withdraw path/to/pilot.sqlite path/to/policy.json` with the code on standard input for a facilitator request. The collector removes expired records while it is running and during export. SQLite has secure deletion enabled, and its database file and JSON exports are readable on the host. Before collecting real responses, verify that the chosen location is encrypted at rest and accessible only to the authorized study team. Apply the same retention and withdrawal process to exports and backups. Record the evidence for the actual collection device. The public report uses reviewed group statistics.

Before any real recruitment, run the following checks on the planned setup with synthetic data:

1. Stop before submission and verify that the draft clears and the response and consent tables remain empty. Submit another rehearsal, withdraw it and verify table deletion, export exclusion and replay rejection. A temporary hashed receipt marker is retained to prevent replay.
2. Block the submit request, then reload the same tab, restore the connection and retry. Verify one record, one receipt and a confirmed completion screen. Distinguish an unavailable remote device from the facilitator's local loopback address, which can work without internet.
3. Use a phone for wording and browser-state checks on the public rehearsal. The loopback collector can only be used on its host. Conduct real collection on the approved facilitator workstation unless the study separately arranges and verifies a phone collection path.
