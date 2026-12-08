import { useApp } from '@/context/AppContext';
import {
  BLOG_ARTICLE_IMAGE,
  BLOG_ARTICLE_PATH,
  BLOG_ARTICLE_TITLE,
} from '@/data/blogArticle';

export default function Blog() {
  const { t } = useApp();

  return (
    <section id="blog" className="mx-auto max-w-5xl px-5 py-14 sm:py-16">
      <div className="mb-8 text-center">
        <h2 className="text-xl font-extrabold text-ink-light dark:text-ink-dark sm:text-2xl">
          {t('دراسات وأدلة المحتوى والتسويق', 'Content & Marketing Guides')}
        </h2>
      </div>
      <article className="overflow-hidden rounded-3xl border border-accent/20 bg-card-light shadow-xl transition hover:-translate-y-1 hover:shadow-2xl dark:bg-card-dark">
        <a
          href={BLOG_ARTICLE_PATH}
          className="group block rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label={t(`افتح الدراسة: ${BLOG_ARTICLE_TITLE}`, `Read: ${BLOG_ARTICLE_TITLE}`)}
        >
          <img
            src={BLOG_ARTICLE_IMAGE}
            alt={t(
              'حاسوب محمول يعرض خطة محتوى أثناء العمل على استراتيجية تسويقية',
              'A laptop showing a content plan during marketing strategy work',
            )}
            className="aspect-[16/8] w-full object-cover transition duration-500 group-hover:scale-[1.01]"
            loading="lazy"
            width="1800"
            height="1200"
          />
          <h3 className="px-5 py-5 text-xl font-bold leading-relaxed text-ink-light transition group-hover:text-accent dark:text-ink-dark sm:px-7 sm:py-6 sm:text-2xl">
            {t(BLOG_ARTICLE_TITLE, 'Marketing content in Saudi Arabia: a practical guide for Salla and Zid stores')}
          </h3>
        </a>
      </article>
    </section>
  );
}
