import {
  BLOG_ARTICLE_DISPLAY_DATE,
  BLOG_ARTICLE_IMAGE,
  BLOG_ARTICLE_IMAGE_SOURCE,
  BLOG_ARTICLE_PUBLISHED_AT,
  BLOG_ARTICLE_SECTIONS,
  BLOG_ARTICLE_TITLE,
} from '@/data/blogArticle';

const linkClass = 'font-bold text-accent underline decoration-accent/40 underline-offset-4 transition hover:decoration-accent';

export default function BlogArticle() {
  return (
    <main className="mx-auto max-w-7xl px-5 pb-16 pt-6 sm:pt-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-accent/15 pb-5">
        <a href="/" className="text-base font-bold text-ink-light transition hover:text-accent dark:text-ink-dark">
          سمية الحاصبي
        </a>
        <a href="/" className="rounded-full border border-accent/25 px-4 py-2 text-sm font-bold text-ink-light transition hover:border-accent hover:text-accent dark:text-ink-dark">
          العودة إلى الموقع
        </a>
      </header>

      <article>
        <div className="mx-auto max-w-4xl">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-ink-light/60 dark:text-ink-dark/60">
            <span>دراسة تطبيقية</span>
            <span aria-hidden="true">•</span>
            <time dateTime={BLOG_ARTICLE_PUBLISHED_AT}>{BLOG_ARTICLE_DISPLAY_DATE}</time>
          </div>
          <h1 className="max-w-4xl text-ink-light dark:text-ink-dark">{BLOG_ARTICLE_TITLE}</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-ink-light/75 dark:text-ink-dark/75">
            كيف يتكامل وصف المنتج، ومحتوى التواصل الاجتماعي، والنص الإعلاني في رحلة شراء واحدة؟ قراءة عملية مبنية على خدمات الموقع وإرشادات المنصات الرسمية.
          </p>
          <figure className="mt-7 overflow-hidden rounded-3xl border border-accent/15 bg-card-light shadow-lg dark:bg-card-dark">
            <img
              src={BLOG_ARTICLE_IMAGE}
              alt="حاسوب محمول مفتوح على خطة محتوى أثناء إعداد مواد تسويقية"
              className="aspect-[16/8] w-full object-cover"
              width="1800"
              height="1200"
            />
            <figcaption className="px-4 py-2 text-xs text-ink-light/55 dark:text-ink-dark/55">
              صورة توضيحية من{' '}
              <a href={BLOG_ARTICLE_IMAGE_SOURCE} target="_blank" rel="noreferrer" className={linkClass}>
                Kaboompics عبر Pexels
              </a>
              .
            </figcaption>
          </figure>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:items-start">
          <aside className="h-fit rounded-2xl border border-accent/20 bg-accent/5 p-5 lg:sticky lg:top-6">
            <h2 className="mb-4 text-lg font-bold text-ink-light dark:text-ink-dark">محتويات الدراسة</h2>
            <nav aria-label="محتويات الدراسة">
              <ol className="grid gap-3">
                {BLOG_ARTICLE_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="block text-sm leading-7 text-ink-light/80 transition hover:text-accent dark:text-ink-dark/80">
                      {section.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0 space-y-9 text-[15px] leading-8 text-ink-light/85 dark:text-ink-dark/85">
            <section id="executive-summary" className="scroll-mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-5 sm:p-7">
              <h2 className="mb-3 text-xl font-bold text-ink-light dark:text-ink-dark">الملخص التنفيذي</h2>
              <p>
                يحتاج المتجر السعودي إلى محتوى يشرح المنتج بوضوح، ويجيب عن أسئلة العميل، ويقوده من صفحة المنتج إلى خطوة الشراء. يبدأ ذلك بوصف دقيق للمنتج، ثم يستمر عبر منشورات التواصل الاجتماعي والنصوص الإعلانية التي تناسب كل منصة. لكل صفحة غرض بحثي وتسويقي مختلف؛ لذلك توزَّع العبارات ذات الصلة على صفحاتها بدل تكرارها في كل موضع.
              </p>
              <p className="mt-3">
                توضح هذه الدراسة طريقة ربط خدمات كتابة المحتوى التسويقي، وكتابة وصف منتجات سلة وزد، وإدارة حسابات التواصل، وكتابة سكربت الإعلان بخطة واحدة. تهيئة المحتوى تساعد محركات البحث على فهم الصفحة، لكنها لا تضمن ترتيبًا محددًا أو مبيعات بعينها.
              </p>
            </section>

            <section id="introduction" className="scroll-mt-8">
              <h2 className="mb-3 font-bold text-ink-light dark:text-ink-dark">01 — المقدمة</h2>
              <p>
                يبحث أصحاب المتاجر عن حلول عملية مثل كتابة محتوى لمتجر إلكتروني، وكتابة وصف منتجات لمتجر سلة أو زد، وإدارة حسابات التواصل الاجتماعي، وإعداد خطة محتوى شهرية. هذه الطلبات مترابطة، لكنها ليست خدمة واحدة: وصف المنتج يشرح ما يُباع، والمنشور يفتح الحوار مع الجمهور، والإعلان يوجّه إلى فعل واضح.
              </p>
              <p className="mt-3">
                تظهر قيمة كاتب المحتوى التسويقي حين تتحول معلومات المنتج إلى رسالة مفهومة ومناسبة للعميل والمنصة. أما اللهجة السعودية فتناسب بعض الإعلانات والمنشورات القصيرة عندما تنسجم مع صوت العلامة التجارية، بينما تبقى العربية الواضحة خيارًا مناسبًا لصفحات الخدمات والتفاصيل الرسمية.
              </p>
            </section>

            <section id="research-question" className="scroll-mt-8">
              <h2 className="mb-3 font-bold text-ink-light dark:text-ink-dark">02 — سؤال الدراسة</h2>
              <p>
                كيف يُبنى محتوى تسويقي لمتجر سعودي يشرح قيمة المنتج، ويخدم نية البحث، ويصلح للاستخدام في صفحة المنتج ومنصات التواصل والإعلان من دون حشو أو وعود غير مثبتة؟
              </p>
            </section>

            <section id="methodology" className="scroll-mt-8">
              <h2 className="mb-3 font-bold text-ink-light dark:text-ink-dark">03 — المنهجية</h2>
              <p>
                تجمع الدراسة بين الخدمات المعروضة في الموقع وإرشادات Google الرسمية ومراكز مساعدة سلة وزد وإرشادات TikTok للأعمال. وصُنفت عبارات البحث بحسب نية صاحب المتجر، مثل طلب كتابة وصف المنتجات أو إدارة حسابات التواصل أو إعداد سكربت إعلاني.
              </p>
              <p className="mt-3">
                العبارات المستخدمة في النص صيغ مرشحة مرتبطة بلغة الخدمات والأسئلة الشائعة، وليست تقريرًا عن حجم بحث أو ترتيب كلمات. تقدير الطلب الفعلي يحتاج بيانات من أدوات مثل Google Search Console أو Keyword Planner. وتوصي Google بأن يكون المحتوى مفيدًا للقارئ، لا مكتوبًا لمجرد التأثير في ترتيب النتائج، ولا تفرض طولًا معينًا للمقال.
              </p>
              <p className="mt-3">
                للمزيد، راجع{' '}
                <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noreferrer" className={linkClass}>
                  إرشادات المحتوى المفيد من Google
                </a>
                .
              </p>
            </section>

            <section id="marketing-content" className="scroll-mt-8">
              <h2 className="mb-3 font-bold text-ink-light dark:text-ink-dark">04 — كتابة المحتوى التسويقي</h2>
              <p>
                تبدأ كتابة المحتوى التسويقي بتحديد هدف الصفحة: تعريف بخدمة، شرح منتج، جمع طلبات، أو توجيه إلى التواصل. بعد ذلك تُجمع المعلومات الأساسية عن الجمهور والعرض وما يميّز المنتج، ثم يُختار أسلوب اللغة والقناة. هذا الترتيب يجعل طلبات مثل كتابة محتوى إعلاني باللهجة السعودية أو كتابة محتوى تسويقي في السعودية أكثر تحديدًا وقابلية للتنفيذ.
              </p>
              <p className="mt-3">
                تشمل إدارة حسابات التواصل الاجتماعي كتابة محتوى السوشيال ميديا وتنظيمه في تقويم نشر يربط بين الموضوعات. يختلف أسلوب كتابة محتوى إنستغرام عن تيك توك وسناب شات بحسب طبيعة المنصة وطول النص وطريقة التفاعل. ويمكن أن يشرح منشور ميزة منتج، ويعرض آخر طريقة استخدامه، بينما يجيب ثالث عن سؤال متكرر.
              </p>
              <p className="mt-3">
                تتضمن صفحة الخدمة بوضوح ما يدخل في نطاق التنفيذ: كتابة المنشورات، إعداد خطة المحتوى، الجدولة أو التنسيق، كتابة النصوص الإعلانية، أو التقارير. هذا يشرح للعميل ما سيستلمه، ويمنع الخلط بين كتابة النص وإدارة الحملة أو إنتاج الفيديو.
              </p>
            </section>

            <section id="store-product-copy" className="scroll-mt-8">
              <h2 className="mb-3 font-bold text-ink-light dark:text-ink-dark">05 — وصف منتجات سلة وزد</h2>
              <p>
                وصف المنتج الجيد يقدّم المعلومات التي يحتاجها العميل لاتخاذ قرار: نوع المنتج، استخدامه، خصائصه المؤكدة، المقاس أو المادة عند انطباقها، وما يميّزه عن الخيارات المشابهة. لا تُضاف مزايا أو نتائج غير موجودة في بيانات المتجر. وتوصي سلة بوصف واضح يبيّن قيمة المنتج وفوائده، كما تتيح الاستعانة بمزودي خدمات لإكمال الأوصاف.
              </p>
              <p className="mt-3">
                في زد، يمكن فصل الوصف المختصر عن الوصف التفصيلي. يتيح الوصف المختصر ما يصل إلى 250 حرفًا لكل لغة، بينما يدعم الوصف التفصيلي معلومات وتنسيقات أوسع. وتضم صفحة المنتج أيضًا حقولًا مستقلة لعنوان الصفحة ووصفها لمحركات البحث. لذلك تتطلب كتابة وصف منتجات سلة وزد مراجعة الحقول الفعلية في المنصة، لا لصق النص نفسه في كل مكان.
              </p>
              <p className="mt-3">
                توصي Google بعناوين وصفية موجزة وأوصاف صفحات فريدة. وقد يُنشأ مقتطف البحث من محتوى الصفحة نفسها بدل الوصف التعريفي، كما قد يختلف طوله بحسب الجهاز. لهذا ينبغي أن يصف عنوان المنتج محتواه بدقة، وأن يقدّم الوصف سببًا مفيدًا لزيارة الصفحة من دون تكرار مصطنع لعبارة البحث.
              </p>
              <p className="mt-3">
                اقرأ إرشادات{' '}
                <a href="https://help.salla.sa/article/%D8%AE%D8%B7%D9%88%D8%A7%D8%AA-%D8%AA%D8%AC%D9%87%D9%8A%D8%B2-%D8%A7%D9%84%D9%85%D8%AA%D8%AC%D8%B1-%D8%A5%D8%B6%D8%A7%D9%81%D8%A9-%D9%88%D8%B5%D9%81-%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA/fcugzznsrtocgp23w2lnvtk0" target="_blank" rel="noreferrer" className={linkClass}>
                  سلة لكتابة وصف المنتجات
                </a>
                {' '}و
                <a href="https://help.zid.sa/ar/products/product-details" target="_blank" rel="noreferrer" className={linkClass}>
                  شرح حقول المنتج في زد
                </a>
                {' '}للتعرّف على الحقول المتاحة.
              </p>
            </section>

            <section id="discussion" className="scroll-mt-8">
              <h2 className="mb-3 font-bold text-ink-light dark:text-ink-dark">06 — مناقشة النتائج</h2>
              <p>
                توضح المقارنة أن المحتوى يخدم ثلاث مراحل متصلة: اكتشاف المنتج، فهم فائدته، ثم اتخاذ الإجراء. لهذا يرتبط وصف منتجات المتجر بمحتوى السوشيال ميديا والإعلان، لكن لكل قناة صياغتها وقياسها الخاص. وعبارات مثل كتابة محتوى لمتجر إلكتروني، كتابة وصف منتجات سلة، كتابة وصف منتجات زد، وكتابة سكربت إعلان باللهجة السعودية تُذكر حيث تشرح خدمة حقيقية، لا كسطر منفصل أسفل المقال.
              </p>
              <p className="mt-3">
                في الفيديو الإعلاني القصير، توصي إرشادات TikTok للأعمال بعرض الفكرة الأساسية في أول ثلاث ثوانٍ، واستخدام خطاف واضح في البداية، ثم نقاط بيع ودعوة مباشرة إلى إجراء. كما توصي بإطار عمودي 9:16 عند إعداد الإعلان للمنصة. هذه إرشادات إنتاج إبداعي، وليست ضمانًا لنتيجة الحملة.
              </p>
              <p className="mt-3">
                يجب كذلك توضيح الفرق بين كتابة سكربت UGC وبين تصوير الفيديو أو إنتاجه. وينطبق الأمر نفسه على كتابة سكربت فيديو بالذكاء الاصطناعي: يتحدد نطاق الخدمة بحسب ما إذا كان التسليم نصًا فقط أو يشمل تنفيذ الفيديو. هذا الوضوح يساعد صاحب المتجر على مقارنة العروض ومعرفة ما سيستلمه.
              </p>
              <p className="mt-3">
                أما تحسين SEO لمتجر إلكتروني، فيبدأ من صفحات قابلة للزحف وعناوين وأوصاف واضحة ومعلومات منتج دقيقة. وتوضح Google أن أفضل ممارسات SEO والمحتوى المفيد تظل مناسبة للظهور في تجارب البحث المدعومة بالذكاء الاصطناعي، لكن لا توجد صياغة تضمن إدراج الموقع في إجابة أو نتيجة بعينها. يمكن مراجعة{' '}
                <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=ar" target="_blank" rel="noreferrer" className={linkClass}>
                  دليل Google للميزات المعتمدة على الذكاء الاصطناعي
                </a>
                {' '}و
                <a href="https://developers.google.com/search/docs/specialty/ecommerce?hl=ar" target="_blank" rel="noreferrer" className={linkClass}>
                  أفضل ممارسات التجارة الإلكترونية في بحث Google
                </a>
                .
              </p>

              <div className="mt-6 space-y-5 rounded-2xl border border-accent/15 bg-card-light p-5 dark:bg-card-dark sm:p-6">
                <h3 className="font-bold text-ink-light dark:text-ink-dark">أسئلة يطرحها أصحاب المتاجر</h3>
                <div>
                  <h4 className="font-bold text-ink-light dark:text-ink-dark">هل تهيئة وصف المنتج تضمن ظهوره في Google؟</h4>
                  <p className="mt-1">لا يوجد ضمان لترتيب أو ظهور محدد. تساعد البيانات الواضحة والعناوين الدقيقة محرك البحث على فهم الصفحة، بينما يتأثر الظهور بعوامل أخرى تتجاوز نص الوصف.</p>
                </div>
                <div>
                  <h4 className="font-bold text-ink-light dark:text-ink-dark">ما المعلومات المطلوبة لكتابة وصف منتجات سلة أو زد؟</h4>
                  <p className="mt-1">اسم المنتج، مواصفاته الفعلية، صوره، استخدامه، مزاياه، الجمهور المقصود، وأي قيود أو تعليمات خاصة بالعلامة. كلما كانت البيانات أدق، قلّ احتمال إدخال معلومة غير صحيحة.</p>
                </div>
                <div>
                  <h4 className="font-bold text-ink-light dark:text-ink-dark">هل كتابة سكربت UGC تعني إنتاج الفيديو؟</h4>
                  <p className="mt-1">ليس بالضرورة. قد يكون التسليم سكربتًا فقط، وقد يشمل التصوير أو المونتاج إذا كانت هذه الأعمال ضمن الاتفاق. يوضح نطاق الخدمة ذلك قبل البدء.</p>
                </div>
              </div>
            </section>

            <section id="conclusion" className="scroll-mt-8">
              <h2 className="mb-3 font-bold text-ink-light dark:text-ink-dark">07 — الخاتمة</h2>
              <p>
                يبدأ المحتوى التسويقي الفعّال من معلومات صحيحة عن المنتج والجمهور والهدف، ثم يتوزع على صفحة المتجر والمنشورات والإعلانات بما يناسب كل قناة. كتابة وصف منتجات سلة وزد، وإدارة حسابات التواصل، وصياغة الإعلانات خدمات مترابطة، لكن لكل منها نطاقًا ومخرجًا واضحًا.
              </p>
              <p className="mt-3">
                عندما يشرح الموقع هذه الخدمات بلغة مباشرة، ويعرض أمثلة العمل وطريقة التنفيذ، يسهل على صاحب المشروع اختيار ما يحتاجه. وتبقى النتائج مرتبطة بجودة العرض وتجربة المتجر والقياس والتحسين المستمر، لا بتكرار الكلمات وحده.
              </p>
            </section>

            <section aria-labelledby="references-heading" className="border-t border-accent/15 pt-6">
              <h2 id="references-heading" className="mb-3 text-lg font-bold text-ink-light dark:text-ink-dark">المصادر</h2>
              <ul className="grid gap-2 text-sm leading-7">
                <li><a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noreferrer" className={linkClass}>Google Search Central — إنشاء محتوى مفيد يضع القارئ أولًا</a></li>
                <li><a href="https://developers.google.com/search/docs/appearance/title-link" target="_blank" rel="noreferrer" className={linkClass}>Google Search Central — عناوين الصفحات في نتائج البحث</a></li>
                <li><a href="https://developers.google.com/search/docs/appearance/snippet" target="_blank" rel="noreferrer" className={linkClass}>Google Search Central — المقتطفات في نتائج البحث</a></li>
                <li><a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=ar" target="_blank" rel="noreferrer" className={linkClass}>Google Search Central — الظهور في ميزات البحث المعتمدة على الذكاء الاصطناعي</a></li>
                <li><a href="https://help.salla.sa/article/%D8%AE%D8%B7%D9%88%D8%A7%D8%AA-%D8%AA%D8%AC%D9%87%D9%8A%D8%B2-%D8%A7%D9%84%D9%85%D8%AA%D8%AC%D8%B1-%D8%A5%D8%B6%D8%A7%D9%81%D8%A9-%D9%88%D8%B5%D9%81-%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AC%D8%A7%D8%AA/fcugzznsrtocgp23w2lnvtk0" target="_blank" rel="noreferrer" className={linkClass}>مركز مساعدة سلة — كتابة وصف المنتجات</a></li>
                <li><a href="https://help.zid.sa/ar/products/product-details" target="_blank" rel="noreferrer" className={linkClass}>مركز مساعدة زد — تفاصيل المنتج</a></li>
                <li><a href="https://ads.tiktok.com/resources/help/article/creative-best-practices" target="_blank" rel="noreferrer" className={linkClass}>TikTok for Business — أفضل ممارسات تصميم الإعلانات</a></li>
              </ul>
            </section>

            <div className="flex flex-wrap gap-3 border-t border-accent/15 pt-6">
              <a href="/#services" className="rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-accent-soft">استعراض الخدمات</a>
              <a href="/#contact" className="rounded-xl border border-accent/30 px-5 py-3 text-sm font-bold text-ink-light transition hover:border-accent hover:text-accent dark:text-ink-dark">التواصل</a>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
