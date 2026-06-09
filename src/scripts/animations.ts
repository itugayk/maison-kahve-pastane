import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Lenis ile yumuşak kaydırma — GSAP ScrollTrigger'a bağlanır */
function setupLenis() {
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Çapa linklerini Lenis ile yumuşat
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    a.addEventListener('click', (e) => {
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -90 });
    });
  });

  return lenis;
}

/** Çapa linkleri (Lenis yokken yedek) */
function setupSmoothAnchors() {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    a.addEventListener('click', (e) => {
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: 'auto' });
    });
  });
}

/** Scroll ile içeri kayan reveal animasyonları */
function setupReveal() {
  gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
    const delay = parseFloat(el.dataset.revealDelay ?? '0');
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });
  });
}

/** Toplu (stagger) reveal — kart ızgaraları için */
function setupRevealGroups() {
  gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
    if (!items.length) return;
    gsap.from(items, {
      opacity: 0,
      y: 40,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: group,
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
    });
  });
}

/** clip-path ile sıcak görsel açılışı + hafif zoom */
function setupImageReveal() {
  gsap.utils.toArray<HTMLElement>('.img-reveal').forEach((el) => {
    gsap.to(el, {
      clipPath: 'inset(0 0 0% 0)',
      duration: 1.3,
      ease: 'power4.inOut',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
    const img = el.querySelector<HTMLElement>('img, picture');
    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.18 },
        {
          scale: 1,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        },
      );
    }
  });
}

/** Parallax — data-parallax öğeleri scroll'la hafifçe kayar */
function setupParallax() {
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = parseFloat(el.dataset.parallax ?? '60');
    gsap.fromTo(
      el,
      { yPercent: -amount / 10 },
      {
        yPercent: amount / 10,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    );
  });
}

/** Sayfa yüklenince hero giriş animasyonu */
function setupHeroIntro() {
  const items = gsap.utils.toArray<HTMLElement>('[data-hero]');
  if (!items.length) return;
  gsap.from(items, {
    opacity: 0,
    y: 38,
    duration: 1.1,
    ease: 'power3.out',
    stagger: 0.14,
  });
}

/** Görünür olunca artan sayaçlar */
function setupCounters() {
  gsap.utils.toArray<HTMLElement>('[data-counter]').forEach((el) => {
    const target = parseFloat(el.dataset.counter ?? '0');
    const decimals = parseInt(el.dataset.decimals ?? '0', 10);
    const suffix = el.dataset.suffix ?? '';
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 2.2,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent =
              obj.val.toLocaleString('tr-TR', {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
              }) + suffix;
          },
        });
      },
    });
  });
}

/** Menü kategori sekmeleri — yumuşak geçişle filtreleme */
function setupMenuTabs() {
  const root = document.querySelector<HTMLElement>('[data-menu-tabs]');
  if (!root) return;
  const tabs = root.querySelectorAll<HTMLButtonElement>('[data-tab]');
  const panels = root.querySelectorAll<HTMLElement>('[data-panel]');

  const activate = (key: string) => {
    tabs.forEach((t) =>
      t.classList.toggle('is-active', t.dataset.tab === key),
    );
    panels.forEach((p) => {
      const match = p.dataset.panel === key;
      if (match) {
        p.hidden = false;
        const cards = p.querySelectorAll<HTMLElement>('[data-menu-card]');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            stagger: 0.06,
            overwrite: true,
          },
        );
      } else {
        p.hidden = true;
      }
    });
    ScrollTrigger.refresh();
  };

  tabs.forEach((t) => {
    t.addEventListener('click', () => activate(t.dataset.tab ?? ''));
  });
}

/** Yatay kaydırmalı galeri — scroll/sürükle ile gezinme + ileri/geri */
function setupHorizontalGallery() {
  const track = document.querySelector<HTMLElement>('[data-hscroll]');
  if (!track) return;

  // İleri/geri düğmeleri
  document.querySelectorAll<HTMLButtonElement>('[data-hscroll-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dir = btn.dataset.hscrollBtn === 'prev' ? -1 : 1;
      track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: 'smooth' });
    });
  });

  // Fare ile sürükleyerek kaydırma
  let down = false;
  let startX = 0;
  let startScroll = 0;
  track.addEventListener('pointerdown', (e) => {
    down = true;
    startX = e.clientX;
    startScroll = track.scrollLeft;
    track.classList.add('is-grabbing');
  });
  window.addEventListener('pointerup', () => {
    down = false;
    track.classList.remove('is-grabbing');
  });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    track.scrollLeft = startScroll - (e.clientX - startX);
  });
}

export function initAnimations() {
  if (typeof window === 'undefined') return;

  // Sekme ve yatay galeri etkileşimleri animasyondan bağımsız çalışır
  setupMenuTabs();
  setupHorizontalGallery();

  if (prefersReduced) {
    setupSmoothAnchors();
    document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
      const t = parseFloat(el.dataset.counter ?? '0');
      const d = parseInt(el.dataset.decimals ?? '0', 10);
      const suffix = el.dataset.suffix ?? '';
      el.textContent =
        t.toLocaleString('tr-TR', {
          minimumFractionDigits: d,
          maximumFractionDigits: d,
        }) + suffix;
    });
    return;
  }

  document.documentElement.classList.add('reveal-ready');

  const run = () => {
    setupLenis();
    setupHeroIntro();
    setupReveal();
    setupRevealGroups();
    setupImageReveal();
    setupParallax();
    setupCounters();
    ScrollTrigger.refresh();
  };

  if (document.readyState === 'complete') run();
  else window.addEventListener('load', run);
}
