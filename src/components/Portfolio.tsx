import { useState, useRef, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Eye, Play } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const IMGS = [
  '/images/social-1.webp', '/images/social-2.webp', '/images/social-3.webp',
  '/images/social-4.webp', '/images/social-5.webp', '/images/social-6.webp',
];

const POST_IMAGES = [
  { thumb: '/images/posts-webp/p01-thumb.webp', full: '/images/posts-webp/p01.webp' },
  { thumb: '/images/posts-webp/p02-thumb.webp', full: '/images/posts-webp/p02.webp' },
  { thumb: '/images/posts-webp/p03-thumb.webp', full: '/images/posts-webp/p03.webp' },
  { thumb: '/images/posts-webp/p04-thumb.webp', full: '/images/posts-webp/p04.webp' },
  { thumb: '/images/posts-webp/p05-thumb.webp', full: '/images/posts-webp/p05.webp' },
  { thumb: '/images/posts-webp/p06-thumb.webp', full: '/images/posts-webp/p06.webp' },
  { thumb: '/images/posts-webp/p07-thumb.webp', full: '/images/posts-webp/p07.webp' },
  { thumb: '/images/posts-webp/p08-thumb.webp', full: '/images/posts-webp/p08.webp' },
  { thumb: '/images/posts-webp/p09-thumb.webp', full: '/images/posts-webp/p09.webp' },
  { thumb: '/images/posts-webp/p10-thumb.webp', full: '/images/posts-webp/p10.webp' },
  { thumb: '/images/posts-webp/p11-thumb.webp', full: '/images/posts-webp/p11.webp' },
  { thumb: '/images/posts-webp/p12-thumb.webp', full: '/images/posts-webp/p12.webp' },
  { thumb: '/images/posts-webp/p13-thumb.webp', full: '/images/posts-webp/p13.webp' },
  { thumb: '/images/posts-webp/p14-thumb.webp', full: '/images/posts-webp/p14.webp' },
  { thumb: '/images/posts-webp/p15-thumb.webp', full: '/images/posts-webp/p15.webp' },
  { thumb: '/images/posts-webp/p16-thumb.webp', full: '/images/posts-webp/p16.webp' },
  { thumb: '/images/posts-webp/p17-thumb.webp', full: '/images/posts-webp/p17.webp' },
  { thumb: '/images/posts-webp/p18-thumb.webp', full: '/images/posts-webp/p18.webp' },
  { thumb: '/images/posts-webp/p19-thumb.webp', full: '/images/posts-webp/p19.webp' },
  { thumb: '/images/posts-webp/p20-thumb.webp', full: '/images/posts-webp/p20.webp' },
  { thumb: '/images/posts-webp/p21-thumb.webp', full: '/images/posts-webp/p21.webp' },
  { thumb: '/images/posts-webp/p22-thumb.webp', full: '/images/posts-webp/p22.webp' },
  { thumb: '/images/posts-webp/p23-thumb.webp', full: '/images/posts-webp/p23.webp' },
  { thumb: '/images/posts-webp/p24-thumb.webp', full: '/images/posts-webp/p24.webp' },
  { thumb: '/images/posts-webp/p25-thumb.webp', full: '/images/posts-webp/p25.webp' },
  { thumb: '/images/posts-webp/p26-thumb.webp', full: '/images/posts-webp/p26.webp' },
  { thumb: '/images/posts-webp/p27-thumb.webp', full: '/images/posts-webp/p27.webp' },
  { thumb: '/images/posts-webp/p28-thumb.webp', full: '/images/posts-webp/p28.webp' },
  { thumb: '/images/posts-webp/p29-thumb.webp', full: '/images/posts-webp/p29.webp' },
  { thumb: '/images/posts-webp/p30-thumb.webp', full: '/images/posts-webp/p30.webp' },
  { thumb: '/images/posts-webp/p31-thumb.webp', full: '/images/posts-webp/p31.webp' },
  { thumb: '/images/posts-webp/p32-thumb.webp', full: '/images/posts-webp/p32.webp' },
  { thumb: '/images/posts-webp/p33-thumb.webp', full: '/images/posts-webp/p33.webp' },
  { thumb: '/images/posts-webp/p34-thumb.webp', full: '/images/posts-webp/p34.webp' },
  { thumb: '/images/posts-webp/p35-thumb.webp', full: '/images/posts-webp/p35.webp' },
  { thumb: '/images/posts-webp/p36-thumb.webp', full: '/images/posts-webp/p36.webp' },
  { thumb: '/images/posts-webp/p37-thumb.webp', full: '/images/posts-webp/p37.webp' },
  { thumb: '/images/posts-webp/p38-thumb.webp', full: '/images/posts-webp/p38.webp' },
  { thumb: '/images/posts-webp/p39-thumb.webp', full: '/images/posts-webp/p39.webp' },
  { thumb: '/images/posts-webp/p40-thumb.webp', full: '/images/posts-webp/p40.webp' },
  { thumb: '/images/posts-webp/p41-thumb.webp', full: '/images/posts-webp/p41.webp' },
  { thumb: '/images/posts-webp/p42-thumb.webp', full: '/images/posts-webp/p42.webp' },
  { thumb: '/images/posts-webp/p43-thumb.webp', full: '/images/posts-webp/p43.webp' },
  { thumb: '/images/posts-webp/p44-thumb.webp', full: '/images/posts-webp/p44.webp' },
  { thumb: '/images/posts-webp/p45-thumb.webp', full: '/images/posts-webp/p45.webp' },
  { thumb: '/images/posts-webp/p46-thumb.webp', full: '/images/posts-webp/p46.webp' },
  { thumb: '/images/posts-webp/p47-thumb.webp', full: '/images/posts-webp/p47.webp' },
  { thumb: '/images/posts-webp/p48-thumb.webp', full: '/images/posts-webp/p48.webp' },
  { thumb: '/images/posts-webp/p49-thumb.webp', full: '/images/posts-webp/p49.webp' },
  { thumb: '/images/posts-webp/p50-thumb.webp', full: '/images/posts-webp/p50.webp' },
  { thumb: '/images/posts-webp/p51-thumb.webp', full: '/images/posts-webp/p51.webp' },
  { thumb: '/images/posts-webp/p52-thumb.webp', full: '/images/posts-webp/p52.webp' },
  { thumb: '/images/posts-webp/p53-thumb.webp', full: '/images/posts-webp/p53.webp' },
  { thumb: '/images/posts-webp/p54-thumb.webp', full: '/images/posts-webp/p54.webp' },
  { thumb: '/images/posts-webp/p55-thumb.webp', full: '/images/posts-webp/p55.webp' },
  { thumb: '/images/posts-webp/p56-thumb.webp', full: '/images/posts-webp/p56.webp' },
  { thumb: '/images/posts-webp/p57-thumb.webp', full: '/images/posts-webp/p57.webp' },
  { thumb: '/images/posts-webp/p58-thumb.webp', full: '/images/posts-webp/p58.webp' },
  { thumb: '/images/posts-webp/p59-thumb.webp', full: '/images/posts-webp/p59.webp' },
  { thumb: '/images/posts-webp/p60-thumb.webp', full: '/images/posts-webp/p60.webp' },
  { thumb: '/images/posts-webp/p61-thumb.webp', full: '/images/posts-webp/p61.webp' },
  { thumb: '/images/posts-webp/p62-thumb.webp', full: '/images/posts-webp/p62.webp' },
  { thumb: '/images/posts-webp/p63-thumb.webp', full: '/images/posts-webp/p63.webp' },
];

