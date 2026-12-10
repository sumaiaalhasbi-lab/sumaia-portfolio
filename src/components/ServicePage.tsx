import { useApp } from '@/context/AppContext';
import { WHATSAPP_URL } from '@/data/links';
import { Check, ArrowLeft } from 'lucide-react';
import type { ServiceContent } from '@/data/services';

const linkClass =
  'font-bold text-accent underline decoration-accent/40 underline-offset-4 transition hover:decoration-accent';

export default function ServicePage({ service }: { service: ServiceContent }) {
  const { t } = useApp();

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

      <article className="mx-auto max-w-4xl">
        <nav aria-label="مسار الصفحة" className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-ink-light/60 dark:text-ink-dark/60">
          <a href="/" className="transition hover:text-accent">الرئيسية</a>
          <span aria-hidden="true">/</span>
          <span>الخدمات</span>
          <span aria-hidden="true">/</span>
          <span className="text-ink-light/80 dark:text-ink-dark/80">{service.h1}</span>
        </nav>

        <h1 className="max-w-3xl text-ink-light dark:text-ink-dark">{service.h1}</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-ink-light/75 dark:text-ink-dark/75">
          {service.lead}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-accent-soft"
          >
            {t('تواصل عبر واتساب', 'Chat on WhatsApp')}
          </a>
          <a
            href="/#portfolio"
            className="rounded-xl border border-accent/30 px-5 py-3 text-sm font-bold text-ink-light transition hover:border-accent hover:text-accent dark:text-ink-dark"
          >
            {t('نماذج الأعمال', 'See the work')}
          </a>
        </div>

        <section className="mt-12 grid gap-4 rounded-3xl border border-accent/15 bg-card-light p-6 dark:bg-card-dark sm:p-8">
          <h2 className="text-lg font-bold text-ink-light dark:text-ink-dark">{service.audienceTitle}</h2>
          <ul className="grid gap-3">
            {service.audience.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-8">
                <Check className="mt-1.5 h-4 w-4 flex-none text-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="mb-5 text-lg font-bold text-ink-light dark:text-ink-dark">{service.includesTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {service.includes.map((item) => (
              <div key={item.title} className="rounded-2xl border border-accent/15 bg-card-light p-5 dark:bg-card-dark">
                <h3 className="mb-2 font-bold text-ink-light dark:text-ink-dark">{item.title}</h3>
                <p className="text-sm leading-7 text-ink-light/80 dark:text-ink-dark/80">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-5 text-lg font-bold text-ink-light dark:text-ink-dark">طريقة العمل</h2>
          <ol className="grid gap-4">
            {service.steps.map((step, index) => (
              <li key={step.title} className="flex items-start gap-4 rounded-2xl border border-accent/15 bg-card-light p-5 dark:bg-card-dark">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-accent/10 text-sm font-bold text-accent">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-bold text-ink-light dark:text-ink-dark">{step.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-ink-light/80 dark:text-ink-dark/80">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="mb-5 text-lg font-bold text-ink-light dark:text-ink-dark">أسئلة شائعة</h2>
          <div className="grid gap-4">
            {service.faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-accent/15 bg-card-light p-5 dark:bg-card-dark">
                <h3 className="mb-2 font-bold text-ink-light dark:text-ink-dark">{faq.q}</h3>
                <p className="text-sm leading-7">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-4">
          <h2 className="text-lg font-bold text-ink-light dark:text-ink-dark">اقرأ أيضًا</h2>
          {service.related.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-start justify-between gap-4 rounded-2xl border border-accent/15 bg-card-light p-5 transition hover:border-accent/50 dark:bg-card-dark"
            >
              <span>
                <span className="block font-bold text-ink-light transition group-hover:text-accent dark:text-ink-dark">
                  {item.label}
                </span>
                <span className="mt-1 block text-sm leading-7 text-ink-light/75 dark:text-ink-dark/75">{item.text}</span>
              </span>
              <ArrowLeft className="mt-1 h-4 w-4 flex-none text-accent transition group-hover:-translate-x-1" aria-hidden="true" />
            </a>
          ))}
        </section>

        <section className="mt-12 rounded-3xl border border-accent/25 bg-accent/5 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-ink-light dark:text-ink-dark">
            {t('مشروعك يحتاج محتوى يشرح قيمته؟', 'Does your project need content that explains its value?')}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-8 text-ink-light/80 dark:text-ink-dark/80">
            أرسل تفاصيل المتجر أو المشروع، ونرتب نطاق العمل والمدة قبل البدء — بلا التزام طويل.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-accent-soft"
            >
              {t('تواصل عبر واتساب', 'Chat on WhatsApp')}
            </a>
            <a href="/#contact" className="rounded-xl border border-accent/30 px-5 py-3 text-sm font-bold text-ink-light transition hover:border-accent hover:text-accent dark:text-ink-dark">
              {t('صفحة التواصل', 'Contact page')}
            </a>
          </div>
          <p className="mt-4 text-xs text-ink-light/55 dark:text-ink-dark/55">
            <a href="/#services" className={linkClass}>استعراض كل الخدمات</a>
          </p>
        </section>
      </article>
    </main>
  );
}
