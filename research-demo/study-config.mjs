export const instrumentVersion = '2026-12-03.1';
export const consentVersion = '2026-12-03.2';
export const scenarioIds = ['dock', 'courtyard'];
export const trialLimitSeconds = 90;

// Each fictional diagram has two plausible locations and one scored target.
export const studyScenarios = {
  dock: { correctPin: 0 },
  courtyard: { correctPin: 1 }
};

export const studyLocales = {
  en: {
    title: 'Help us find the pickup spot',
    intro: 'Imagine you have booked a vehicle pickup and the address could not be found. Try two ways to finish the task.',
    start: 'Start rehearsal', order: 'Workflow order', firstSite: 'First fictional site',
    language: 'Language', back: 'Research Lab', task: 'Task', workflow: 'Workflow',
    both: 'The pickup address could not be confirmed.',
    block: 'Choose “Finish unresolved” to end the task with the address still unresolved.',
    recovery: 'Choose a proposed pickup point on the diagram and send it for manual review. The address and booking stay unconfirmed.',
    finish: 'Finish unresolved', review: 'Send for review', alternate: 'Finish without a pin',
    pinGroup: 'Fictional site diagram', help: 'Show task hint', assistance: 'Hint used',
    recoveryHint: 'Compare the details in the task with the two labels on the diagram before choosing.',
    questionTitle: 'Questions after this task', save: 'Save and continue', done: 'Complete rehearsal',
    timeout: 'The task time expired.', sent: 'The proposed pickup point is awaiting manual review. The address and booking stay unconfirmed.',
    pinNotApplicable: 'This workflow has no map pin, so this question does not apply.',
    unresolved: 'The address remains unresolved.', final: 'Rehearsal complete',
    finalNote: 'Thank you for trying both tasks. Your answers stayed in this tab. The download is a test file.',
    download: 'Download synthetic JSON', restart: 'Start another rehearsal',
    ready: 'Read the task before you begin', begin: 'Start timed task', time: 'Time left',
    discard: 'Leave and discard', declined: 'You left the session',
    declinedNote: 'The session data has been cleared from this tab.', decline: 'No thanks',
    before: 'There are two fictional tasks and five optional questions after each. Each task allows up to 90 seconds once you start it. The rehearsal is stored in this tab and sends no answers.',
    pilotBefore: 'Imagine that a vehicle pickup app cannot confirm the address. We are testing two ways to handle this situation using fictional locations. Each task allows up to 90 seconds after you start it. The optional questions are untimed. You may skip questions or leave without giving a reason. We save a random code, task choices, times and answers. Please use only the fictional information shown.',
    studyImpact: 'The timer or fictional task may cause mild frustration. We do not expect a direct benefit to you. Short summaries may help improve pickup workflows. Public results are reported as group statistics.',
    consent: 'I am 18 or older and agree to take part', coordinator: 'Study contact',
    retention: 'Maximum retention in days', rights: 'You can leave before sending. After sending, keep your withdrawal code or contact the study team. Published group statistics may already include your responses.',
    sending: 'Sending your answers', retry: 'Try sending again', failed: 'The study receipt has not been confirmed. Your answers remain in this tab.',
    receipt: 'Thank you. Your study answers were recorded.', keepCode: 'Keep this withdrawal code until the retention period ends.',
    withdraw: 'Withdraw submitted answers', confirmWithdraw: 'Confirm withdrawal', keepAnswers: 'Keep my answers',
    withdrawn: 'Your submitted answers were removed.', withdrawFailed: 'Withdrawal was not confirmed. Try again or use the study contact.',
    scenarios: {
      dock: { label: 'Depot', target: 'Arrange vehicle pickup at the loading dock beside the gate.', pins: ['Loading dock by the gate', 'Office entrance by the road'] },
      courtyard: { label: 'Workshop', target: 'Arrange vehicle pickup at the courtyard entrance behind the workshop.', pins: ['Workshop entrance on the main road', 'Courtyard entrance behind the workshop'] }
    }
  },
  sv: {
    title: 'Hjälp oss att hitta hämtplatsen',
    intro: 'Tänk dig att du bokat hämtning av en bil och att adressen inte hittas. Prova två sätt att slutföra uppgiften.',
    start: 'Starta testkörningen', order: 'Arbetsflödenas ordning', firstSite: 'Första fiktiva platsen',
    language: 'Språk', back: 'Forskningslabbet', task: 'Uppgift', workflow: 'Arbetsflöde',
    both: 'Hämtadressen kunde inte bekräftas.',
    block: 'Välj ”Avsluta som olöst” för att avsluta uppgiften med adressen fortfarande olöst.',
    recovery: 'Välj en föreslagen hämtplats i skissen och skicka den för manuell granskning. Adressen och bokningen är fortfarande obekräftade.',
    finish: 'Avsluta som olöst', review: 'Skicka för granskning', alternate: 'Avsluta utan kartnål',
    pinGroup: 'Skiss av den fiktiva platsen', help: 'Visa ledtråd', assistance: 'Ledtråd använd',
    recoveryHint: 'Jämför detaljerna i uppgiften med de två platsnamnen i skissen innan du väljer.',
    questionTitle: 'Frågor efter uppgiften', save: 'Spara och fortsätt', done: 'Slutför testkörningen',
    timeout: 'Tiden för uppgiften tog slut.', sent: 'Den föreslagna hämtplatsen väntar på manuell granskning. Adressen och bokningen är fortfarande obekräftade.',
    pinNotApplicable: 'Den här metoden saknar kartnål, så frågan är inte tillämplig.',
    unresolved: 'Adressen är fortfarande olöst.', final: 'Testkörningen är klar',
    finalNote: 'Tack för att du provade båda uppgifterna. Dina svar stannade i den här fliken. Nedladdningen är en testfil.',
    download: 'Ladda ner syntetisk JSON', restart: 'Starta en ny testkörning',
    ready: 'Läs uppgiften innan du börjar', begin: 'Starta den tidsmätta uppgiften', time: 'Tid kvar',
    discard: 'Avsluta och radera', declined: 'Du har avslutat sessionen',
    declinedNote: 'Sessionsdata har raderats från den här fliken.', decline: 'Nej tack',
    before: 'Du får två fiktiva uppgifter med fem frivilliga frågor efter varje. Du har 90 sekunder per uppgift från det att du startar den. Testkörningen sparas i den här fliken och skickar inga svar.',
    pilotBefore: 'Tänk dig att en app för bilhämtning inte kan bekräfta adressen. Vi testar två sätt att hantera situationen med fiktiva platser. Du har upp till 90 sekunder på dig efter att du har startat varje uppgift. De frivilliga frågorna har ingen tidsgräns. Du får hoppa över frågor eller avbryta utan att ange skäl. Vi sparar en slumpkod, dina val, tider och svar. Använd bara de fiktiva uppgifterna på skärmen.',
    studyImpact: 'Tidtagningen eller den fiktiva uppgiften kan kännas frustrerande. Du förväntas inte få någon direkt nytta av deltagandet. Sammanställningar kan bidra till bättre arbetsflöden för hämtning. Offentliga resultat redovisas som gruppstatistik.',
    consent: 'Jag har fyllt 18 år och vill delta', coordinator: 'Kontakt för studien',
    retention: 'Längsta lagringstid i dagar', rights: 'Du kan avbryta innan du skickar dina svar. Efter att du har skickat dem kan du använda din återkallelsekod eller kontakta studieteamet. Publicerad gruppstatistik kan redan innehålla dina svar.',
    sending: 'Skickar dina svar', retry: 'Försök skicka igen', failed: 'Mottagandet är inte bekräftat. Svaren finns kvar i den här fliken.',
    receipt: 'Tack. Dina svar har registrerats.', keepCode: 'Spara återkallelsekoden tills lagringstiden har gått ut.',
    withdraw: 'Återkalla skickade svar', confirmWithdraw: 'Bekräfta återkallelse', keepAnswers: 'Behåll mina svar',
    withdrawn: 'Dina skickade svar har tagits bort.', withdrawFailed: 'Återkallelsen är inte bekräftad. Försök igen eller kontakta studieteamet.',
    scenarios: {
      dock: { label: 'Depå', target: 'Ordna upphämtning vid lastkajen intill grinden.', pins: ['Lastkaj vid grinden', 'Kontorsentré vid vägen'] },
      courtyard: { label: 'Verkstad', target: 'Ordna upphämtning vid gårdsinfarten bakom verkstaden.', pins: ['Verkstadsentré vid huvudvägen', 'Gårdsinfart bakom verkstaden'] }
    }
  },
  ar: {
    title: 'ساعدنا في تحديد مكان استلام السيارة',
    intro: 'تخيّل أنك حجزت خدمة لاستلام سيارتك ولم يجد التطبيق العنوان. جرّب طريقتين لإكمال المهمة.',
    start: 'ابدأ التجربة', order: 'ترتيب طريقتي العمل', firstSite: 'الموقع الخيالي الأول',
    language: 'اللغة', back: 'مختبر البحث', task: 'المهمة', workflow: 'طريقة العمل',
    both: 'لم يتمكن التطبيق من تأكيد عنوان الاستلام.',
    block: 'اضغط «إنهاء من دون حل» لإنهاء المهمة والعنوان ما زال غير محسوم.',
    recovery: 'اختر نقطة استلام مقترحة من المخطط وأرسلها للمراجعة اليدوية. يبقى العنوان والحجز دون تأكيد.',
    finish: 'إنهاء من دون حل', review: 'إرسال للمراجعة', alternate: 'إنهاء من دون دبوس',
    pinGroup: 'مخطط للموقع الخيالي', help: 'إظهار تلميح', assistance: 'تم استخدام التلميح',
    recoveryHint: 'قارن تفاصيل تعليمات المهمة بالوصف المكتوب بجانب كل نقطة على المخطط قبل الاختيار.',
    questionTitle: 'أسئلة بعد المهمة', save: 'احفظ وتابع', done: 'إكمال التجربة',
    timeout: 'انتهى الوقت المخصص للمهمة.', sent: 'نقطة الاستلام المقترحة بانتظار المراجعة اليدوية. يبقى العنوان والحجز دون تأكيد.',
    pinNotApplicable: 'هذه الطريقة لا تتضمن اختيار نقطة على الخريطة، لذلك لا ينطبق هذا السؤال.',
    unresolved: 'العنوان ما زال بلا حل.', final: 'انتهت التجربة',
    finalNote: 'شكرًا على تجربة المهمتين. بقيت إجاباتك في هذا التبويب. الملف المتاح للتنزيل مخصص للاختبار.',
    download: 'تنزيل JSON اصطناعي', restart: 'بدء تجربة أخرى',
    ready: 'اقرأ المهمة قبل البدء', begin: 'ابدأ المهمة واحتساب الوقت', time: 'الوقت المتبقي',
    discard: 'انسحب وامسح إجاباتي', declined: 'أنهيت الجلسة',
    declinedNote: 'مُسحت بيانات الجلسة من هذا التبويب.', decline: 'لا أريد المتابعة',
    before: 'أمامك مهمتان خياليتان وخمسة أسئلة اختيارية بعد كل مهمة. لديك ٩٠ ثانية من لحظة بدء كل مهمة. تحفظ التجربة إجاباتك في هذا التبويب ولا ترسلها.',
    pilotBefore: 'تخيّل أن تطبيق استلام السيارات تعذّر عليه تأكيد العنوان. نختبر طريقتين للتعامل مع هذا الموقف باستخدام مواقع خيالية. عند بدء كل مهمة لديك ٩٠ ثانية كحد أقصى. يمكنك الإجابة عن الأسئلة الاختيارية على مهلك أو تجاوزها أو الانسحاب دون إبداء سبب. نسجّل رمزًا عشوائيًا واختياراتك ووقت المهمة وإجاباتك. استخدم المعلومات الخيالية الظاهرة فقط.',
    studyImpact: 'قد يسبب المؤقت أو الموقف الخيالي بعض الانزعاج. لا نتوقع فائدة مباشرة لك من المشاركة. قد تساعد النتائج المجمّعة في تحسين إجراءات الاستلام. ننشر النتائج في صورة إحصاءات جماعية.',
    consent: 'عمري ١٨ عامًا فأكثر وأوافق على المشاركة', coordinator: 'جهة التواصل بشأن الدراسة',
    retention: 'الحد الأقصى للاحتفاظ بالأيام', rights: 'يمكنك الانسحاب قبل الإرسال. بعد الإرسال احتفظ برمز الانسحاب أو تواصل مع فريق الدراسة. قد تكون إجاباتك قد أُدرجت في إحصاءات جماعية منشورة.',
    sending: 'جارٍ إرسال إجاباتك', retry: 'أعد محاولة الإرسال', failed: 'لم يتأكد الاستلام بعد. ما زالت إجاباتك في هذا التبويب.',
    receipt: 'شكرًا، تم تسجيل إجاباتك.', keepCode: 'احتفظ برمز الانسحاب إلى نهاية مدة الاحتفاظ.',
    withdraw: 'سحب الإجابات المرسلة', confirmWithdraw: 'تأكيد الانسحاب', keepAnswers: 'الاحتفاظ بإجاباتي',
    withdrawn: 'حُذفت إجاباتك المرسلة.', withdrawFailed: 'لم يتأكد الانسحاب. حاول مجددًا أو تواصل مع فريق الدراسة.',
    scenarios: {
      dock: { label: 'المستودع', target: 'رتّب استلام السيارة عند رصيف التحميل بجوار البوابة.', pins: ['رصيف التحميل بجوار البوابة', 'مدخل المكتب بجوار الطريق'] },
      courtyard: { label: 'الورشة', target: 'رتّب استلام السيارة عند مدخل الفناء خلف الورشة.', pins: ['مدخل الورشة من الطريق الرئيسي', 'مدخل الفناء خلف الورشة'] }
    }
  }
};

export function scoreTrial(scenario, pin, elapsed) {
  if (elapsed >= trialLimitSeconds) return 'timeout';
  if (pin === null) return 'unresolved';
  return pin === studyScenarios[scenario].correctPin ? 'correct' : 'incorrect';
}
