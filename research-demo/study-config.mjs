export const scenarioIds = ['dock', 'courtyard'];
export const trialLimitSeconds = 90;

// Each fictional diagram has two plausible locations and one scored target.
export const studyScenarios = {
  dock: { correctPin: 0 },
  courtyard: { correctPin: 1 }
};

export const studyLocales = {
  en: {
    title: 'Address recovery study rehearsal',
    intro: 'Try both workflows with fictional sites. This rehearsal runs in your browser and exports only a synthetic test file.',
    start: 'Start rehearsal', order: 'Workflow order', firstSite: 'First fictional site',
    language: 'Language', back: 'Research Lab', task: 'Task', workflow: 'Workflow',
    both: 'The geocoder could not verify the fictional pickup address.',
    block: 'Finish this task with the address unresolved.',
    recovery: 'Choose a location on the diagram and send it for manual review.',
    finish: 'Finish unresolved', review: 'Send for review', alternate: 'Finish without a pin',
    pinGroup: 'Fictional site diagram', help: 'Show task hint', assistance: 'Hint used',
    questionTitle: 'Questions after this task', save: 'Save and continue', done: 'Complete rehearsal',
    timeout: 'The task time expired.', sent: 'The chosen location is marked for manual review.',
    unresolved: 'The address remains unresolved.', final: 'Rehearsal complete',
    finalNote: 'You can download the two synthetic trial records to test the analysis. No answers were sent.',
    download: 'Download synthetic JSON', restart: 'Start another rehearsal',
    scenarios: {
      dock: { label: 'Depot', target: 'Arrange vehicle pickup at the loading dock beside the gate.', pins: ['Loading dock by the gate', 'Office entrance by the road'] },
      courtyard: { label: 'Workshop', target: 'Arrange vehicle pickup at the courtyard entrance behind the workshop.', pins: ['Workshop entrance on the main road', 'Courtyard entrance behind the workshop'] }
    }
  },
  sv: {
    title: 'Testkörning av studien om adressverifiering',
    intro: 'Prova båda arbetsflödena med fiktiva platser. Testkörningen sker i webbläsaren och exporterar endast en syntetisk testfil.',
    start: 'Starta testkörningen', order: 'Arbetsflödenas ordning', firstSite: 'Första fiktiva platsen',
    language: 'Språk', back: 'Forskningslabbet', task: 'Uppgift', workflow: 'Arbetsflöde',
    both: 'Geokodningen kunde inte verifiera den fiktiva upphämtningsadressen.',
    block: 'Avsluta uppgiften med adressen som olöst.',
    recovery: 'Välj en plats i skissen och skicka den för manuell granskning.',
    finish: 'Avsluta som olöst', review: 'Skicka för granskning', alternate: 'Avsluta utan kartnål',
    pinGroup: 'Skiss av den fiktiva platsen', help: 'Visa ledtråd', assistance: 'Ledtråd använd',
    questionTitle: 'Frågor efter uppgiften', save: 'Spara och fortsätt', done: 'Slutför testkörningen',
    timeout: 'Tiden för uppgiften tog slut.', sent: 'Den valda platsen har markerats för manuell granskning.',
    unresolved: 'Adressen är fortfarande olöst.', final: 'Testkörningen är klar',
    finalNote: 'Du kan ladda ner de två syntetiska uppgifterna för att testa analysen. Inga svar har skickats.',
    download: 'Ladda ner syntetisk JSON', restart: 'Starta en ny testkörning',
    scenarios: {
      dock: { label: 'Depå', target: 'Ordna upphämtning vid lastkajen intill grinden.', pins: ['Lastkaj vid grinden', 'Kontorsentré vid vägen'] },
      courtyard: { label: 'Verkstad', target: 'Ordna upphämtning vid gårdsinfarten bakom verkstaden.', pins: ['Verkstadsentré vid huvudvägen', 'Gårdsinfart bakom verkstaden'] }
    }
  },
  ar: {
    title: 'تجربة دراسة معالجة تعذّر التحقق من العنوان',
    intro: 'جرّب الطريقتين باستخدام مواقع خيالية. تعمل التجربة في متصفحك وتصدر ملف اختبار اصطناعيًا فقط.',
    start: 'ابدأ التجربة', order: 'ترتيب طريقتي العمل', firstSite: 'الموقع الخيالي الأول',
    language: 'اللغة', back: 'مختبر البحث', task: 'المهمة', workflow: 'طريقة العمل',
    both: 'تعذّر على خدمة الترميز الجغرافي التحقق من عنوان الاستلام الخيالي.',
    block: 'أنه المهمة مع إبقاء العنوان بلا حل.',
    recovery: 'اختر موقعًا من المخطط وأرسله للمراجعة اليدوية.',
    finish: 'إنهاء من دون حل', review: 'إرسال للمراجعة', alternate: 'إنهاء من دون دبوس',
    pinGroup: 'مخطط للموقع الخيالي', help: 'إظهار تلميح', assistance: 'تم استخدام التلميح',
    questionTitle: 'أسئلة بعد المهمة', save: 'احفظ وتابع', done: 'إكمال التجربة',
    timeout: 'انتهى الوقت المخصص للمهمة.', sent: 'وُضعت علامة على الموقع المختار للمراجعة اليدوية.',
    unresolved: 'العنوان ما زال بلا حل.', final: 'انتهت التجربة',
    finalNote: 'يمكنك تنزيل سجلي المهمتين الاصطناعيتين لاختبار التحليل. لم تُرسل أي إجابات.',
    download: 'تنزيل JSON اصطناعي', restart: 'بدء تجربة أخرى',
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
