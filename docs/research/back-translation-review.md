# سجل مقارنة الترجمة العكسية

Car Care Geo · نسخة الأداة 2026-12-03.1 · نسخة المنسّق

يستخدم المنسّق هذا السجل بعد استلام الترجمتين المستقلتين. يشتمل الجدول على النص الإنجليزي الأصلي ومراجعة Gemini للنص العربي، وهي مراجعة أولية بمساعدة آلية جرت ضمن نقاش سبق أن تضمّن النص الإنجليزي. خانتا المراجعة المستقلة فارغتان بانتظار تسلّم العمل. شارك مع كل مترجم ملف لغته منفردًا. [ملف العربية](back-translation-ar.md) · [ملف السويدية](back-translation-sv.md)

## معيار القرار

- **متوافق:** حافظت الصياغة على المعنى والإجراء وشدة خيار الاستجابة. نقبل المرادفات التي تؤدي الوظيفة نفسها.
- **يحتاج نقاشًا:** تحتمل الصياغة تفسيرًا آخر يمكن حسمه بعد الاستفسار من المترجم أو اختبار فهم المتطوّع.
- **يحتاج تعديلًا وإعادة اختبار:** يتغيّر الإجراء أو المعنى الذي يقيسه البند، أو يختلط خياران، مثل الحياد وعدم وجود رأي، أو انتظار المراجعة وتأكيد الحجز.

في خانتي المراجعة المستقلة، دوّن النص المستلم ثم القرار وسبب مختصر لكل لغة. عند التعديل، أعد فحص البند المتأثر في النسخة اللغوية المعنية، ودوّن رقم المراجعة ونتيجة إعادة الاختبار قبل تثبيت الصياغة.

| الرمز | النص الإنجليزي الأصلي | قراءة Gemini للنص العربي | قرار أولي وموضع التدقيق | نتيجة مستقلة للعربية | نتيجة مستقلة للسويدية |
|---|---|---|---|---|---|
| C0 | Choose a response | Choose an answer | متوافق مبدئيًا. تبقى دعوة للاختيار تظهر قبل اختيار أي إجابة. | — | — |
| C1 | Strongly disagree | Strongly disagree | متوافق مبدئيًا. راجع شدة الرفض مقابل C2. | — | — |
| C2 | Disagree | Disagree | متوافق مبدئيًا. | — | — |
| C3 | Neither agree nor disagree | Neutral | يحتاج نقاشًا. افحص إن كان «محايد» يعني موقفًا بين الموافقة والرفض أو يعني «لا أعرف» أو «لا رأي لي». | — | — |
| C4 | Agree | Agree | متوافق مبدئيًا. افحص التدرّج مع C5 في مقابلة الفهم. | — | — |
| C5 | Strongly agree | Strongly agree | متوافق مبدئيًا. تقبل صياغة مثل “Completely agree” إذا بقيت أقوى بوضوح من C4. | — | — |
| CX | Not applicable | Not applicable | متوافق مبدئيًا. يجب أن يميّز المتطوع عدم انطباق السؤال عن تركه دون إجابة. | — | — |
| Q1 | It was easy to understand why the address could not be verified. | It was easy to understand why the address could not be verified. | متوافق مبدئيًا. السؤال عن فهم سبب التعذّر. | — | — |
| Q2 | I could place the pin at the intended location. | I was able to place the map marker at the intended location. | يحتاج نقاشًا. افحص هل يفهم المتطوع المكان الذي قصد اختياره في المهمة. يحسب البرنامج صحة الاختيار بصورة مستقلة عن تقييم المشارك لنفسه. | — | — |
| Q3 | I understood whether the address was verified or awaiting review. | I understood whether the address was verified or pending review. | متوافق مبدئيًا. “Pending” و“awaiting” مناسبان إذا فُهم منهما أن المراجعة لم تبدأ بعد. | — | — |
| Q4 | I felt confident that the selected location was correct. | I was confident that the selected location was correct. | متوافق مبدئيًا. السؤال يقيس الثقة التي يصفها المشارك. | — | — |
| Q5 | I would use this workflow again. | I would use this procedure again. | متوافق مبدئيًا إذا أشار «الإجراء» إلى الطريقة التي جرّبها المشارك. | — | — |
| A2 | This workflow has no map pin, so this question does not apply. | This method does not involve selecting a point on the map, so this question does not apply. | متوافق مبدئيًا. السبب واضح في النص، ويُختبر في السياق مع CX. | — | — |
| B1 | Choose a proposed pickup point on the diagram and send it for manual review. The address and booking stay unconfirmed. | Select a proposed pickup point from the map and send it for manual review. The address and booking remain unconfirmed. | يحتاج نقاشًا. افحص ما يتوقعه المتطوع من «المخطط»، وتحقّق من فهم انتظار المراجعة البشرية. | — | — |
| B2 | The proposed pickup point is awaiting manual review. The address and booking stay unconfirmed. | The proposed pickup point is pending manual review. The address and booking remain unconfirmed. | متوافق مبدئيًا. تحقّق من أن إرسال الاقتراح لا يُفهم كتأكيد للحجز. | — | — |
| B3 | Compare the details in the task with the two labels on the diagram before choosing. | Compare the details of the task instructions with the written description next to each point on the map before selecting. | يحتاج نقاشًا. افحص هل يفهم المتطوع أن التلميح يحيله إلى وصفي النقطتين المعروضتين. | — | — |

[فحص الجاهزية](pre-pilot-readiness.md) · [أسئلة المقابلة المعرفية](pre-pilot-checklist.md) · [مرجع الأسئلة في الشفرة](../../research-demo/locales.mjs) · [مرجع تعليمات المسارات](../../research-demo/study-config.mjs)