const REELS = [
  { code: 'De6hCFCN0b1', views: '83K' },
  { code: 'DewEI_rtpHt', views: '22.9K' },
  { code: 'DeeMh8htqQA', views: '22.1K' },
  { code: 'DfUQAh1Nq8N', views: '12.4K' },
  { code: 'DfHga8Bthg5', views: '2,115' },
  { code: 'DfP3FzptsoY', views: '1,617' },
  { code: 'DePYchot5j2', views: '552' },
  { code: 'DebbA_0tDv7', views: '357' },
];


function LazyEmbed({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '1200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className="h-full w-full">
      {visible ? (
        <iframe src={src} title={title} loading="lazy" className="h-full w-full border-0" allowFullScreen />
      ) : null}
    </div>
  );
}

const YT_AI_VIDEOS = [
  'XcN-4sjAxk0',
  'uodwo7fDVKg',
  'h_CV4ypkoOA',
  'cxwzSCMv_x4',
  'hu_HZIzSafs',
  '5Nc_4pg8TeI',
  'kf3H2z_jUEc',
  'o7E_4NvvX_g',
  'XAPvYxMogVU',
  'XbF9SjCkWJU',
  'N5OTV4MyupU',
  'xM8v1eUocuY',
  'y5wrUqIM-80',
  'Gmy1HExFR8o',
];

