import { ArrowUpLeft, CalendarDays, List } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const BLOG_IMAGE = '/images/blog-content-saudi.jpg';

const CONTENT_ITEMS = [
  { id: 'blog-goal', ar: 'ابدئي من الهدف والجمهور', en: 'Start with the goal and audience' },
  { id: 'blog-voice', ar: 'الفصحى السهلة أم اللهجة السعودية؟', en: 'Simple Arabic or Saudi dialect?' },
  { id: 'blog-structure', ar: 'تركيبة النص الذي يحوّل', en: 'The structure of converting copy' },
  { id: 'blog-seo', ar: 'الكلمات المفتاحية والروابط الداخلية', en: 'Keywords and internal links' },
];

export default function Blog() {
  const { t } = useApp();

  return (
    <section id="blog" className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm font-bold text-accent">
          {t('الرؤى والمقالات', 'Insights & Articles')}
        </span>
        <h2 className="mt-4 text-2xl font-extrabold text-ink-light dark:text-ink-dark sm:text-[32px]">
          {t('محتوى يساعدك تكتب وتسوّق بوضوح', 'Practical content for clearer marketing')}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-ink-light/70 dark:text-ink-dark/70 sm:text-base">
          {t('أفكار مختصرة عن كتابة المحتوى التسويقي، وصف المنتجات، السوشيال ميديا، وسكربتات الفيديو للسوق السعودي.', 'Short, useful insights on marketing copy, product descriptions, social content, and video scripts.')}
        </p>
      </div>

      <article className="overflow-hidden rounded-3xl border border-accent/20 bg-card-light shadow-xl dark:bg-card-dark">
        <div className="grid lg:grid-cols-[1.05fr_1fr]">
          <div className="min-h-[260px] overflow-hidden bg-black lg:min-h-[420px]">
            <img src={BLOG_IMAGE} alt={t('نماذج من كتابة محتوى تسويقي لمتجر سعودي', 'Marketing content examples for a Saudi store')} className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]" loading="lazy" />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
            <div className="mb-5 flex items-center gap-2 text-xs font-bold text-accent"><CalendarDays className="h-4 w-4" /><time dateTime="2026-12-08">8 ديسمبر 2026</time></div>
            <h3 className="text-2xl font-extrabold leading-[1.5] text-ink-light dark:text-ink-dark sm:text-3xl">{t('كتابة محتوى تسويقي في السعودية: كيف تختار اللغة والقناة والنص الذي يحوّل؟', 'Marketing content in Saudi Arabia: choosing the right language, channel, and message')}</h3>
            <p className="mt-5 text-sm leading-8 text-ink-light/75 dark:text-ink-dark/75 sm:text-base">{t('الكتابة الجيدة لا تبدأ بالكلمات المفتاحية، بل بفهم العميل والهدف والقناة. في هذا الدليل أرتب لك طريقة اختيار الفصحى السهلة أو اللهجة السعودية، وبناء نص واضح لصفحة الخدمة أو وصف المنتج أو إعلان سناب وتيك توك.', 'Good copy starts with the customer, goal, and channel. This guide explains how to choose the right voice and structure clear service pages, product descriptions, and short-form ads.')}</p>

            <div className="mt-6 rounded-2xl border border-accent/15 bg-accent/5 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-extrabold text-ink-light dark:text-ink-dark"><List className="h-4 w-4 text-accent" />{t('محتويات المقال', 'Article contents')}</div>
              <nav aria-label={t('محتويات المقال', 'Article contents')}><ol className="grid gap-2">{CONTENT_ITEMS.map((item, index) => <li key={item.id}><a href={`#${item.id}`} className="flex items-start gap-2 text-sm leading-7 text-ink-light/80 transition hover:text-accent dark:text-ink-dark/80"><span className="mt-1 text-xs font-bold text-accent">{index + 1}.</span><span>{t(item.ar, item.en)}</span></a></li>)}</ol></nav>
            </div>

            <a href="#blog-goal" className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-accent-soft">{t('اقرئي الملخص', 'Read the summary')}<ArrowUpLeft className="h-4 w-4" /></a>
          </div>
        </div>

        <div className="grid gap-8 border-t border-accent/10 p-6 sm:p-9 lg:grid-cols-[220px_1fr] lg:p-12">
          <aside className="h-fit rounded-2xl border border-accent/15 bg-accent/5 p-4 lg:sticky lg:top-24"><h4 className="mb-3 text-base font-extrabold text-ink-light dark:text-ink-dark">{t('تنقّل سريع', 'Quick navigation')}</h4><nav aria-label={t('التنقل داخل المقال', 'Article navigation')}><ul className="grid gap-2">{CONTENT_ITEMS.map((item) => <li key={item.id}><a href={`#${item.id}`} className="text-sm leading-7 text-ink-light/75 transition hover:text-accent dark:text-ink-dark/75">{t(item.ar, item.en)}</a></li>)}</ul></nav></aside>

          <div className="space-y-7 text-sm leading-8 text-ink-light/80 dark:text-ink-dark/80 sm:text-base">
            <section id="blog-goal" className="scroll-mt-24"><h4 className="mb-2 text-xl font-extrabold text-ink-light dark:text-ink-dark">{t('1. ابدئي من الهدف والجمهور', '1. Start with the goal and audience')}</h4><p>{t('قبل كتابة أي إعلان أو وصف منتج، حددي المطلوب: زيادة الطلبات، تعريف العلامة، أو تحويل الزيارة إلى تواصل. بعدها اكتبي لمن؟ عميل متجر عطور، صاحب متجر سلة أو زد، أو جمهور يتابعك في تيك توك وسناب. كلما كان الجمهور أوضح، صار الأسلوب والرسالة أقوى.', 'Before writing an ad or product description, define the goal and audience. A clear audience creates a stronger message and voice.')}</p></section>
            <section id="blog-voice" className="scroll-mt-24"><h4 className="mb-2 text-xl font-extrabold text-ink-light dark:text-ink-dark">{t('2. الفصحى السهلة أم اللهجة السعودية؟', '2. Simple Arabic or Saudi dialect?')}</h4><p>{t('الفصحى السهلة مناسبة للصفحات التعريفية والوصف الرسمي، بينما اللهجة السعودية تقرّب إعلان سناب أو تيك توك من الجمهور. الاختيار ليس عشوائيًا؛ نضبط النبرة حسب المنصة والمنتج، مع الحفاظ على الوضوح والاحترام وعدم المبالغة في الوعود.', 'Simple Arabic suits formal pages, while Saudi dialect can make short-form ads feel closer. The voice should match the platform and product without exaggerated promises.')}</p></section>
            <section id="blog-structure" className="scroll-mt-24"><h4 className="mb-2 text-xl font-extrabold text-ink-light dark:text-ink-dark">{t('3. تركيبة النص الذي يحوّل', '3. The structure of converting copy')}</h4><p>{t('ابدئي بمشكلة أو رغبة واضحة، ثم اشرحي الفائدة، وقدّمي إثباتًا أو مثالًا، وأجيبي عن الاعتراض المتوقع، واختمي بدعوة مباشرة للفعل. هذه الصيغة تنفع في صفحة الخدمة، وصف منتجات سلة وزد، وسكربت إعلان قصير.', 'Start with a clear problem or desire, explain the benefit, add proof or an example, answer an objection, and finish with a direct call to action. This works for service pages, Salla and Zid product descriptions, and short ad scripts.')}</p></section>
            <section id="blog-seo" className="scroll-mt-24"><h4 className="mb-2 text-xl font-extrabold text-ink-light dark:text-ink-dark">{t('4. الكلمات المفتاحية والروابط الداخلية', '4. Keywords and internal links')}</h4><p>{t('استخدمي عبارة البحث في العنوان والوصف والنص البديل بصورة طبيعية، ثم اربطي القارئ بالصفحات ذات الصلة مثل الخدمات والأعمال وطريقة العمل والتواصل. يمكنك الانتقال إلى قسم الخدمات من هنا: ', 'Use the search phrase naturally in the title, description, and alt text, then guide readers to related pages such as services, portfolio, process, and contact. Explore ')}<a href="#services" className="font-bold text-accent hover:underline">{t('خدمات كتابة المحتوى', 'content writing services')}</a>{t('، ثم ', ', then visit the ')}<a href="#portfolio" className="font-bold text-accent hover:underline">{t('نماذج الأعمال', 'portfolio')}</a>.</p></section>
          </div>
        </div>

        <div className="border-t border-accent/10 px-6 py-5 sm:px-9 lg:px-12"><p className="text-xs leading-7 text-ink-light/60 dark:text-ink-dark/60">{t('كلمات مفتاحية مرتبطة: كاتبة محتوى سعودية، كتابة محتوى تسويقي في السعودية، كتابة وصف منتجات سلة وزد، كتابة محتوى سوشيال ميديا باللهجة السعودية، وكتابة سكربت إعلان باللهجة السعودية.', 'Related topics: Saudi content writer, marketing content in Saudi Arabia, Salla and Zid product descriptions, Saudi social media copy, and Saudi ad scripts.')}</p></div>
      </article>
    </section>
  );
}
