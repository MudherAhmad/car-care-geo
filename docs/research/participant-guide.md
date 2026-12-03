# Participant instructions · Deltagarinstruktion · تعليمات المشاركة

Mudher Ahmad · Draft P1 · 2026-12-02

## English

This study explores how people understand address verification for vehicle pickup. You will try two versions using fictional addresses. In one version, the workflow stops when the address cannot be verified. In the other, you can select a map point and send it for manual review. Use only the address supplied in each task. State whether the location was verified, sent for review or left unresolved, then answer the five questions.

Participation in a future pilot is voluntary. You can skip questions and stop the session. The research record is intended to include a study code, task sequence, outcome, duration and answers. It excludes your real address and current location. The public lab is a preview and sends no questionnaire answers.

## Svenska

Studien undersöker hur deltagare förstår adresskontroll vid hämtning av fordon. Du provar två versioner med fiktiva adresser. I den ena tar arbetsflödet slut om adressen inte går att verifiera. I den andra kan du välja en punkt på kartan och skicka den för manuell granskning. Använd bara adressen som står i uppgiften. Ange om platsen verifierades, skickades för granskning eller förblev olöst. Svara sedan på de fem frågorna.

Deltagande i en framtida pilot är frivilligt. Du kan hoppa över frågor och avbryta. I forskningsunderlaget planeras en studiekod, uppgiftsordning, resultat, tid och svar. Din riktiga adress och nuvarande position ingår inte. Det offentliga labbet visar en förhandsversion och skickar inga enkätsvar.

## العربية

تدرس هذه التجربة كيف يفهم المشاركون التحقق من عنوان استلام المركبة. ستجرّب نسختين باستخدام عناوين خيالية. في الأولى تتوقف المهمة عند تعذّر التحقق من العنوان. وفي الثانية يمكنك اختيار نقطة على الخريطة وإرسالها للمراجعة اليدوية. استخدم العنوان المحدد في المهمة فقط. بيّن ما إذا جرى التحقق من الموقع، أو أُرسل للمراجعة، أو ظل غير محسوم، ثم أجب عن الأسئلة الخمسة.

المشاركة في الدراسة التجريبية المستقبلية طوعية. يمكنك تجاوز الأسئلة أو إيقاف الجلسة. يُخطط لتسجيل رمز دراسة وترتيب المهمات والنتيجة والمدة والإجابات. ولا يشمل التسجيل عنوانك الحقيقي أو موقعك الحالي. يعرض المختبر العام نسخة معاينة ولا يرسل أي إجابات.

## Study team

Use the [question items and response scale](evaluation-and-survey.md) with the [analysis plan](survey-analysis-plan.md). The participant text is a draft for bilingual cognitive testing. Participants should paraphrase the difference between verified and awaiting review and explain the meaning of the middle and not-applicable response options. Record translation issues by item, locale, diagnosis and revision. Open enrollment only after participant materials describe the applicable consent process, retention period and means of withdrawal.

Run the [fictional rehearsal](https://car-care-geo-research.vercel.app/study.html?lang=en) in English, [Swedish](https://car-care-geo-research.vercel.app/study.html?lang=sv) or [Arabic](https://car-care-geo-research.vercel.app/study.html?lang=ar). Vary the first scenario and AB/BA order independently to exercise all four assignments. The timer starts only at the explicit start button. A timeout ends the task and opens the optional questions. Workflow A automatically records the pin-placement item as not applicable. Conduct 3-4 supervised wording and device checks, with each language represented, before recruiting for the main pilot. Use bilingual review and participant paraphrasing for equivalence. Record wording issues separately from task records and retain the instrument version used.

## Private facilitated collection

The collector runs only on the facilitator's computer. Fill a private policy JSON with the confirmed `controller`, `contact` and integer `retentionDays`. Review the consent text in all three languages and determine whether an ethics review or other approval is required before inviting participants. Complete those decisions and confirm local access and backup arrangements. The public rehearsal cannot send records.

Run `node scripts/research-pilot.mjs serve path/to/pilot.sqlite path/to/policy.json` with Node 24, then open the printed loopback address on that computer. The participant reads the configured contact and retention information, then selects the adult agreement button or declines. The server stores completed responses after submission and uses a separate table for the consent version and timestamp. The participant receives a withdrawal code. The same browser can request removal, and the facilitator can use `node scripts/research-pilot.mjs withdraw path/to/pilot.sqlite path/to/policy.json` with the code provided on standard input.

Use `node scripts/research-pilot.mjs export path/to/pilot.sqlite path/to/new-private-export.json` to produce the input for the analysis script. The collector removes expired records while it is running and during export. Keep the database and exports outside Git in restricted local storage. Apply the same retention and withdrawal decisions to any copies the team exports or backs up. The public report uses reviewed group statistics.
