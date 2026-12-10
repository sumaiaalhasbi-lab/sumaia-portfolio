import { Children, cloneElement, isValidElement, type ReactNode } from 'react';
import {
  BLOG_ARTICLE_DISPLAY_DATE,
  BLOG_ARTICLE_FAQS,
  BLOG_ARTICLE_IMAGE,
  BLOG_ARTICLE_PUBLISHED_AT,
  BLOG_ARTICLE_SECTIONS,
  BLOG_ARTICLE_TITLE,
} from '@/data/blogArticle';

const linkClass =
  'font-bold text-accent underline decoration-accent/40 underline-offset-4 transition hover:decoration-accent';

const h2Class = 'mb-3 text-lg font-bold text-ink-light dark:text-ink-dark';
const h3Class = 'mb-2 mt-6 font-bold text-ink-light dark:text-ink-dark';
const citeClass =
  'align-super text-[11px] font-bold text-accent no-underline hover:underline';


function List({
  ordered = false,
  className = '',
  children,
}: {
  ordered?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const Tag = ordered ? 'ol' : 'ul';
  const items = Children.toArray(children);
  return (
    <Tag className={`space-y-3 ${className}`}>
      {items.map((child, index) => {
        if (!isValidElement(child)) return child;
        const item = child as React.ReactElement<{ children?: ReactNode; className?: string }>;
        return cloneElement(
          item,
          { key: index, className: `flex items-start gap-3 ${item.props.className ?? ''}` },
          <>
            <span
              aria-hidden="true"
              className={
                ordered
                  ? 'mt-1 grid h-6 w-6 flex-none place-items-center rounded-full bg-accent/10 text-xs font-bold text-accent'
                  : 'mt-[11px] h-1.5 w-1.5 flex-none rounded-full bg-accent/70'
              }
            >
              {ordered ? index + 1 : ''}
            </span>
            <span className="min-w-0">{item.props.children}</span>
          </>,
        );
      })}
    </Tag>
  );
}

function Cite({ id }: { id: number }) {
  return (
    <a href="#references" className={citeClass} aria-label="اضغط للوصول إلى المراجع">
      [{id}]
    </a>
  );
}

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
            <span>دليل تطبيقي</span>
            <span aria-hidden="true">•</span>
            <time dateTime={BLOG_ARTICLE_PUBLISHED_AT}>{BLOG_ARTICLE_DISPLAY_DATE}</time>
            <span aria-hidden="true">•</span>
            <span>مدة القراءة 12 دقيقة</span>
          </div>
          <h1 className="max-w-4xl text-ink-light dark:text-ink-dark">{BLOG_ARTICLE_TITLE}</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-ink-light/75 dark:text-ink-dark/75">
            كيف يُكتب وصف المنتج ليفهمه العميل فيقرر الشراء، ويفهمه محرك البحث فيرشّح الصفحة لسؤال يبحث
            عنه العميل فعلًا — بحدود الحقول الفعلية في سلة وزد، وبالمراجع الرسمية.
          </p>
          <p className="mt-3 text-sm font-semibold text-ink-light/70 dark:text-ink-dark/70">
            بقلم سمية الحاصبي — كاتبة محتوى متاجر إلكترونية، 4 سنوات في السوق الخليجي
          </p>
          <figure className="mt-7 overflow-hidden rounded-3xl border border-accent/15 bg-card-light shadow-lg dark:bg-card-dark">
            <img
              src={BLOG_ARTICLE_IMAGE}
              alt="حاسوب محمول مفتوح على خطة محتوى أثناء إعداد وصف منتجات لمتجر إلكتروني"
              className="aspect-[16/8] w-full object-cover"
              width="1800"
              height="1200"
            />
          </figure>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:items-start">
          <aside className="h-fit rounded-2xl border border-accent/20 bg-accent/5 p-5 lg:sticky lg:top-6">
            <h2 className="mb-4 text-lg font-bold text-ink-light dark:text-ink-dark">محتويات الدليل</h2>
            <nav aria-label="محتويات الدليل">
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
            <section id="intro" className="scroll-mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-5 sm:p-7">
              <h2 className={h2Class}>01 — لماذا دليل عن الوصف تحديدًا</h2>
              <p>
                كل ريال يُصرف على الإعلانات ينتهي عند صفحة منتج. إن لم يجد العميل هناك جوابه — المقاس،
                الخامة، ماذا يشمل الطلب، وماذا يحدث بعد الدفع — يعود إلى نتيجة البحث، وقد لا يعود إلى متجرك.
              </p>
              <p className="mt-3">
                وصف المنتج هو النص الوحيد في المتجر الذي يخدم قرار الشراء ومحرك البحث في الوقت نفسه؛ ولهذا
                يستحق دليلًا مستقلًا، لا فقرة ضمن مقال عام. هذا الدليل لا يتناول السوشيال ميديا ولا الإعلانات
                ولا الخطط التحريرية، إلا حين يكون لها أثر مباشر على الوصف.
              </p>
              <h3 className="mt-5 mb-2 font-bold text-ink-light dark:text-ink-dark">كيف بُني الدليل</h3>
              <p>يعتمد الدليل على مصدرين فقط، لأن ما بعدهما آراء:</p>
              <List className="mt-2">
                <li>
                  <strong>الوثائق الرسمية لمحركات البحث:</strong> دليل Google Search Central حول المحتوى
                  المفيد، والعناوين، والمقتطفات، وبيانات المنتج المنظمة، وميزات البحث التوليدية.
                </li>
                <li>
                  <strong>وثائق المنصات التي يُكتب فيها الوصف فعليًا:</strong> مركز مساعدة سلة (تحديث أغسطس
                  2026) ومركز مساعدة زد (تحديث أكتوبر 2026)، لأن الحقول والحدود تختلف بين المنصتين ولا يصح
                  نسخ نص واحد فيهما.
                </li>
              </List>
              <div className="mt-4 rounded-xl border border-accent/25 bg-white/60 p-4 dark:bg-black/30">
                <p className="text-sm font-bold text-ink-light dark:text-ink-dark">قبل أن تبدأ</p>
                <p className="mt-1 text-sm leading-7">
                  هذا الدليل لا يضمن ترتيبًا في نتائج البحث ولا مبيعات، ولا يوجد نص يضمن ذلك. ما يضمنه هو أن
                  تصبح صفحة المنتج واضحة ودقيقة وقابلة للفهم من الإنسان ومحرك البحث معًا — وهذا ما يظهر أثره
                  على المدى الطويل.
                </p>
              </div>
            </section>

            <section id="criteria" className="scroll-mt-8">
              <h2 className={h2Class}>02 — أربعة معايير تفصل الوصف الجيد عن الوصف العادي</h2>

              <h3 className={h3Class}>١. الدقة قبل الجمال</h3>
              <p>
                كل خاصية في الوصف يجب أن تكون موجودة في بيانات المنتج عندك. الوصف الجميل بخاصية غير صحيحة
                يُنتج طلب إرجاع، والإرجاع أغلى من أي كلمة مفتاحية.
              </p>

              <h3 className={h3Class}>٢. الاكتمال يجيب عن الأسئلة الخمسة</h3>
              <p>
                ما هو المنتج؟ لمن؟ ما الذي يجعله مختلفًا؟ ماذا يشمل الطلب؟ وماذا يحدث بعد الشراء من شحن
                واستبدال؟ الوصف الذي يترك سؤالين منها يُنتج محادثة على واتساب لكل عميل تقريبًا.
              </p>

              <h3 className={h3Class}>٣. مطابقة نية القارئ</h3>
              <p>
                من يبحث «مكواة شعر للسفر» يريد جوابًا عن الحجم والجهد، لا فقرة عن تاريخ العلامة. ومن يفتح
                صفحة المنتج من إعلان يريد التأكيد أن هذا ما شاهده في الإعلان بالضبط.
              </p>

              <h3 className={h3Class}>٤. قابلة للقراءة على الجوال</h3>
              <p>
                الوصف يُقرأ أغلب الوقت على شاشة صغيرة. الفقرة الطويلة والنقش الإنشائي يخسران القارئ قبل أن
                يصل إلى المواصفة، والعناوين والنقاط هي ما يعيده إلى السياق.
              </p>
            </section>

            <section id="fields" className="scroll-mt-8">
              <h2 className={h2Class}>03 — الحقول التي يُكتب فيها الوصف فعليًا</h2>
              <p>
                هذا هو الجزء الذي يتغير من منصة إلى أخرى. الأرقام أدناه منقولة من مركز المساعدة الرسمي لكل
                منصة <Cite id={6} />
                <Cite id={7} />، لا من مقال وسيط.
              </p>

              <div className="my-5 overflow-x-auto rounded-2xl border border-accent/15">
                <table className="w-full min-w-[560px] border-collapse text-sm leading-7">
                  <caption className="px-4 pt-4 text-start text-xs font-semibold text-ink-light/60 dark:text-ink-dark/60">
                    حدود الحقول كما توثّقها سلة وزد — مراجعة أكتوبر/أغسطس 2026.
                  </caption>
                  <thead>
                    <tr className="bg-accent/5">
                      <th scope="col" className="px-4 py-3 text-start font-bold text-ink-light dark:text-ink-dark">الحقل</th>
                      <th scope="col" className="px-4 py-3 text-start font-bold text-ink-light dark:text-ink-dark">في سلة</th>
                      <th scope="col" className="px-4 py-3 text-start font-bold text-ink-light dark:text-ink-dark">في زد</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">الوصف المختصر</td>
                      <td className="px-4 py-3 align-top">
                        لا يوجد حقل منفصل بهذا الاسم؛ الوصف يُكتب في صفحة بيانات المنتج.
                      </td>
                      <td className="px-4 py-3 align-top">
                        حتى <strong>250 حرفًا لكل لغة</strong>، بتنسيق بسيط، ويظهر تحت الاسم في معاينة المنتج.
                      </td>
                    </tr>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">الوصف التفصيلي</td>
                      <td className="px-4 py-3 align-top">وصف المنتج في صفحة بيانات المنتج.</td>
                      <td className="px-4 py-3 align-top">
                        محرر كامل فيه عناوين وقوائم وجداول وصور وفيديو، <strong>بلا حد للطول</strong>.
                      </td>
                    </tr>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">عنوان صفحة المنتج</td>
                      <td className="px-4 py-3 align-top">من «بيانات المنتج» ← قسم «تحسينات SEO».</td>
                      <td className="px-4 py-3 align-top">
                        حتى <strong>256 حرفًا</strong>، والأفضل أن يبقى في حدود <strong>70 حرفًا</strong> لأن
                        النتائج تقتطع الزائد.
                      </td>
                    </tr>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">وصف صفحة المنتج</td>
                      <td className="px-4 py-3 align-top">وصف خاص بالصفحة من القسم نفسه.</td>
                      <td className="px-4 py-3 align-top">
                        حتى <strong>160 حرفًا</strong>، وفيه عدّاد للحروف.
                      </td>
                    </tr>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">الرابط (Slug)</td>
                      <td className="px-4 py-3 align-top">يمكن تركه فارغًا، فيُعيَّن الرابط الافتراضي للمنتج.</td>
                      <td className="px-4 py-3 align-top">
                        الجزء الأخير من عنوان المنتج، ويأتي بعد <code className="rounded bg-black/5 px-1 dark:bg-white/10">products/</code>.
                      </td>
                    </tr>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">النص البديل للصور</td>
                      <td className="px-4 py-3 align-top">
                        من صفحة المنتجات ← «إضافة صورة أو فيديو» ← حقل Alt ← وصف الصورة.
                      </td>
                      <td className="px-4 py-3 align-top">
                        حقل «النص البديل» داخل نافذة الصورة، بالعربية والإنجليزية.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className={h3Class}>أربع نتائج عملية من الجدول</h3>
              <List className="mt-0">
                <li>
                  <strong>الوصف المختصر في زد ليس نسخة مصغّرة من التفصيلي:</strong> هو النص الذي يظهر في بطاقة
                  المنتج، و250 حرفًا لا تتسع لأكثر من فكرة واحدة واضحة.
                </li>
                <li>
                  <strong>حقل العنوان يسمح بـ256 حرفًا، لكن Google تقتطع العنوان لتناسب عرض الجهاز</strong>
                  <Cite id={2} />؛ فالكتابة الطويلة اختيار خاطئ، والكتابة المشتّتة أسوأ.
                </li>
                <li>
                  <strong>وصف صفحة البحث حقل مختلف عن الوصف المرئي:</strong> من ينسخ الوصف التفصيلي في حقل
                  المقتطف يكتب نصًا طويلًا يقتطعه محرك البحث من منتصفه.
                </li>
                <li>
                  <strong>إهمال الحقلين لا يترك فراغًا:</strong> إن تركت عنوان الصفحة ووصفها فارغين، استعملت
                  محركات البحث اسم المنتج ووصفه <Cite id={7} /> — أي نصًا عامًا لم تكتبه أنت.
                </li>
              </List>
            </section>

            <section id="google" className="scroll-mt-8">
              <h2 className={h2Class}>04 — ما تقوله Google بالضبط</h2>
              <p>
                هذا الفصل يلخّص ما ورد في الوثائق الرسمية، مع الإشارة إلى المرجع الذي يدعم كل نقطة. لم أضف
                قاعدة لم تُذكر.
              </p>

              <h3 className={h3Class}>عنوان النتيجة (Title link)</h3>
              <p>
                توصي Google بكتابة نص وصفي وموجز في وسم العنوان، وتنصح بتجنّب التوصيفات المبهمة، وبالابتعاد عن
                حشو الكلمات المفتاحية، وتوضح أن العنوان يُقتطع في النتائج ليلائم عرض الجهاز <Cite id={2} />.
                كما قد تُنشئ Google عنوانًا بديلًا من محتوى الصفحة إذا رأت أنه أدق من العنوان المكتوب.
              </p>

              <h3 className={h3Class}>المقتطف (Snippet)</h3>
              <p>
                يُبنى المقتطف أساسًا من محتوى الصفحة، وقد تستخدم Google وصف الصفحة (Meta Description) إذا كان
                أدق في نظرها، وتُظهر مقتطفات مختلفة لبحثات مختلفة. ولا تفرض حدًا لطول الوصف، لكنها تقتطع
                المعروض منه <Cite id={3} />. النتيجة: الحقل المكتوب مادة مرشحة، والمقتطف قد يأتي من الوصف
                المرئي — فالاثنان يجب أن يكونا واضحين، لا واحدًا فقط.
              </p>

              <h3 className={h3Class}>المحتوى المفيد والثقة</h3>
              <p>
                تُرتّب Google المعلومات المفيدة والموثوقة، وتقدّم إرشادها المعروف بـ E-E-A-T: الخبرة،
                والتخصص، والسلطة، والثقة — وتوضح أن <strong>الثقة أهم هذه العناصر</strong> <Cite id={1} />.
                ولهذا يختلف وصف مرطب كتبته صيدلية تعرف تركيبها عن وصف كتبه من لم يرَ المنتج.
              </p>

              <h3 className={h3Class}>ميزات البحث التوليدية</h3>
              <p>
                تُصرّح Google بأن أفضل ممارسات SEO ما زالت ذات صلة بميزات البحث المولّدة، لأنها مبنية على
                أنظمة الترتيب والجودة نفسها <Cite id={4} />. أي أنه لا يوجد «تحسين للذكاء الاصطناعي» بديل عن
                وصف دقيق ومكتمل.
              </p>

              <h3 className={h3Class}>بيانات المنتج المنظمة</h3>
              <p>
                عند إضافة البيانات المنظمة يمكن أن يظهر السعر والتوفر والتقييم والشحن في النتائج، وللصفحات
                القابلة للشراء نوع «قوائم التجار» (Merchant listings) يتضمن تفاصيل إضافية مثل المقاسات وسياسة
                الاسترجاع <Cite id={5} />.
              </p>
            </section>

            <section id="template" className="scroll-mt-8">
              <h2 className={h2Class}>05 — قالب الوصف في سبعة أسطر</h2>
              <p>استخدم هذا الترتيب في كل منتج، وعدّل الطول بحسب تعقيد المنتج لا بحسب الصفحة:</p>
              <List ordered className="mt-3">
                <li>
                  <strong>سطر الفائدة:</strong> ماذا يغيّر المنتج في يوم العميل؟ جملة واحدة تبدأ بالنتيجة لا
                  بالاسم.
                </li>
                <li>
                  <strong>ثلاثة إلى خمسة مواصفات مؤكدة:</strong> المادة، المقاس، الوزن، الطاقة، عدد القطع — ما
                  هو مكتوب في بيانات المنتج عندك.
                </li>
                <li>
                  <strong>حالة الاستخدام:</strong> متى ولمن؟ حالة واحدة واقعية أفضل من قائمة احتمالات.
                </li>
                <li>
                  <strong>ما يجعله مختلفًا:</strong> فرق واحد قابل للإثبات، لا قائمة مزايا عامة.
                </li>
                <li>
                  <strong>ما يشمله الطلب:</strong> العدد، الملحقات، الضمان، التعليمات.
                </li>
                <li>
                  <strong>الشحن والاستبدال:</strong> مختصر وواضح، أو رابط مباشر للسياسة.
                </li>
                <li>
                  <strong>دعوة واحدة إلى إجراء:</strong> «أضفه إلى السلة»، أو «اسألنا عن المقاس المناسب».
                </li>
              </List>
              <div className="mt-4 rounded-xl border-s-4 border-accent bg-card-light p-4 dark:bg-card-dark">
                <p className="text-sm font-bold text-ink-light dark:text-ink-dark">ما لا يدخل القالب</p>
                <p className="mt-1 text-sm leading-7">
                  «الأفضل في المملكة» بلا دليل، و«جودة عالية» بلا معيار، وتكرار اسم المنتج في كل سطر — هذه
                  الثلاثة لا تُقنع عميلًا ولا تساعد محرك بحث.
                </p>
              </div>
            </section>

            <section id="beforeafter" className="scroll-mt-8">
              <h2 className={h2Class}>06 — قبل وبعد: مثالان</h2>

              <h3 className={h3Class}>منتج بسيط</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-accent/15 bg-card-light p-5 dark:bg-card-dark">
                  <p className="mb-2 text-xs font-bold text-ink-light/60 dark:text-ink-dark/60">قبل</p>
                  <p className="text-sm leading-7">
                    شمعة معطرة فاخرة، جودة عالية ورائحة رائعة، مناسبة لكل المناسبات. اطلبها الآن!
                  </p>
                </div>
                <div className="rounded-2xl border border-accent/40 bg-accent/5 p-5">
                  <p className="mb-2 text-xs font-bold text-accent">بعد</p>
                  <p className="text-sm leading-7">
                    شمعة معطرة برائحة الفانيلا والعود، مصنوعة من شمع الصويا في وعاء زجاجي بوزن [الوزن] جرام.
                    مدة احتراق تقريبية [المدة] ساعة. مناسبة لغرفة الجلوس أو كهدية بسيطة، وتصل في علبة هدايا.
                    تُشحن خلال [مدة الشحن]، والاستبدال متاح خلال [عدد] أيام إذا وصلت متضررة.
                  </p>
                </div>
              </div>
              <p className="mt-3">
                المشكلة في «قبل» ليست الكلمات، بل أن الوصف لا يجيب عن سؤال واحد: أي رائحة؟ كم ساعة؟ ما
                الحجم؟ وماذا يشمل الطلب؟ في «بعد» أُضيفت الرائحة والخامة والوزن والمدة والاستخدام وما يشمله
                الطلب وسياسة الاستبدال — معلومات يبحث عنها المشتري، ولا واحدة منها مبالغة.
              </p>

              <h3 className={h3Class}>منتج تقني</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-accent/15 bg-card-light p-5 dark:bg-card-dark">
                  <p className="mb-2 text-xs font-bold text-ink-light/60 dark:text-ink-dark/60">قبل</p>
                  <p className="text-sm leading-7">
                    مكواة شعر احترافية بأحدث التقنيات، نتائج مثالية في دقائق. الأكثر مبيعًا.
                  </p>
                </div>
                <div className="rounded-2xl border border-accent/40 bg-accent/5 p-5">
                  <p className="mb-2 text-xs font-bold text-accent">بعد</p>
                  <p className="text-sm leading-7">
                    مكواة شعر بحرارة قابلة للضبط من [الحد الأدنى] إلى [الحد الأقصى] درجة، وألواح سيراميك
                    بمقاس [المقاس]، وسلك بطول [الطول] متر. تناسب الشعر المتوسط إلى الطويل والاستخدام المنزلي
                    مرة إلى مرتين أسبوعيًا. تُسخّن خلال [المدة] ثانية، وتُغلق للتخزين. تشمل الدليل وسلك
                    الطاقة، ويغطيها ضمان [المدة].
                  </p>
                </div>
              </div>
              <p className="mt-3">
                ما تغيّر: حرارة محددة، ومادة اللوح، وحالة الاستخدام، وما يشمله الصندوق، والضمان. والعميل
                الذي يبحث «مكواة بحرارة قابلة للضبط» يجد جوابه في الصفحة لا في سؤال على واتساب. الأقواس في
                المثالين ليست حشوًا: كل رقم فيها يجب أن يأتي من بيانات منتجك، وإلا صار وصفًا لا يملكه أحد.
              </p>
            </section>

            <section id="keywords" className="scroll-mt-8">
              <h2 className={h2Class}>07 — الكلمات المفتاحية ومواضعها</h2>
              <p>القاعدة: كلمة أساسية واحدة لكل منتج، ومشتقاتها موزّعة في المواضع الطبيعية لا في كل سطر.</p>

              <div className="my-5 overflow-x-auto rounded-2xl border border-accent/15">
                <table className="w-full min-w-[560px] border-collapse text-sm leading-7">
                  <caption className="px-4 pt-4 text-start text-xs font-semibold text-ink-light/60 dark:text-ink-dark/60">
                    مواضع الكلمة الأساسية ومشتقاتها في صفحة المنتج.
                  </caption>
                  <thead>
                    <tr className="bg-accent/5">
                      <th scope="col" className="px-4 py-3 text-start font-bold text-ink-light dark:text-ink-dark">الموضع</th>
                      <th scope="col" className="px-4 py-3 text-start font-bold text-ink-light dark:text-ink-dark">ما يُكتب فيه</th>
                      <th scope="col" className="px-4 py-3 text-start font-bold text-ink-light dark:text-ink-dark">مثال</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">اسم المنتج</td>
                      <td className="px-4 py-3 align-top">النوع + الصفة المميزة</td>
                      <td className="px-4 py-3 align-top">مكواة شعر سيراميك بحرارة قابلة للضبط</td>
                    </tr>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">الوصف المختصر</td>
                      <td className="px-4 py-3 align-top">الفائدة الأساسية</td>
                      <td className="px-4 py-3 align-top">مكواة تناسب الاستخدام المنزلي وتُغلق للتخزين</td>
                    </tr>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">الوصف التفصيلي</td>
                      <td className="px-4 py-3 align-top">المشتقات والأسئلة</td>
                      <td className="px-4 py-3 align-top">لوح سيراميك، حرارة قابلة للضبط، مكواة شعر للسفر</td>
                    </tr>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">عنوان صفحة المنتج</td>
                      <td className="px-4 py-3 align-top">الكلمة الأساسية + الفائدة</td>
                      <td className="px-4 py-3 align-top">مكواة شعر سيراميك بحرارة قابلة للضبط</td>
                    </tr>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">وصف صفحة المنتج</td>
                      <td className="px-4 py-3 align-top">سبب النقر</td>
                      <td className="px-4 py-3 align-top">سيراميك بحرارة قابلة للضبط، وتُغلق للتخزين، بضمان [المدة]</td>
                    </tr>
                    <tr className="border-t border-accent/10">
                      <td className="px-4 py-3 align-top font-semibold">النص البديل</td>
                      <td className="px-4 py-3 align-top">وصف الصورة الحقيقي</td>
                      <td className="px-4 py-3 align-top">مكواة شعر سيراميك بيضاء على طاولة خشبية</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                <strong>كيف تعرف الكلمات التي يبحث عنها عميلك فعلًا؟</strong> مركز مساعدة زد يذكر أدوات
                صريحة لهذا: Google Keyword Planner وGoogle Trends وUbersuggest وSemrush <Cite id={7} />.
                والأدق من كل ذلك بيانات متجرك: تقرير البحث الداخلي، ورسائل العملاء، واستعلامات Search Console
                — هذه تكشف الكلمات التي يكتبها عميلك ولا تكتبها أنت.
              </p>
              <div className="mt-4 rounded-xl border-s-4 border-accent bg-card-light p-4 dark:bg-card-dark">
                <p className="text-sm font-bold text-ink-light dark:text-ink-dark">تنبيه</p>
                <p className="mt-1 text-sm leading-7">
                  لا تعتمد على رقم حجم بحث تنشره مقالة بلا أداة. الأرقام الحقيقية تأتي من الأدوات أعلاه أو من
                  بيانات حسابك، وأي رقم غير مسند هو تخمين.
                </p>
              </div>
            </section>

            <section id="mistakes" className="scroll-mt-8">
              <h2 className={h2Class}>08 — سبعة أخطاء وخطر كل واحد</h2>
              <List ordered>
                <li>
                  <strong>لصق الوصف نفسه في عشرين منتجًا:</strong> يخلق صفحات متشابهة لا تخدم أي سؤال بعينه،
                  ويُفقد الثقة في المتجر.
                </li>
                <li>
                  <strong>حشو الكلمات المفتاحية:</strong> Google تنصح بتجنّبه صراحة في العناوين، وهو في الوصف
                  أسوأ لأنه يُقرأ مرة واحدة ولا يُشترى.
                </li>
                <li>
                  <strong>وصف بلا مواصفات:</strong> «جودة عالية» ليست معلومة؛ العميل يقارن بالأرقام.
                </li>
                <li>
                  <strong>وعود صحية أو نتائج مضمونة:</strong> تُعرّض المتجر للمساءلة، وتسقط عند أول اعتراض.
                </li>
                <li>
                  <strong>نسخ وصف المورّد:</strong> قد يحمل تفاصيل لا تنطبق على مخزونك: مقاسات، ضمان، بلد
                  منشأ.
                </li>
                <li>
                  <strong>إهمال النص البديل للصور:</strong> مطلوب عمليًا في المنصتين، ومصدر ظهور في البحث
                  يُهدر بتركه.
                </li>
                <li>
                  <strong>وصف طويل بلا تنسيق:</strong> عميل الجوال يحتاج عناوين ونقاطًا، لا كتلة نصية واحدة.
                </li>
              </List>
            </section>

            <section id="checklist" className="scroll-mt-8">
              <h2 className={h2Class}>09 — قائمة تحقق قبل النشر</h2>
              <p>
                اثنتا عشرة نقطة تُقرأ قبل ضغط «حفظ المنتج»، وتوفر أكثر من جولة مراجعة بعد النشر.
              </p>
              <ul className="mt-3 grid gap-2">
                {[
                  'الاسم يوصف المنتج، لا يطلق عليه وصفًا عامًا.',
                  'الوصف المختصر في زد يحمل فكرة واحدة في حدود 250 حرفًا.',
                  'الوصف التفصيلي فيه فائدة، ومواصفات، وما يشمله الطلب.',
                  'كل رقم في الوصف موجود في بيانات المنتج.',
                  'عنوان صفحة المنتج في حدود 70 حرفًا تقريبًا.',
                  'وصف صفحة البحث مكتوب لنفسه، لا منسوخ من الوصف التفصيلي.',
                  'الرابط (Slug) واضح ويحمل الكلمة المفتاحية.',
                  'النص البديل مكتوب لصور المنتج.',
                  'الشحن والاستبدال مذكوران أو مربوطان.',
                  'دعوة واحدة إلى إجراء في آخر الوصف.',
                  'قراءة الوصف على الجوال قبل النشر.',
                  'لا وعود مضمونة ولا مزايا غير مثبتة.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 border-b border-accent/10 pb-2 text-sm leading-7">
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-block h-4 w-4 flex-none rounded border-2 border-accent/35"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="measure" className="scroll-mt-8">
              <h2 className={h2Class}>10 — القياس ومتى يظهر الأثر</h2>
              <p>
                مركز مساعدة زد يوضح أن محركات البحث تحتاج وقتًا لزيارة المتجر وتحديث النتائج، وأن أثر منتج
                جديد أو عنوان أو وصف معدّل <strong>لا يظهر عادة قبل ثلاثة أشهر على الأقل</strong>{' '}
                <Cite id={7} />. لذلك من الخطأ تغيير الوصف كل أسبوع بناءً على انطباع.
              </p>
              <p className="mt-3">ما يُقاس فعليًا:</p>
              <List ordered className="mt-2">
                <li>
                  <strong>معدل التحويل من صفحة المنتج:</strong> الطلبات مقسومة على زيارات الصفحة.
                </li>
                <li>
                  <strong>الأسئلة المتكررة على واتساب ورسائل المتجر:</strong> كل سؤال يتكرر مرتين مكانه
                  الوصف.
                </li>
                <li>
                  <strong>نسبة الإرجاع وأسبابها:</strong> أعلى مؤشر على وصف غير دقيق.
                </li>
                <li>
                  <strong>ظهور الصفحة في Search Console:</strong> لاستعلامات المنتج ونسبة النقر.
                </li>
                <li>
                  <strong>عمق التمرير على الجوال:</strong> إن كانت لديك أداة قياس، لمعرفة أين يتوقف القارئ.
                </li>
              </List>
              <p className="mt-3">
                الترتيب الصحيح للعمل: ابدأ بالمنتجات العشرة الأعلى مبيعًا، ثم الأكثر أسئلة، ثم الباقي. إعادة
                كتابة عشر صفحات بدقة أفضل من مئة صفحة منسوخة.
              </p>
            </section>

            <section id="faq" className="scroll-mt-8">
              <h2 className={h2Class}>11 — أسئلة شائعة</h2>
              <div className="grid gap-4">
                {BLOG_ARTICLE_FAQS.map((faq) => (
                  <div key={faq.q} className="rounded-2xl border border-accent/15 bg-card-light p-5 dark:bg-card-dark">
                    <h3 className="mb-2 font-bold text-ink-light dark:text-ink-dark">{faq.q}</h3>
                    <p className="text-sm leading-7">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="references" aria-labelledby="references-heading" className="scroll-mt-8 border-t border-accent/15 pt-6">
              <h2 id="references-heading" className={h2Class}>12 — المراجع</h2>
              <p className="text-sm">
                تحقّقتُ من جميع الروابط وقرأت محتواها (تاريخ الوصول: 10 ديسمبر 2026).
              </p>
              <List ordered className="mt-3 text-sm leading-7">
                <li>
                  <strong>Google Search Central</strong> — Creating helpful, reliable, people-first content. تدعم:
                  أولوية المحتوى للناس، وE-E-A-T، وأن الثقة أهم عناصرها.{' '}
                  <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noreferrer" className={linkClass}>
                    developers.google.com
                  </a>
                </li>
                <li>
                  <strong>Google Search Central</strong> — Influencing your title links in search results. تدعم:
                  العناوين الوصفية الموجزة، وتجنّب الحشو، واقتطاع العنوان في النتائج.{' '}
                  <a href="https://developers.google.com/search/docs/appearance/title-link" target="_blank" rel="noreferrer" className={linkClass}>
                    developers.google.com
                  </a>
                </li>
                <li>
                  <strong>Google Search Central</strong> — Control your snippets in search results. تدعم: بناء
                  المقتطف من محتوى الصفحة، واستخدام وصف الصفحة بديلًا، ولا حد لطوله مع اقتطاع المعروض.{' '}
                  <a href="https://developers.google.com/search/docs/appearance/snippet" target="_blank" rel="noreferrer" className={linkClass}>
                    developers.google.com
                  </a>
                </li>
                <li>
                  <strong>Google Search Central</strong> — Optimizing your website for generative AI features on
                  Google Search. تدعم: بقاء ممارسات SEO ذات صلة بميزات البحث التوليدية.{' '}
                  <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noreferrer" className={linkClass}>
                    developers.google.com
                  </a>
                </li>
                <li>
                  <strong>Google Search Central</strong> — Introduction to Product structured data. تدعم: إمكانية
                  ظهور السعر والتوفر والتقييم والشحن، والفرق بين Product snippets وMerchant listings.{' '}
                  <a href="https://developers.google.com/search/docs/appearance/structured-data/product" target="_blank" rel="noreferrer" className={linkClass}>
                    developers.google.com
                  </a>
                </li>
                <li>
                  <strong>مركز مساعدة سلة</strong> — تحسين ظهور متجرك على محركات البحث SEO (آخر تحديث 18 أغسطس
                  2026). تدعم: مكان حقول SEO لصفحة المنتج، وحقل النص البديل للصور، وإرسال خريطة الموقع.{' '}
                  <a href="https://help.salla.sa/article/-%D8%AA%D8%AD%D8%B3%D9%8A%D9%86-%D8%B8%D9%87%D9%88%D8%B1-%D9%85%D8%AA%D8%AC%D8%B1%D9%83-%D8%B9%D9%84%D9%89-%D9%85%D8%AD%D8%B1%D9%83%D8%A7%D8%AA-%D8%A7%D9%84%D8%A8%D8%AD%D8%AB-seo/gmzx0xblr3ajerkciyoxke1e" target="_blank" rel="noreferrer" className={linkClass}>
                    help.salla.sa
                  </a>
                </li>
                <li>
                  <strong>مركز مساعدة زد</strong> — تفاصيل المنتج (تحديث أكتوبر 2026). تدعم: الوصف المختصر 250
                  حرفًا لكل لغة، والوصف التفصيلي بلا حد، وعنوان الصفحة حتى 256 حرفًا (والأنسب 70)، ووصف الصفحة
                  160 حرفًا، والرابط بعد <code className="rounded bg-black/5 px-1 dark:bg-white/10">products/</code>،
                  وأدوات الكلمات المفتاحية، وأن الأثر لا يظهر عادة قبل ثلاثة أشهر.{' '}
                  <a href="https://help.zid.sa/ar/products/product-details" target="_blank" rel="noreferrer" className={linkClass}>
                    help.zid.sa
                  </a>
                </li>
              </List>

              <div className="mt-7 grid gap-4 rounded-2xl border border-accent/20 bg-card-light p-5 dark:bg-card-dark sm:grid-cols-[auto_minmax(0,1fr)]">
                <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-accent text-xl font-black text-white">
                  س
                </span>
                <div>
                  <p className="font-bold text-ink-light dark:text-ink-dark">سمية الحاصبي</p>
                  <p className="mt-1 text-sm leading-7">
                    كاتبة محتوى تسويقي وإعلاني بخبرة تتجاوز أربع سنوات في السوق الخليجي: محتوى المتاجر
                    الإلكترونية ووصف المنتجات (SEO / GEO / AEO)، وإدارة حسابات التواصل الاجتماعي، وسكربتات
                    الفيديو الإعلاني والـ UGC.
                  </p>
                  <p className="mt-2 text-sm">
                    <a href="https://wa.me/967785759951" target="_blank" rel="noreferrer" className={linkClass}>واتساب</a>
                    {' · '}
                    <a href="https://www.linkedin.com/in/sumaiaalhasbi/" target="_blank" rel="noreferrer" className={linkClass}>لينكدإن</a>
                  </p>
                </div>
              </div>
            </section>

            <div className="flex flex-wrap gap-3 border-t border-accent/15 pt-6">
              <a href="/#services" className="rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-accent-soft">استعراض الخدمات</a>
              <a href="/#portfolio" className="rounded-xl border border-accent/30 px-5 py-3 text-sm font-bold text-ink-light transition hover:border-accent hover:text-accent dark:text-ink-dark">نماذج الأعمال</a>
              <a href="/#contact" className="rounded-xl border border-accent/30 px-5 py-3 text-sm font-bold text-ink-light transition hover:border-accent hover:text-accent dark:text-ink-dark">التواصل</a>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