const YT_SCRIPT_VIDEOS = [
  'bN9TpmqTXNw',
  'EfzfIHPNbwA',
  'hwh34SseYTU',
  'tdq7segc8nE',
  'zADtOgmfunE',
  'ELSh4XAqG1o',
  'WIAaxB8NMzE',
  '66kb3lkswXg',
  '1HxOdGFigBY',
  'OQvCHuxAtV8',
  'sLkyfzgr2js',
  'zpjialaVBik',
  'M4JN9LFL6Lw',
  '4PL97SGH-JE',
];

export default function Portfolio() {
  const { t } = useApp();
  const [tab, setTab] = useState<'ai-client' | 'ai-studio' | 'script'>('ai-client');
  const [stopV, setStopV] = useState(false);
  const [stopP, setStopP] = useState(false);
  const [modalVideo, setModalVideo] = useState<{ id: string; title: string } | null>(null);
  const [frameReady, setFrameReady] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const videoTrackRef = useRef<HTMLDivElement>(null);
  const postTrackRef = useRef<HTMLDivElement>(null);
  const hoveringInstaRef = useRef(false);

  useEffect(() => {
    const handleWindowBlur = () => {
      if (hoveringInstaRef.current || document.activeElement?.tagName === 'IFRAME') {
        setStopV(true);
      }
    };
    window.addEventListener('blur', handleWindowBlur);
    return () => window.removeEventListener('blur', handleWindowBlur);
  }, []);

  const instaUrl = (code: string) => 'https://www.' + 'instagram' + '.com/reel/' + code + '/embed/';
  const ytEmbedUrl = (id: string) => 'https://www.' + 'youtube-nocookie' + '.com/embed/' + id + '?autoplay=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&loop=1&playlist=' + id;
  const ytThumbUrl = (id: string) => 'https://i.' + 'ytimg' + '.com/vi/' + id + '/maxresdefault.jpg';
  const ytFallbackThumb = (id: string) => 'https://i.' + 'ytimg' + '.com/vi/' + id + '/hqdefault.jpg';

  const openModal = (id: string, title: string) => {
    setStopV(true);
    setFrameReady(false);
    setModalVideo({ id, title });
  };

  const stepV = (dir: 'left' | 'right') => {
    setStopV(true);
    const el = videoTrackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (dir === 'right') {
      if (el.scrollLeft >= maxScroll - 20) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: 300, behavior: 'smooth' });
    } else {
      if (el.scrollLeft <= 20) el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      else el.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const stepP = (dir: 'left' | 'right') => {
    setStopP(true);
    const el = postTrackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (dir === 'right') {
      if (el.scrollLeft >= maxScroll - 20) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: 340, behavior: 'smooth' });
    } else {
      if (el.scrollLeft <= 20) el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      else el.scrollBy({ left: -340, behavior: 'smooth' });
    }
  };
  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
      <style>{`
        @keyframes loopX { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .run-v { display: flex; width: max-content; animation: loopX 45s linear infinite; }
        .run-v-drive { display: flex; width: max-content; animation: loopX 75s linear infinite; }
        .run-p { display: flex; width: max-content; animation: loopX 120s linear infinite; }
        .run-v:hover, .run-v-drive:hover, .run-p:hover { animation-play-state: paused; }
        .stop-all { animation: none !important; }
      `}</style>

      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-base font-bold text-accent">{t('أعمالي', 'Portfolio')}</span>
        <h2 className="mt-4 text-2xl font-extrabold text-ink-light dark:text-ink-dark sm:text-[32px]">{t('مشاريع وأعمال تثبت النتائج', 'Projects that prove results')}</h2>
      </div>

      <div id="social" className="mb-16">
        <h3 className="mb-6 text-lg font-bold text-ink-light dark:text-ink-dark">{t('إدارة حسابات السوشيال ميديا', 'Social Media Management')}</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {IMGS.map((src, i) => (
            <div
              key={i}
              tabIndex={0}
              className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-accent/25 bg-card-light dark:bg-card-dark shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-[#f47b20] hover:shadow-[0_10px_25px_rgba(244,123,32,0.35)] active:-translate-y-2 active:border-[#f47b20] active:shadow-[0_10px_25px_rgba(244,123,32,0.45)] focus:-translate-y-2 focus:border-[#f47b20] focus:shadow-[0_10px_25px_rgba(244,123,32,0.45)] focus:outline-none"
            >
              <div className="aspect-[9/16] overflow-hidden">
                <img
                  src={src}
                  alt={'حساب سوشيال ميديا مُدار لمتجر إلكتروني ' + (i + 1)}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 group-active:scale-105 group-focus:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div id="videos" className="mb-16">
        <h3 className="mb-5 text-lg font-bold text-ink-light dark:text-ink-dark">{t('فيديوهاتي', 'My Videos')}</h3>

        <div className="mb-6 flex flex-wrap gap-2.5">
          <button
            onClick={() => { setModalVideo(null); setTab('ai-client'); setStopV(false); }}
            className={'rounded-xl px-4 py-2.5 text-xs font-bold transition ' + (tab === 'ai-client' ? 'bg-accent text-white shadow-lg' : 'border border-accent/30 bg-accent/5 text-accent')}
          >
            {t('فيديوهات من الفكرة للإنتاج بـ AI على الانستقرام', 'AI Videos: Concept to Production on Instagram')}
          </button>

          <button
            onClick={() => { setModalVideo(null); setTab('ai-studio'); setStopV(false); }}
            className={'rounded-xl px-4 py-2.5 text-xs font-bold transition ' + (tab === 'ai-studio' ? 'bg-accent text-white shadow-lg' : 'border border-accent/30 bg-accent/5 text-accent')}
          >
            {t('فيديوهات من الفكرة للإنتاج بـ AI', 'AI Videos: Concept to Production')}
          </button>

          <button
            onClick={() => { setModalVideo(null); setTab('script'); setStopV(false); }}
            className={'rounded-xl px-4 py-2.5 text-xs font-bold transition ' + (tab === 'script' ? 'bg-accent text-white shadow-lg' : 'border border-accent/30 bg-accent/5 text-accent')}
          >
            {t('فيديوهات إعلانية (كتابة السكربت)', 'Ad Videos (Script Writing)')}
          </button>
        </div>

        <div
          ref={videoTrackRef}
          dir="ltr"
          onTouchStart={() => setStopV(true)}
          onMouseDown={() => setStopV(true)}
          className="no-scrollbar overflow-x-auto py-2 scroll-smooth"
        >
          {tab === 'ai-client' && (
            <div
              onMouseEnter={() => { hoveringInstaRef.current = true; }}
              onMouseLeave={() => { hoveringInstaRef.current = false; }}
              className={'run-v gap-4 ' + (stopV ? 'stop-all' : '')}
            >
              {[...REELS, ...REELS].map((item, idx) => (
                <div key={item.code + '-' + idx} className="flex w-[275px] shrink-0 flex-col overflow-hidden rounded-2xl border border-accent/30 bg-white shadow-xl">
                  <div className="h-[515px] w-full overflow-hidden">
                    <LazyEmbed src={instaUrl(item.code)} title={'Reel ' + (idx + 1)} />
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#121215] px-3.5 py-2 text-xs font-bold text-white">
                    <Eye className="h-4 w-4 text-white/90" />
                    <span>{item.views}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'ai-studio' && (
            <div className={'run-v-drive gap-4 ' + (stopV || modalVideo ? 'stop-all' : '')}>
              {[...YT_AI_VIDEOS, ...YT_AI_VIDEOS].map((ytId, idx) => {
                const realIdx = idx % YT_AI_VIDEOS.length;
                const label = 'AI & UGC #' + (realIdx + 1);
                return (
                  <div key={'yt-' + ytId + '-' + idx} className="flex w-[275px] shrink-0 flex-col overflow-hidden rounded-2xl border border-accent/30 bg-[#121215] shadow-xl">
                    <button
                      type="button"
                      onClick={() => openModal(ytId, label)}
                      style={{ background: 'linear-gradient(145deg, #1a120b 0%, #2d180a 50%, #121215 100%)' }}
                      className="group relative h-[515px] w-full cursor-pointer overflow-hidden focus:outline-none"
                    >
                      <img
                        src={ytThumbUrl(ytId)}
                        alt={label}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        onError={(e) => {
                          const img = e.currentTarget as HTMLImageElement;
                          if (!img.src.includes('hqdefault')) img.src = ytFallbackThumb(ytId);
                        }}
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <span
                        style={{ backgroundColor: '#f47b20', boxShadow: '0 8px 25px rgba(244, 123, 32, 0.55)' }}
                        className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white transition duration-300 group-hover:scale-110"
                      >
                        <Play className="ml-1 h-7 w-7 fill-white text-white" />
                      </span>
                      <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#f47b20]/40 bg-black/65 px-3.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                        {t('اضغط للمشاهدة', 'Click to Watch')}
                      </span>
                    </button>
                    <div className="flex items-center justify-between bg-[#121215] px-3.5 py-2 text-xs font-bold text-white border-t border-white/10">
                      <span className="text-accent">{label}</span>
                      <span className="text-white/60">HD</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {tab === 'script' && (
            <div className={'run-v-drive gap-4 ' + (stopV || modalVideo ? 'stop-all' : '')}>
              {[...YT_SCRIPT_VIDEOS, ...YT_SCRIPT_VIDEOS].map((ytId, idx) => {
                const realIdx = idx % YT_SCRIPT_VIDEOS.length;
                const label = 'Script & Ad #' + (realIdx + 1);
                return (
                  <div key={'sc-' + ytId + '-' + idx} className="flex w-[275px] shrink-0 flex-col overflow-hidden rounded-2xl border border-accent/30 bg-[#121215] shadow-xl">
                    <button
                      type="button"
                      onClick={() => openModal(ytId, label)}
                      style={{ background: 'linear-gradient(145deg, #1a120b 0%, #2d180a 50%, #121215 100%)' }}
                      className="group relative h-[515px] w-full cursor-pointer overflow-hidden focus:outline-none"
                    >
                      <img
                        src={ytThumbUrl(ytId)}
                        alt={label}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        onError={(e) => {
                          const img = e.currentTarget as HTMLImageElement;
                          if (!img.src.includes('hqdefault')) img.src = ytFallbackThumb(ytId);
                        }}
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <span
                        style={{ backgroundColor: '#f47b20', boxShadow: '0 8px 25px rgba(244, 123, 32, 0.55)' }}
                        className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white transition duration-300 group-hover:scale-110"
                      >
                        <Play className="ml-1 h-7 w-7 fill-white text-white" />
                      </span>
                      <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#f47b20]/40 bg-black/65 px-3.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                        {t('اضغط للمشاهدة', 'Click to Watch')}
                      </span>
                    </button>
                    <div className="flex items-center justify-between bg-[#121215] px-3.5 py-2 text-xs font-bold text-white border-t border-white/10">
                      <span className="text-accent">{label}</span>
                      <span className="text-white/60">HD</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div dir="ltr" className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={() => stepV('left')} className="grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent hover:bg-accent hover:text-white"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => stepV('right')} className="grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent hover:bg-accent hover:text-white"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>

      <div id="posts">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-ink-light dark:text-ink-dark">
            {t('محتوى منشورات السوشيال ميديا', 'Social Media Posts Content')}
          </h3>
          <span className="text-xs font-bold text-accent bg-accent/10 px-3 py-1 rounded-full">
            {POST_IMAGES.length} {t('تصميم', 'Designs')}
          </span>
        </div>

        <div
          ref={postTrackRef}
          dir="ltr"
          onTouchStart={() => setStopP(true)}
          onMouseDown={() => setStopP(true)}
          className="no-scrollbar overflow-x-auto py-2 scroll-smooth"
        >
          <div className={'run-p gap-4 ' + (stopP || lightboxImg ? 'stop-all' : '')}>
            {[...POST_IMAGES, ...POST_IMAGES].map((post, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setLightboxImg(post.full)}
                className="h-[350px] shrink-0 overflow-hidden rounded-2xl border border-accent/20 bg-card-light dark:bg-card-dark hover:border-accent/60"
              >
                <img
                  src={post.thumb}
                  alt={'تصميم منشور سوشيال ميديا لمتجر إلكتروني ' + ((i % POST_IMAGES.length) + 1)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-auto object-contain transition duration-500 hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>

        <div dir="ltr" className="mt-4 flex justify-center gap-3">
          <button type="button" onClick={() => stepP('left')} className="grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent hover:bg-accent hover:text-white"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => stepP('right')} className="grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-accent/10 text-accent hover:bg-accent hover:text-white"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>

      {modalVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md" onClick={() => setModalVideo(null)}>
          <div className="relative flex w-full max-w-[400px] flex-col overflow-hidden rounded-3xl border border-[#f47b20]/60 bg-[#121215] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-white/10 bg-[#18181c] px-4 py-2.5">
              <span className="text-xs font-bold text-[#f47b20]">{modalVideo.title}</span>
              <button
                type="button"
                onClick={() => setModalVideo(null)}
                className="grid h-8 w-8 place-items-center rounded-full bg-[#f47b20] text-white transition hover:scale-110"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative h-[82vh] max-h-[720px] w-full overflow-hidden bg-black">
              <img
                src={ytThumbUrl(modalVideo.id)}
                alt={modalVideo.title}
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  if (!img.src.includes('hqdefault')) img.src = ytFallbackThumb(modalVideo.id);
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              {!frameReady && (
                <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/30">
                  <span className="h-11 w-11 animate-spin rounded-full border-4 border-[#f47b20] border-t-transparent" />
                </div>
              )}
              <iframe
                src={ytEmbedUrl(modalVideo.id)}
                title={modalVideo.title}
                onLoad={() => setTimeout(() => setFrameReady(true), 350)}
                className={'pointer-events-none relative z-10 h-[126%] w-full -translate-y-[13%] border-0 transition-opacity duration-300 ' + (frameReady ? 'opacity-100' : 'opacity-0')}
                allow="autoplay; fullscreen; encrypted-media"
                allowFullScreen
              />
              <div className="pointer-events-none absolute top-0 inset-x-0 z-20 h-14 bg-gradient-to-b from-black via-black/95 to-transparent" />
              <div className="pointer-events-none absolute bottom-0 inset-x-0 z-20 h-28 bg-gradient-to-t from-black via-black/95 to-transparent" />
              <div className="pointer-events-none absolute right-0 bottom-0 z-20 h-72 w-16 bg-gradient-to-l from-black/95 via-black/60 to-transparent" />
            </div>
          </div>
        </div>
      )}

      {lightboxImg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setLightboxImg(null)}>
          <button type="button" onClick={() => setLightboxImg(null)} className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-accent transition"><X className="h-6 w-6" /></button>
          <img src={lightboxImg} alt="Preview" className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
