/* Sticky Idea — cinematic portfolio
   Scroll choreography (GSAP + ScrollTrigger + Lenis). The body of initMotion() is
   the design's animation code, unchanged apart from the hooks into the menu and
   the smooth-scroll setting. */
(() => {
  'use strict';

  // Lenis smooth scrolling (the design's "smoothScroll" setting). Always off under
  // prefers-reduced-motion.
  const SMOOTH_SCROLL = true;

  // ---- mobile menu -------------------------------------------------------
  const menu = {
    open: false,
    btn: document.querySelector('[data-a="menu-btn"]'),
    nav: document.getElementById('mobile-menu'),
    set(open) {
      this.open = open;
      this.nav.hidden = !open;
      this.btn.setAttribute('aria-expanded', String(open));
    }
  };
  menu.btn.addEventListener('click', () => menu.set(!menu.open));
  window.addEventListener('resize', () => { if (menu.open && window.innerWidth >= 900) menu.set(false); });

  // ---- contact form ------------------------------------------------------
  const form = document.querySelector('[data-a="contact-form"]');
  const sent = document.querySelector('[data-a="form-sent"]');
  form.addEventListener('submit', e => {
    e.preventDefault();
    // TODO: send the form somewhere (email service, CRM, serverless function).
    form.hidden = true;
    sent.hidden = false;
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  });

  // ---- motion ------------------------------------------------------------
  function initMotion() {
    const gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);
    // Phones: don't recalculate every pin when the browser toolbar shows/hides.
    ST.config({ ignoreMobileResize: true });
    const root = document.getElementById('root');
    const $ = s => Array.from(root.querySelectorAll(s));
    const $1 = s => root.querySelector(s);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Full cinematic scenes on every screen tall enough to pin them (phones in portrait
    // included); simple scroll-in reveals only on very short screens (phones in landscape).
    const CINE = '(min-height: 500px)', FLAT = '(max-height: 499px)';
    const isPhone = () => window.innerWidth < 900;
    const smooth = SMOOTH_SCROLL && !reduce;

    let lenis = null, tick = null;
    if (smooth) {
      lenis = new window.Lenis({ duration: 1.2, smoothWheel: true, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on('scroll', ST.update);
      tick = t => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    const listeners = [];
    const on = (el, ev, fn) => { el.addEventListener(ev, fn); listeners.push([el, ev, fn]); };

    const ctx = gsap.context(() => {
      // progress + header
      gsap.to($1('[data-a="progress"]'), { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
      const header = $1('[data-a="header"]'); let hidden = false;
      ST.create({ start: 0, end: 'max', onUpdate: s => {
        const h = s.direction === 1 && s.scroll() > 240 && !menu.open;
        if (h !== hidden) { hidden = h; gsap.to(header, { yPercent: h ? -140 : 0, duration: 0.5, ease: 'power3.out' }); }
      } });

      // hero intro
      const notes = $('[data-a="note"]');
      const intro = gsap.timeline({ delay: 0.15 });
      intro.from(notes, { y: () => -window.innerHeight * 0.9, rotation: i => [-28, 22, -18, 26][i], opacity: 0, duration: 1.3, ease: 'expo.out', stagger: 0.13 })
        .from('[data-a="hero-fade"]', { y: 34, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.09 }, 0.35)
        .from('[data-a="scroll-ind"]', { opacity: 0, y: 20, duration: 0.8 }, 1.1);
      if ($1('[data-a="glow"]')) intro.from('[data-a="glow"]', { opacity: 0, scale: 0.5, duration: 2.2, ease: 'power2.out' }, 0);
      setTimeout(() => { if (gsap.ticker.frame < 5) intro.progress(1); }, 1200);
      gsap.fromTo('[data-a="scroll-line"]', { yPercent: -100 }, { yPercent: 100, duration: 1.6, ease: 'power2.inOut', repeat: -1 });

      // hero scroll — notes scatter in 3D, a note zooms to fill the screen
      const htl = gsap.timeline({ scrollTrigger: { trigger: '[data-a="hero"]', start: 'top top', end: '+=170%', pin: true, scrub: 1 } });
      htl.to('[data-a="note-o"]', {
        x: i => [-0.32, -0.08, 0.22, 0.34][i] * window.innerWidth,
        y: i => [-0.38, -0.5, -0.32, 0.42][i] * window.innerHeight,
        z: i => [320, 520, 240, 640][i], rotationX: i => [35, -28, 42, -22][i], rotation: i => [-30, 20, -16, 26][i],
        opacity: 0, ease: 'power2.in', duration: 1
      }, 0)
        .to('[data-a="hero-copy"]', { y: -90, opacity: 0, duration: 0.55, ease: 'power2.in' }, 0)
        .to('[data-a="scroll-ind"]', { opacity: 0, duration: 0.2 }, 0)
        .fromTo('[data-a="zoom"]', { scale: 0.15, opacity: 0, rotation: -16 }, { scale: 1, opacity: 1, rotation: -4, duration: 0.45, ease: 'power2.out' }, 0.55)
        .to('[data-a="zoom"]', { scale: 15, rotation: 0, duration: 0.8, ease: 'power3.in' }, 1.0);
      if ($1('[data-a="glow"]')) htl.to('[data-a="glow"]', { scale: 1.8, opacity: 0.3, duration: 1 }, 0);

      // manifesto — three-act pinned sequence
      const mCount = $1('[data-a="m-count"]');
      const mtl = gsap.timeline({ scrollTrigger: { trigger: '[data-a="manifesto"]', start: 'top top', end: '+=300%', pin: true, scrub: 1,
        onUpdate: s => { if (mCount) mCount.textContent = s.progress < 0.36 ? '01' : s.progress < 0.7 ? '02' : '03'; } } });
      mtl.from('[data-a="m-top"]', { y: 20, opacity: 0, duration: 0.3 }, 0)
        .fromTo('[data-a="m-rule"]', { scaleX: 0 }, { scaleX: 1, duration: 6, ease: 'none' }, 0)
        .fromTo('[data-a="m-ghost"]', { xPercent: 0 }, { xPercent: -60, duration: 6, ease: 'none' }, 0)
        .to('[data-a="m-sq"]', { y: i => [-260, 200, 140][i], x: i => [0, 60, -80][i], rotation: i => [60, -50, 90][i], duration: 6, ease: 'none' }, 0)
        // act 1
        .from('[data-a="m-line"]', { yPercent: 115, rotation: 3, stagger: 0.25, duration: 0.6, ease: 'power3.out' }, 0.1)
        .fromTo('[data-a="m-stick"]', { scale: 2.2, rotation: -14, opacity: 0, y: -80 }, { scale: 1, rotation: -2, opacity: 1, y: 0, duration: 0.6, ease: 'power3.in' }, 0.8)
        .from('[data-a="m-hand"]', { x: -40, opacity: 0, duration: 0.4 }, 1.3)
        .to('[data-a="m-act1"]', { z: 500, opacity: 0, duration: 0.7, ease: 'power2.in' }, 2.0)
        // act 2
        .set('[data-a="m-act2"]', { visibility: 'visible' }, 2.3)
        .from('[data-a="m-h3"]', { y: 50, opacity: 0, duration: 0.5, ease: 'power3.out' }, 2.35)
        .fromTo('[data-a="m-card"]', { y: () => window.innerHeight * 0.8, rotation: i => [-18, 14, -10][i], rotationX: 40, opacity: 0 },
          { y: 0, rotation: (i, el) => +el.dataset.r, rotationX: 0, opacity: 1, stagger: 0.25, duration: 0.8, ease: 'power3.out' }, 2.45)
        .to('[data-a="m-card"]', { y: i => [-40, -70, -40][i], duration: 0.6, ease: 'none' }, 3.6)
        .to('[data-a="m-act2"]', { yPercent: -30, opacity: 0, duration: 0.6, ease: 'power2.in' }, 4.0)
        // act 3
        .set('[data-a="m-act3"]', { visibility: 'visible' }, 4.3)
        .fromTo('[data-a="m-big"]', { scale: 0.6, opacity: 0, transformOrigin: '0% 50%' }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' }, 4.35)
        .fromTo('[data-a="m-body"]', { y: 180, rotation: 10, opacity: 0 }, { y: 0, rotation: 1.5, opacity: 1, duration: 0.7, ease: 'power3.out' }, 4.6)
        .to({}, { duration: 0.6 });

      // background morphs between sections
      $('[data-bgfrom]').forEach(s => gsap.fromTo(s, { backgroundColor: s.dataset.bgfrom }, { backgroundColor: s.dataset.bgto, ease: 'none',
        scrollTrigger: { trigger: s, start: 'top bottom', end: 'top 45%', scrub: true } }));

      // scroll-scrubbed headline rises + reveals (motion follows the scroll in both directions)
      $('[data-a="rise"]').forEach((el, i) => {
        gsap.fromTo(el, { yPercent: 120, rotation: 4, skewY: 4 }, { yPercent: 0, rotation: 0, skewY: 0, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top 96%', end: 'top 62%', scrub: 1 } });
        gsap.to(el.parentElement, { y: -70, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top 45%', end: 'top -25%', scrub: true } });
      });
      $('[data-reveal]').forEach(el => gsap.fromTo(el, { y: 90, opacity: 0, rotationX: -28, transformPerspective: 900, transformOrigin: '50% 0%' },
        { y: 0, opacity: 1, rotationX: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 70%', scrub: 1 } }));

      const band = $1('[data-a="sv-band"]');
      if (band) gsap.fromTo(band, { clipPath: 'inset(0% 42% 0% 42% round 16px)', scale: 0.85 }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', scale: 1, ease: 'none',
        scrollTrigger: { trigger: band, start: 'top 98%', end: 'top 55%', scrub: 1 } });

      // work header — rule draws, line rises, "helped stick." slams on as a note, ghost year drifts
      const wkH = $1('[data-a="wk-head"]');
      if (wkH) {
        gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: wkH, start: 'top 85%', end: 'top 15%', scrub: 1 } })
          .fromTo('[data-a="wk-rule"]', { scaleX: 0 }, { scaleX: 1, duration: 0.3 }, 0)
          .fromTo('[data-a="wk-eye"]', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.3 }, 0.05)
          .fromTo('[data-a="wk-l"]', { yPercent: 115, rotation: 3 }, { yPercent: 0, rotation: 0, duration: 0.45, ease: 'power3.out' }, 0.15)
          .fromTo('[data-a="wk-stick"]', { scale: 2.2, rotation: -14, opacity: 0, y: -60 }, { scale: 1, rotation: -1.5, opacity: 1, y: 0, duration: 0.45, ease: 'power3.in' }, 0.4)
          .fromTo('[data-a="wk-p"]', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.75)
          .fromTo('[data-a="wk-hand"]', { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35 }, 0.85);
        gsap.fromTo('[data-a="wk-ghost"]', { xPercent: 15 }, { xPercent: -15, ease: 'none', scrollTrigger: { trigger: wkH, start: 'top bottom', end: 'bottom top', scrub: true } });
      }

      // contact CTA spins up from nothing
      const cw = $1('[data-a="cta-wrap"]');
      if (cw) gsap.fromTo(cw, { scale: 0, rotation: -120 }, { scale: 1, rotation: 0, ease: 'none', scrollTrigger: { trigger: cw, start: 'top 100%', end: 'top 55%', scrub: 1 } });

      // parallax
      $('[data-speed]').forEach(el => gsap.to(el, { y: () => -parseFloat(el.dataset.speed) * window.innerHeight * 0.35, ease: 'none',
        scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } }));

      // image reveal
      $('[data-a="img-reveal"]').forEach(w => {
        const img = w.querySelector('img');
        gsap.fromTo(w, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: w, start: 'top 92%', end: 'top 35%', scrub: true } });
        gsap.fromTo(img, { scale: 1.4, yPercent: -8 }, { scale: 1, yPercent: 8, ease: 'none', scrollTrigger: { trigger: w, start: 'top bottom', end: 'bottom top', scrub: true } });
      });

      // about — three chapters, pinned; chapters turn like pages in 3D
      const abStage = $1('[data-a="ab-stage"]');
      const abActs = $('[data-a="ab-act"]');
      const abPhotos = $('[data-a="ab-photo"]');
      const abNums = $('[data-num]');
      const abSegs = $('[data-a="ab-seg"]');
      const countTo = (tl, at, dur) => abNums.forEach(el => { const o = { v: 0 }, n = +el.dataset.num;
        tl.fromTo(o, { v: 0 }, { v: n, duration: dur, ease: 'power1.out', onUpdate: () => { el.textContent = String(Math.round(o.v)).padStart(2, '0'); } }, at); });
      const abMM = gsap.matchMedia();
      abMM.add(CINE, () => {
        gsap.set(abStage, { height: '100vh' });
        gsap.set('[data-a="ab-bar"]', { position: 'absolute', left: 0, right: 0, top: 0 });
        gsap.set('[data-a="ab-acts"]', { position: 'absolute', inset: 0 });
        gsap.set(abActs, { position: 'absolute', inset: 0, padding: 'clamp(92px,17vh,120px) 0 20px' });
        gsap.set('[data-a="ab-wipe"]', { display: 'block', x: 0, y: 0, rotation: -6, xPercent: 110 });
        gsap.fromTo(abStage, { clipPath: 'inset(7% 5% 0% 5% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
          scrollTrigger: { trigger: abStage.parentElement, start: 'top bottom', end: 'top top', scrub: true } });
        gsap.fromTo('[data-a="ab-acts"]', { scale: 0.86, y: 60 }, { scale: 1, y: 0, ease: 'none',
          scrollTrigger: { trigger: abStage.parentElement, start: 'top bottom', end: 'top top', scrub: true } });
        const abMove = e => { const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
          gsap.to('[data-a="ab-frame"]', { rotationY: nx * 16, rotationX: -ny * 12, transformPerspective: 1000, duration: 0.8, ease: 'power3.out' });
          gsap.to('[data-a="ab-ghost"]', { y: ny * -30, duration: 1.2, ease: 'power3.out' }); };
        abStage.addEventListener('mousemove', abMove);
        gsap.set('[data-a="ab-grid2"]', { gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,0.9fr)', gap: 'clamp(28px,4vw,70px)' });
        const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: abStage, start: 'top top', end: '+=460%', pin: true, scrub: 1, anticipatePin: 1 } });
        const turnOut = (el, at) => tl.to(el, { rotationY: -75, xPercent: -30, z: -300, opacity: 0, transformOrigin: '0% 50%', duration: 0.7, ease: 'power2.in' }, at);
        const turnIn = (el, at) => tl.fromTo(el, { rotationY: 70, xPercent: 35, z: -300, opacity: 0, transformOrigin: '100% 50%' }, { rotationY: 0, xPercent: 0, z: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, at);
        tl.set(abActs.slice(1), { opacity: 0 }, 0)
          .fromTo('[data-a="ab-let"]', { yPercent: 110 }, { yPercent: 0, stagger: 0.04, duration: 0.3, ease: 'power3.out' }, 0)
          .fromTo('[data-a="ab-segs"]', { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.4, ease: 'power3.out' }, 0.05)
          .fromTo('[data-a="ab-meta"]', { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, 0.15)
          .fromTo(abSegs[0], { scaleX: 0 }, { scaleX: 1, duration: 2.2 }, 0)
          .fromTo(abSegs[1], { scaleX: 0 }, { scaleX: 1, duration: 2.4 }, 2.3)
          .fromTo(abSegs[2], { scaleX: 0 }, { scaleX: 1, duration: 2.7 }, 4.9)
          .fromTo(['[data-a="ab-roll"]', '[data-a="ab-roll2"]'], { yPercent: 0 }, { yPercent: -100 / 3, duration: 0.5, ease: 'power3.inOut', stagger: 0.06 }, 2.2)
          .to(['[data-a="ab-roll"]', '[data-a="ab-roll2"]'], { yPercent: -200 / 3, duration: 0.5, ease: 'power3.inOut', stagger: 0.06 }, 4.8)
          .fromTo('[data-a="ab-ghost"]', { xPercent: 0 }, { xPercent: -55, duration: 7.6 }, 0)
          .to('[data-a="ab-sq"]', { y: (i) => [-220, 160][i], x: (i) => [-60, 90][i], rotation: (i) => [120, -90][i], duration: 7.6 }, 0)
          // chapter 1
          .fromTo('[data-a="ab-line"]', { yPercent: 120, rotationX: -85, transformPerspective: 800, transformOrigin: '50% 100%' }, { yPercent: 0, rotationX: 0, stagger: 0.22, duration: 0.8, ease: 'power3.out' }, 0)
          .fromTo('[data-a="ab-hlbg"]', { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, 0.7)
          .fromTo('[data-a="ab-w1"]', { opacity: 0.1, y: 10 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.3 }, 0.9)
          // turn to chapter 2
          .to(abActs[0], { scale: 1.22, y: -30, duration: 0.6, ease: 'power2.in' }, 1.9)
          .to('[data-a="ab-lb"]', { height: '9vh', duration: 0.4, ease: 'power3.out' }, 1.8)
          .to('[data-a="ab-lb"]', { height: '0vh', duration: 0.4, ease: 'power3.inOut' }, 3.0)
          .fromTo('[data-a="ab-wipe"]', { xPercent: 110, yPercent: 0, x: 0, y: 0, rotation: -6 }, { xPercent: 0, duration: 0.5, ease: 'power3.in' }, 2.0)
          .fromTo('[data-a="ab-wnum"]', { scale: 0.6, rotation: -10 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'power3.out' }, 2.2)
          .to(abActs[0], { opacity: 0, scale: 0.9, duration: 0.01 }, 2.5)
          .fromTo(abActs[1], { opacity: 0, scale: 1.18 }, { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' }, 2.5)
          .to('[data-a="ab-wipe"]', { xPercent: -110, duration: 0.55, ease: 'power3.inOut' }, 2.65);
        tl.fromTo('[data-a="ab-hand"]', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, 2.8)
          .fromTo('[data-a="ab-w2"]', { opacity: 0.1 }, { opacity: 1, stagger: 0.035, duration: 0.25 }, 2.9)
          .fromTo(abPhotos, { x: (i) => [380, -420, 460][i], y: (i) => [-460, 420, 380][i], rotation: (i) => [-40, 34, -26][i], scale: 1.3, opacity: 0 },
            { x: 0, y: 0, rotation: (i, el) => +el.dataset.r, scale: 1, opacity: 1, stagger: 0.35, duration: 0.7, ease: 'power3.out' }, 2.8)
          .fromTo('[data-a="ab-tag"]', { scale: 0, rotation: -40 }, { scale: 1, rotation: 4, duration: 0.4, ease: 'back.out(2.2)' }, 3.9)
          .to(abPhotos, { x: (i) => [-30, 36, 0][i], rotation: (i, el) => +el.dataset.r * 1.5, duration: 0.6 }, 4.1)
          .to('[data-a="ab-lb"]', { height: '9vh', duration: 0.4, ease: 'power3.out' }, 4.4)
          .to(abActs[1], { scale: 4.5, opacity: 0, duration: 0.8, ease: 'power3.in',
            transformOrigin: () => { const a = abActs[1].getBoundingClientRect(), r = $1('[data-a="ab-frame"]').getBoundingClientRect();
              return ((r.left + r.width / 2 - a.left) / a.width * 100) + '% ' + ((r.top + r.height / 2 - a.top) / a.height * 100) + '%'; } }, 4.55)
          .fromTo(abActs[2], { scale: 0.55, opacity: 0, rotationX: 25 }, { scale: 1, opacity: 1, rotationX: 0, duration: 0.8, ease: 'power3.out' }, 5.05)
          .to('[data-a="ab-lb"]', { height: '0vh', duration: 0.4, ease: 'power3.inOut' }, 5.3);
        tl.fromTo('[data-a="ab-line3"]', { yPercent: 120 }, { yPercent: 0, duration: 0.5, ease: 'power3.out' }, 5.2)
          .fromTo('[data-a="ab-hand3"]', { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, 5.4)
          .fromTo('[data-a="ab-stat"]', { y: (i) => [220, 300, 260, 340][i], rotationX: -95, rotation: (i) => (i % 2 ? 14 : -14), opacity: 0, transformPerspective: 900, transformOrigin: '50% 0%' },
            { y: 0, rotationX: 0, rotation: (i, el) => +el.dataset.r, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power3.out' }, 5.3);
        countTo(tl, 5.5, 1.1);
        tl.fromTo('[data-a="ab-pill"]', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, duration: 0.4, ease: 'power2.out' }, 6.4)
          .to(abActs[2], { scale: 0.92, opacity: 0.6, duration: 0.6, ease: 'power2.in' }, 7.2)
          .to('[data-a="ab-lb"]', { height: '50.5%', duration: 0.6, ease: 'power3.in' }, 7.25)
          .to({}, { duration: 0.15 }, 7.85);
        return () => abStage.removeEventListener('mousemove', abMove);
      });
      abMM.add(FLAT, () => {
        gsap.set(abSegs, { scaleX: 0 });
        gsap.fromTo('[data-a="ab-let"]', { yPercent: 110 }, { yPercent: 0, stagger: 0.04, ease: 'none', scrollTrigger: { trigger: abStage, start: 'top 90%', end: 'top 60%', scrub: 1 } });
        abActs.forEach((act, i) => {
          gsap.fromTo(abSegs[i], { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: act, start: 'top 70%', end: 'bottom 70%', scrub: true } });
          ST.create({ trigger: act, start: 'top 60%', end: 'bottom 60%', onToggle: s => { if (s.isActive) gsap.to(['[data-a="ab-roll"]', '[data-a="ab-roll2"]'], { yPercent: -100 / 3 * i, duration: 0.6, ease: 'power3.inOut', stagger: 0.06 }); } });
        });
        const sc = (trigger, s, e) => ({ trigger, start: s || 'top 95%', end: e || 'top 55%', scrub: 1 });
        abActs.forEach((act, i) => gsap.fromTo(act, { rotationY: i % 2 ? -20 : 20, opacity: 0.2, transformOrigin: i % 2 ? '0% 50%' : '100% 50%' }, { rotationY: 0, opacity: 1, ease: 'none', scrollTrigger: sc(act, 'top 100%', 'top 50%') }));
        gsap.fromTo('[data-a="ab-line"]', { yPercent: 120 }, { yPercent: 0, stagger: 0.15, ease: 'none', scrollTrigger: sc(abActs[0]) });
        gsap.fromTo('[data-a="ab-hlbg"]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: sc(abActs[0], 'top 70%', 'top 40%') });
        gsap.fromTo('[data-a="ab-w1"]', { opacity: 0.1 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: sc($1('[data-a="ab-w1"]'), 'top 85%', 'top 40%') });
        gsap.fromTo('[data-a="ab-w2"]', { opacity: 0.1 }, { opacity: 1, stagger: 0.04, ease: 'none', scrollTrigger: sc($1('[data-a="ab-w2"]'), 'top 85%', 'top 25%') });
        gsap.fromTo(abPhotos, { y: (i) => [120, 200, 280][i], rotation: (i) => [-20, 18, -14][i], opacity: 0 }, { y: 0, rotation: (i, el) => +el.dataset.r, opacity: 1, stagger: 0.12, ease: 'none', scrollTrigger: sc($1('[data-a="ab-frame"]'), 'top 100%', 'top 40%') });
        gsap.fromTo('[data-a="ab-stat"]', { y: (i) => [160, 260, 200, 300][i], rotation: (i) => (i % 2 ? 16 : -16), opacity: 0 }, { y: 0, rotation: (i, el) => +el.dataset.r, opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: sc($1('[data-a="ab-stat"]'), 'top 105%', 'top 55%') });
        const ctl = gsap.timeline({ paused: true }); countTo(ctl, 0, 1.6);
        ST.create({ trigger: abNums[0], start: 'top 90%', once: true, onEnter: () => ctl.play() });
      });
      $('[data-a="ab-stat"]').forEach(el => {
        on(el, 'mouseenter', () => gsap.to(el, { y: -10, rotation: 0, scale: 1.04, duration: 0.4, ease: 'power3.out' }));
        on(el, 'mouseleave', () => gsap.to(el, { y: 0, rotation: +el.dataset.r, scale: 1, duration: 0.6, ease: 'power3.out' }));
      });

      // counters
      $('[data-count]').forEach(el => {
        const n = +el.dataset.count, o = { v: 0 };
        el.textContent = '00';
        ST.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: n, duration: 2, ease: 'power2.out',
          onUpdate: () => { el.textContent = String(Math.round(o.v)).padStart(2, '0'); } }) });
      });

      // services — decode headline, split it apart, crane down onto the board, pins orbit in
      const board = $1('[data-a="board"]'), svStage = $1('[data-a="sv-stage"]');
      const pinsData = $('[data-a="pin"]').map(p => ({ t: (p.querySelector('[data-lift] > div:nth-child(2)') || {}).textContent || '' }));
      const svPins = $('[data-a="pin"]');
      const scrEls = $('[data-a="sv-scr"]'), scrText = scrEls.map(el => el.textContent);
      const glyphs = 'STICKYIDEA#%&*/+=<>';
      const scramble = p => scrEls.forEach((el, k) => {
        const t = scrText[k], local = Math.min(1, Math.max(0, p * 2 - k * 0.6)), n = Math.floor(local * t.length);
        let out = t.slice(0, n);
        for (let i = n; i < t.length; i++) out += t[i] === ' ' ? ' ' : (i < n + 4 && local > 0 ? glyphs[(i * 7 + Math.floor(p * 60)) % glyphs.length] : '\u00A0');
        el.textContent = out;
      });
      const restoreText = () => scrEls.forEach((el, k) => { el.textContent = scrText[k]; });
      const svMM = gsap.matchMedia();
      svMM.add(CINE, () => {
        gsap.set(svStage, { height: '100vh', justifyContent: 'center' });
        gsap.set('[data-a="sv-intro"]', { position: 'absolute', left: 0, right: 0, top: '50%', yPercent: -50, margin: '0 auto', textAlign: 'center', alignItems: 'center', zIndex: 6 });
        gsap.set('[data-a="sv-boardwrap"]', { display: 'none' });
        gsap.set('[data-a="sv-deck"]', { display: 'block', autoAlpha: 0 });
        // four chapters with a HUD (like About), chapters change through a yellow venetian-blind shutter
        const chs = $('[data-a="sh-ch"]'), segs = $('[data-a="sh-seg"]'), strips = $('[data-a="sh-strip"]'), C = chs.length;
        const q = (el, s) => Array.from(el.querySelectorAll('[data-a="' + s + '"]'));
        const rolls = ['[data-a="sh-roll"]', '[data-a="sh-roll2"]'];
        const pr = { p: 0 };
        const CH = 2.4, T0 = 2.3;
        const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: svStage, start: 'top top', end: '+=' + (200 + C * 120) + '%', pin: true, scrub: 1, anticipatePin: 1 } });
        tl.fromTo('[data-a="sv-eye"]', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0)
          .fromTo('[data-a="sv-eyerule"]', { scaleX: 0 }, { scaleX: 1, duration: 0.5 }, 0.1)
          .fromTo(pr, { p: 0 }, { p: 1, duration: 1.2, onUpdate: () => scramble(pr.p) }, 0)
          .fromTo('[data-a="sv-lead"]', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.9)
          .to('[data-a="sv-l1"]', { x: () => -window.innerWidth, rotation: -6, opacity: 0, duration: 0.8, ease: 'power3.in' }, 1.6)
          .to('[data-a="sv-l2"]', { x: () => window.innerWidth, rotation: 6, opacity: 0, duration: 0.8, ease: 'power3.in' }, 1.65)
          .to(['[data-a="sv-lead"]', '[data-a="sv-eye"]'], { opacity: 0, y: -30, duration: 0.4 }, 1.6)
          .to('[data-a="sv-deck"]', { autoAlpha: 1, duration: 0.3 }, 2.0)
          .fromTo('[data-a="sh-let"]', { yPercent: 110 }, { yPercent: 0, stagger: 0.04, duration: 0.3, ease: 'power3.out' }, 2.05)
          .fromTo('[data-a="sh-segs"]', { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.4, ease: 'power3.out' }, 2.1)
          .fromTo('[data-a="sh-meta"]', { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, 2.2);
        chs.forEach((ch, c) => {
          const t = T0 + c * CH;
          if (c > 0) {
            tl.set(strips, { backgroundColor: c === 1 ? '#1A1712' : '#FFD400' }, t - 0.5)
              .fromTo(strips, { scaleY: 0, transformOrigin: '50% 0%' }, { scaleY: 1, stagger: 0.03, duration: 0.25, ease: 'power3.in', immediateRender: false }, t - 0.5)
              .set(chs[c - 1], { visibility: 'hidden' }, t + 0.02)
              .to(rolls, { yPercent: -100 / C * c, stagger: 0.05, duration: 0.4, ease: 'power3.inOut' }, t - 0.3);
          }
          tl.set(ch, { visibility: 'visible' }, c ? t + 0.02 : t);
          if (c > 0) tl.fromTo(strips, { scaleY: 1, transformOrigin: '50% 100%' }, { scaleY: 0, stagger: { each: 0.04, from: 'end' }, duration: 0.35, ease: 'power3.out', immediateRender: false }, t + 0.05);
          const notes = q(ch, 'sh-note');
          tl.fromTo(q(ch, 'sh-num'), { scale: 1.8, opacity: 0, transformOrigin: '0% 100%' }, { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' }, t + 0.1)
            .fromTo(q(ch, 'sh-title'), { yPercent: 115, rotation: 3 }, { yPercent: 0, rotation: 0, duration: 0.5, ease: 'power3.out' }, t + 0.25)
            .fromTo(q(ch, 'sh-hand'), { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, t + 0.45)
            .fromTo(q(ch, 'sh-count'), { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, t + 0.55)
            .fromTo(q(ch, 'sh-ghost'), { scale: 1.35, xPercent: 12, opacity: 0, transformOrigin: '100% 100%' }, { scale: 1, xPercent: -6, opacity: 1, duration: CH, ease: 'power1.out' }, t)
            .fromTo(notes, { y: 120, rotationX: -80, opacity: 0, transformOrigin: '50% 100%' },
              { y: 0, rotationX: 0, rotation: (i, el) => +el.dataset.r, opacity: 1, stagger: 0.09, duration: 0.55, ease: 'power3.out' }, t + 0.3)
            .fromTo(q(ch, 'sh-in'), { x: () => (isPhone() ? 8 : 40) }, { x: () => (isPhone() ? -8 : -40), duration: CH, ease: 'none' }, t)
            .fromTo(segs[c], { scaleX: 0 }, { scaleX: 1, duration: CH }, t);
        });
        const tE = T0 + C * CH;
        const last = chs[C - 1];
        tl.to(q(last, 'sh-note'), { y: () => window.innerHeight * 0.7, rotation: (i) => (i % 2 ? 22 : -22), opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power2.in' }, tE - 0.3)
          .to([q(last, 'sh-num'), q(last, 'sh-title'), q(last, 'sh-hand')].flat(), { yPercent: -60, opacity: 0, stagger: 0.05, duration: 0.5, ease: 'power2.in' }, tE - 0.2)
          .to('[data-a="sh-meta"]', { opacity: 0, duration: 0.3 }, tE)
          .to({}, { duration: 0.3 }, tE + 0.4);
        return restoreText;
      });
      svMM.add(FLAT, () => {
        const pr = { p: 0 };
        gsap.fromTo(pr, { p: 0 }, { p: 1, ease: 'none', onUpdate: () => scramble(pr.p), scrollTrigger: { trigger: '[data-a="sv-intro"]', start: 'top 90%', end: 'top 40%', scrub: 1 } });
        gsap.fromTo(['[data-a="sv-eye"]', '[data-a="sv-lead"]'], { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.2, ease: 'none', scrollTrigger: { trigger: '[data-a="sv-intro"]', start: 'top 90%', end: 'top 50%', scrub: 1 } });
        gsap.fromTo(board, { rotationX: 55, scale: 0.8, y: 140, opacity: 0.3 }, { rotationX: 0, scale: 1, y: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: board, start: 'top bottom', end: 'top 35%', scrub: 1 } });
        gsap.fromTo(svPins, { y: (i) => (i % 2 ? -1 : 1) * 180, rotation: (i) => (i % 2 ? -1 : 1) * 34, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, stagger: 0.05, ease: 'none',
          scrollTrigger: { trigger: board, start: 'top 90%', end: 'top 30%', scrub: 1 } });
        return restoreText;
      });

      // service groups — pinned accordion: each panel expands in turn as you scroll
      const gpStage = $1('[data-a="gp-stage"]'), gps = $('[data-a="gp"]');
      const gpMM = gsap.matchMedia();
      gpMM.add(CINE, () => {
        // converge: the four groups fly in as giant words, collapse into one sticky note, the note becomes the whole screen
        const cvEl = $1('[data-a="cv"]'), note = $1('[data-a="cv-note"]');
        const band = $1('[data-a="sv-band"]');
        gsap.set(gpStage, { position: 'relative', height: '100vh', justifyContent: 'center', marginTop: 0, paddingTop: 40 });
        gsap.set('[data-a="gp-row"]', { display: 'none' });
        if (band) gsap.set(band, { display: 'none' });
        gsap.set(cvEl, { display: 'block' });

        gsap.set(note, { xPercent: -50, yPercent: -50 });
        const cover = () => { const r = note.getBoundingClientRect(); return Math.max(window.innerWidth / (note.offsetWidth || 1), window.innerHeight / (note.offsetHeight || 1)) * 1.25; };
        const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: gpStage, start: 'top top', end: '+=340%', pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true } });
        tl.fromTo('[data-a="gp-h"]', { yPercent: 120, rotation: 3 }, { yPercent: 0, rotation: 0, stagger: 0.15, duration: 0.5, ease: 'power3.out' }, 0)
          .fromTo('[data-a="gp-p"]', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.2)
          .to(['[data-a="gp-h"]', '[data-a="gp-p"]'], { yPercent: -60, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power2.in' }, 1.0)
          .set(note, { visibility: 'visible' }, 1.4)
          // the note tumbles down through the air and lands, a pin presses it to the board
          .fromTo(note, { y: () => -window.innerHeight * 1.1, rotationX: 75, rotationY: -25, rotation: -32, scale: 1.2 },
            { y: 0, rotationX: 0, rotationY: 0, rotation: -3, scale: 1, duration: 0.9, ease: 'power3.out' }, 1.4)
          .fromTo('[data-a="cv-front"]', { boxShadow: '0 120px 120px rgba(0,0,0,0.15)' }, { boxShadow: '0 30px 60px rgba(0,0,0,0.45)', duration: 0.9, ease: 'power3.out' }, 1.4)
          .fromTo('[data-a="cv-mq"]', { xPercent: 0, opacity: 0 }, { xPercent: -35, opacity: 1, duration: 3.4 }, 1.3)
          .to('[data-a="cv-mq"]', { opacity: 0, duration: 0.3 }, 4.6)
          .fromTo('[data-a="cv-persp"]', { scale: 1.1 }, { scale: 1, duration: 2.2, ease: 'power1.out' }, 1.4)
          // the four group notes fly in from the corners and stick onto the big note
          .fromTo('[data-a="cv-mini"]', { x: (i) => [-1, 1, -1, 1][i] * window.innerWidth * 0.6, y: (i) => [-1, -1, 1, 1][i] * window.innerHeight * 0.6, rotation: (i) => [-60, 50, -40, 70][i], scale: 2.2, opacity: 0 },
            { x: 0, y: 0, rotation: (i, el) => +el.dataset.r, scale: 1, opacity: 1, stagger: 0.14, duration: 0.6, ease: 'power3.out' }, 2.5)
          .to('[data-a="cv-mini"]', { scale: 1.08, duration: 0.07, yoyo: true, repeat: 1, stagger: 0.14 }, 3.1)
          .fromTo('[data-a="cv-pin"]', { scale: 0, y: -40 }, { scale: 1, y: 0, duration: 0.3, ease: 'back.out(3)' }, 2.25)
          .to(note, { scale: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, 2.35)
          .fromTo('[data-a="cv-nk"]', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3 }, 2.4)
          .fromTo('[data-a="cv-nl"]', { yPercent: 115 }, { yPercent: 0, stagger: 0.15, duration: 0.45, ease: 'power3.out' }, 2.9)
          .to('[data-a="cv-nh"]', { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'power1.inOut' }, 3.2)
          // pin pops off, the note flips over in 3D
          .to('[data-a="cv-pin"]', { y: -60, rotation: 40, opacity: 0, duration: 0.3, ease: 'power2.in' }, 3.6)
          .to(note, { rotationY: 180, rotation: 0, scale: 1.15, duration: 0.9, ease: 'power2.inOut' }, 3.7)
          .fromTo('[data-a="cv-bk"]', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out' }, 4.2)
          // dive through the back of the note — it becomes the whole screen
          .to('[data-a="cv-bk"]', { scale: 2.4, opacity: 0, duration: 0.5, ease: 'power2.in' }, 4.85)
          .to(note, { scale: cover, duration: 0.8, ease: 'power3.inOut' }, 4.9)
          .set('[data-a="cv-final"]', { visibility: 'visible' }, 5.6)
          .fromTo('[data-a="cv-fghost"]', { xPercent: 20, opacity: 0 }, { xPercent: -8, opacity: 1, duration: 1.4 }, 5.55)
          .fromTo('[data-a="cv-fk"]', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3 }, 5.6)
          .fromTo('[data-a="cv-fl"]', { yPercent: 115, rotation: 3 }, { yPercent: 0, rotation: 0, duration: 0.5, ease: 'power3.out' }, 5.65)
          .fromTo('[data-a="cv-fstick"]', { scale: 2, rotation: -12, opacity: 0, y: -60 }, { scale: 1, rotation: -1.5, opacity: 1, y: 0, duration: 0.5, ease: 'power3.in' }, 5.9)
          .fromTo('[data-a="cv-b"]', { y: 160, rotationX: -80, rotation: (i) => (i % 2 ? 14 : -14), opacity: 0, transformOrigin: '50% 100%' },
            { y: 0, rotationX: 0, rotation: (i, el) => +el.dataset.r, opacity: 1, stagger: 0.1, duration: 0.55, ease: 'power3.out' }, 6.25)
          .to({}, { duration: 0.6 }, 7.0);
      });
      gpMM.add(FLAT, () => {
        gsap.fromTo('[data-a="gp-h"]', { yPercent: 120 }, { yPercent: 0, stagger: 0.15, ease: 'none', scrollTrigger: { trigger: gpStage, start: 'top 90%', end: 'top 55%', scrub: 1 } });
        gps.forEach((p, i) => gsap.fromTo(p, { x: (i % 2 ? 1 : -1) * 120, rotationY: (i % 2 ? -1 : 1) * 20, transformPerspective: 1200, opacity: 0 },
          { x: 0, rotationY: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 98%', end: 'top 60%', scrub: 1 } }));
      });

      // case study — a pinned projector: each piece is projected full-size, then files itself into the filmstrip below
      const hwrap = $1('[data-a="hwrap"]');
      const csEye = $1('[data-a="cs-eye"]'), csText = csEye ? csEye.textContent : '';
      const csGlyph = 'STICKY#%&*/+=<>01';
      const csScr = { p: 0 };
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: hwrap, start: 'top 85%', end: 'top 5%', scrub: 1 } })
        .fromTo('[data-a="cs-rule"]', { scaleX: 0 }, { scaleX: 1, duration: 0.3 }, 0)
        .fromTo(csScr, { p: 0 }, { p: 1, duration: 0.6, onUpdate: () => { const n = Math.floor(csScr.p * csText.length); let o = csText.slice(0, n);
          for (let i = n; i < csText.length; i++) o += csText[i] === ' ' ? ' ' : (i < n + 3 ? csGlyph[(i * 7 + Math.floor(csScr.p * 40)) % csGlyph.length] : '\u00A0'); csEye.textContent = o; } }, 0.05)
        .fromTo('[data-a="cs-chip"]', { scale: 0, rotation: -12 }, { scale: 1, rotation: 0, duration: 0.3, ease: 'back.out(2.4)' }, 0.5)
        .fromTo('[data-a="cs-num"]', { scale: 1.6, x: -60, rotation: -6, opacity: 0, transformOrigin: '0% 100%' }, { scale: 1, x: 0, rotation: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 0.2)
        .fromTo('[data-a="cs-fill"]', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.6, ease: 'power2.inOut' }, 0.6)
        .fromTo('[data-a="cs-t"]', { yPercent: 115, rotation: 3 }, { yPercent: 0, rotation: 0, stagger: 0.12, duration: 0.5, ease: 'power3.out' }, 0.55)
        .fromTo('[data-a="cs-p"]', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.8);
      // case study — 3D coverflow: pieces sweep past on a curved rail, the active one faces you
      const cf = $1('[data-a="cf"]'), cfStage = $1('[data-a="cf-stage"]'), cfItems = $('[data-a="cf-item"]'), cfShades = $('[data-a="cf-shade"]'), cfSegs = $('[data-a="cf-seg"]');
      const CF = cfItems.length;
      gsap.set(cfItems, { xPercent: -50, yPercent: -50 });
      const cfState = { p: -2.5 };
      const cfRender = () => {
        const W = cfStage.offsetWidth, p = cfState.p;
        cfItems.forEach((el, i) => { const d = i - p, ad = Math.abs(d);
          gsap.set(el, { x: d * W * 0.36, z: -Math.min(ad, 4) * 260, rotationY: gsap.utils.clamp(-62, 62, -d * 38), scale: ad < 1 ? 1 + (1 - ad) * 0.06 : 1, zIndex: 100 - Math.round(ad * 10), autoAlpha: ad > 3.2 ? 0 : 1 });
          cfShades[i].style.opacity = Math.min(0.75, ad * 0.35).toFixed(3); });
        const k = gsap.utils.clamp(0, CF - 1, p);
        ['[data-a="cf-rn"]', '[data-a="cf-rt"]', '[data-a="cf-rc"]', '[data-a="cf-gn"]'].forEach(sel => gsap.set(sel, { yPercent: -100 / CF * k }));
        cfSegs.forEach((sg, i) => { sg.style.transform = 'scaleX(' + gsap.utils.clamp(0, 1, p - i + 1).toFixed(3) + ')'; });
      };
      const csTl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: hwrap, start: 'top top', end: '+=' + (120 + CF * 70) + '%', pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true, onRefresh: cfRender } });
      csTl.to('[data-a="cs-intro"]', { scale: 0.85, opacity: 0, filter: 'blur(6px)', duration: 0.6, ease: 'power2.in' }, 0.3)
        .set(cf, { visibility: 'visible' }, 0.5)
        .fromTo('[data-a="cf-txt"]', { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, 0.6)
        .fromTo(cfState, { p: -2.5 }, { p: 0, duration: 0.8, ease: 'power3.out', onUpdate: cfRender }, 0.5);
      const shines = $('[data-a="cf-shine"]');
      csTl.fromTo(shines[0], { xPercent: -200 }, { xPercent: 600, duration: 0.5, ease: 'power2.inOut' }, 1.0);
      for (let i = 1; i < CF; i++) {
        const t = 1.5 + (i - 1) * 0.95;
        csTl.to(cfState, { p: i, duration: 0.8, ease: 'power2.inOut', onUpdate: cfRender }, t)
          .fromTo('[data-a="cf-glow"]', { scale: 0.8, opacity: 0.5 }, { scale: 1.1, opacity: 1, duration: 0.4, yoyo: true, repeat: 1 }, t + 0.2)
          .fromTo(shines[i], { xPercent: -200 }, { xPercent: 600, duration: 0.45, ease: 'power2.inOut' }, t + 0.6);
      }
      const cfRig = $1('[data-a="cf-rig"]');
      on(cfStage, 'mousemove', e => { const r = cfStage.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(cfRig, { rotationY: nx * 10, rotationX: -ny * 8, duration: 0.8, ease: 'power3.out' }); });
      on(cfStage, 'mouseleave', () => gsap.to(cfRig, { rotationY: 0, rotationX: 0, duration: 1, ease: 'power3.out' }));
      csTl.to({}, { duration: 0.5 });
      cfRender();
      ST.addEventListener('refresh', cfRender);

      // clients — pinned roll call: each logo is spotlit centre-stage with its name in giant outline, then dealt into the row
      const clStage = $1('[data-a="cl-stage"]'), clCards = $('[data-a="client"]'), CL = clCards.length;
      const clMM = gsap.matchMedia();
      clMM.add(CINE, () => {
        // logos on a 3D rail (like the case study), no boxes — the active logo faces you, name rolls in giant outline behind
        gsap.set(clStage, { height: '100vh', display: 'grid', gridTemplateColumns: 'minmax(0,0.72fr) minmax(0,1.5fr)', alignItems: 'center', columnGap: 'clamp(30px,4vw,60px)', paddingTop: 'clamp(84px,12vh,110px)', paddingBottom: 'clamp(24px,5vh,50px)' });
        gsap.set('[data-a="cl-head"]', { flexDirection: 'column', alignItems: 'flex-start', marginBottom: 0, gap: 28 });
        gsap.set('[data-a="cl-grid"]', { display: 'none' });
        gsap.set('[data-a="cl-cf"]', { display: 'block' });
        const nmEl = $1('[data-a="cl-names"]'), nmHome = nmEl.parentNode, nmNext = nmEl.nextSibling;
        $1('[data-a="cl-cf"]').appendChild(nmEl);
        gsap.set(nmEl, { display: 'block', left: '50%', right: 'auto', xPercent: -50, top: 'calc(46% - min(25vh, 210px) - 0.55em)', bottom: 'auto', marginTop: 0, rotation: -2.5, z: 1, zIndex: 300,
          background: '#FFD400', color: '#1A1712', padding: '0.22em 0.7em 0.26em', height: 'auto', overflow: 'visible', boxSizing: 'border-box', boxShadow: '0 14px 28px rgba(0,0,0,0.4)', fontSize: 'clamp(22px, min(2.6vw, 4.2vh), 38px)', transformPerspective: 600, transformOrigin: '50% 0%' });
        const nmRoll = nmEl.querySelector('[data-a="cl-roll"]'), nmList = [...nmRoll.children].map(s => s.textContent);
        nmRoll.style.display = 'none';
        const nmTxt = document.createElement('span'); nmTxt.style.cssText = 'display:block;line-height:1.1';
        const nmFold = document.createElement('span'); nmFold.style.cssText = 'position:absolute;right:0;bottom:0;border-style:solid;border-width:0 0 14px 14px;border-color:transparent transparent #C9A900 transparent';
        nmEl.append(nmTxt, nmFold);
        let nmIdx = -1;
        const its = $('[data-a="cl-it"]'), imgs = $('[data-a="cl-img"]'), ring = $1('[data-a="cl-ring"]'), segs = $('[data-a="cl-seg"]'), cfEl = $1('[data-a="cl-cf"]'), rig = $1('[data-a="cl-rig"]');
        gsap.set([...its, ring], { xPercent: -50, yPercent: -50 });
        const st = { p: -2.5 };
        const render = () => { const W = cfEl.offsetWidth, p = st.p;
          // iris lens: each logo badge irises open over the last, its mark spinning into focus; the ring's yellow knob ticks round
          its.forEach((el, i) => { const d = i - p, im = imgs[i];
            if (d <= 0) { const q = Math.min(1, -d);
              gsap.set(el, { clipPath: 'circle(75% at 50% 50%)', scale: 1 - q * 0.3, rotation: -q * 25, autoAlpha: 1 - q, zIndex: 10 + i, filter: 'brightness(' + (1 - q * 0.6).toFixed(3) + ')' });
              gsap.set(im, { scale: 1, rotation: 0 }); }
            else { const t = Math.max(0, 1 - d);
              gsap.set(el, { clipPath: 'circle(' + (t * 75).toFixed(2) + '% at 50% 50%)', scale: 1, rotation: 0, autoAlpha: t > 0 ? 1 : 0, zIndex: 10 + i, filter: 'none' });
              gsap.set(im, { scale: 1.6 - t * 0.6, rotation: -30 * (1 - t) }); } });
          gsap.set(ring, { rotation: Math.max(0, p) * 360 / CL, scale: 1 + Math.sin(Math.PI * (p - Math.floor(p))) * 0.04 });
          gsap.set(rig, { rotationZ: 0 });
          const k = gsap.utils.clamp(0, CL - 1, p);
          gsap.set(['[data-a="cl-roll"]', '[data-a="cl-cnt"]'], { yPercent: -100 / CL * k });
          const ni = Math.round(k);
          if (ni !== nmIdx) { nmIdx = ni; nmTxt.textContent = nmList[ni];
            gsap.fromTo(nmEl, { rotationX: -95, opacity: 0 }, { rotationX: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.8)', overwrite: 'auto' }); }
          segs.forEach((sg, i) => { sg.style.transform = 'scaleX(' + gsap.utils.clamp(0, 1, p - i + 1).toFixed(3) + ')'; }); };
        const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: clStage, start: 'top top', end: '+=' + (80 + CL * 60) + '%', pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true, onRefresh: render } });
        tl.fromTo('[data-a="cl-eye"]', { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3 }, 0)
          .fromTo('[data-a="cl-t"]', { yPercent: 115, rotation: 3 }, { yPercent: 0, rotation: 0, stagger: 0.12, duration: 0.35, ease: 'power3.out' }, 0.05)
          .fromTo('[data-a="cl-hand"]', { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3 }, 0.2)
          .fromTo('[data-a="cl-names"]', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.3)
          .fromTo(st, { p: -2.5 }, { p: 0, duration: 0.7, ease: 'power3.out', onUpdate: render }, 0.2);
        for (let i = 1; i < CL; i++) tl.to(st, { p: i, duration: 0.7, ease: 'power2.inOut', onUpdate: render }, 1.1 + (i - 1) * 0.85)
          .fromTo('[data-a="cl-glow"]', { scale: 0.8, opacity: 0.5 }, { scale: 1.1, opacity: 1, duration: 0.35, yoyo: true, repeat: 1 }, 1.25 + (i - 1) * 0.85);
        tl.to({}, { duration: 0.4 });
        render();
        const mv = e => { const r = cfEl.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(rig, { rotationY: nx * 10, rotationX: -ny * 8, duration: 0.8, ease: 'power3.out' }); };
        const lv = () => gsap.to(rig, { rotationY: 0, rotationX: 0, duration: 1, ease: 'power3.out' });
        cfEl.addEventListener('mousemove', mv); cfEl.addEventListener('mouseleave', lv);
        return () => { nmTxt.remove(); nmFold.remove(); nmRoll.style.display = ''; nmHome.insertBefore(nmEl, nmNext); cfEl.removeEventListener('mousemove', mv); cfEl.removeEventListener('mouseleave', lv); };
      });
      clMM.add(FLAT, () => {
        gsap.fromTo('[data-a="cl-t"]', { yPercent: 115 }, { yPercent: 0, stagger: 0.12, ease: 'none', scrollTrigger: { trigger: '[data-a="cl-head"]', start: 'top 90%', end: 'top 60%', scrub: 1 } });
        clCards.forEach((el, i) => gsap.fromTo(el, { y: [140, 300, 200][i % 3], rotation: (i % 2 ? 1 : -1) * 18, opacity: 0 },
          { y: 0, rotation: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top 105%', end: 'top 45%', scrub: 1.2 } }));
      });

      // why — four reasons as pinned chapters: ink blinds drop and lift between them, the sticky note is slapped on, title words flip up
      const whyEl = $1('[data-a="why"]'), wActs = $('[data-a="why-act"]'), WN = wActs.length, wBl = $('[data-a="why-bl"]'), wSegs = $('[data-a="why-seg"]');
      const wPart = (act) => ({ note: act.querySelector('[data-a="why-note"]'), wds: act.querySelectorAll('[data-a="why-wd"]'), sub: act.querySelector('[data-a="why-sub"]'), ul: act.querySelector('[data-a="why-ul"]') });
      const wIn = (tl, act, at) => { const p = wPart(act), r = +p.note.dataset.r;
        tl.fromTo(p.note, { y: 160, rotation: r - 24, rotationY: -60, scale: 0.6, opacity: 0 }, { y: 0, rotation: r, rotationY: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.4)' }, at)
          .fromTo(p.wds, { yPercent: 115, rotationX: -80, transformPerspective: 700, transformOrigin: '50% 100%' }, { yPercent: 0, rotationX: 0, stagger: 0.07, duration: 0.45, ease: 'power3.out' }, at + 0.1)
          .fromTo(p.sub, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, at + 0.3)
          .fromTo(p.ul, { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: 'power3.out' }, at + 0.4); };
      const wMM = gsap.matchMedia();
      wMM.add(CINE, () => {
        // zoom-through: each reason rushes up out of the distance, holds, then flies through the camera; the room changes colour behind it
        gsap.set(whyEl, { height: '100vh' });
        gsap.set('[data-a="why-acts"]', { position: 'absolute', left: 0, right: 0, top: 'clamp(190px,28vh,260px)', bottom: 0, padding: 0, display: 'block' });
        gsap.set(wActs, { position: 'absolute', left: 'clamp(20px,4vw,40px)', right: 'clamp(20px,4vw,40px)', top: 0, bottom: 'clamp(30px,6vh,60px)', transformOrigin: '50% 50%' });
        const P = 1.6, rooms = [['#F2F0E8', '#1A1712', '#4A4640'], ['#1A1712', '#F2F0E8', '#D8D4C6']];
        const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: whyEl, start: 'top top', end: '+=' + (WN * 100) + '%', pin: true, scrub: 1, anticipatePin: 1 } });
        tl.fromTo('[data-a="why-rule"]', { scaleX: 0 }, { scaleX: 1, duration: 0.3 }, 0)
          .fromTo('[data-a="why-hl"]', { yPercent: 110 }, { yPercent: 0, stagger: 0.1, duration: 0.4, ease: 'power3.out' }, 0)
          .fromTo('[data-a="why-prog"]', { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3 }, 0.1)
          .fromTo('[data-a="why-ghost"]', { xPercent: 5 }, { xPercent: -45, duration: WN * P }, 0);
        wActs.forEach((act, i) => {
          const s = i * P;
          tl.fromTo(act, { scale: 0.12, opacity: 0, filter: 'blur(14px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' }, s);
          wIn(tl, act, s + 0.15);
          // camera keeps moving through the hold: slow dolly + roll, note and copy drift on opposite parallax planes
          // (drift is scaled down on phones so the copy never slides off-screen)
          const dir = (i % 2 ? -1 : 1) * (isPhone() ? 0.2 : 1), nt = act.querySelector('[data-a="why-note"]'), col = act.children[1];
          tl.fromTo(act, { x: -70 * dir, rotation: 2.5 * dir }, { x: 70 * dir, rotation: -2.5 * dir, duration: 1.7 }, s)
            .fromTo(nt, { x: -50 * dir }, { x: 50 * dir, duration: 1.7 }, s)
            .fromTo(col, { x: 40 * dir, y: 20 }, { x: -40 * dir, y: -20, duration: 1.7 }, s);
          tl.fromTo(wSegs[i], { scaleX: 0 }, { scaleX: 1, duration: i < WN - 1 ? 1.4 : 1.0 }, s);
          if (i === WN - 1) return;
          const nr = rooms[(i + 1) % 2];
          tl.to(act, { scale: 5, opacity: 0, filter: 'blur(18px)', duration: 0.6, ease: 'power3.in' }, s + 1.1)
            .to(whyEl, { backgroundColor: nr[0], color: nr[1], duration: 0.35 }, s + 1.35)
            .to('[data-a="why-sub"]', { color: nr[2], duration: 0.35 }, s + 1.35)
            .to(['[data-a="why-seg"]', '[data-a="why-rule"]'], { backgroundColor: nr[1], duration: 0.35 }, s + 1.35)
            .to('[data-a="why-cnt"]', { yPercent: -25 * (i + 1), duration: 0.3, ease: 'power3.inOut' }, s + 1.4);
        });
        tl.to({}, { duration: 0.4 });
        // atmosphere: floating sticky squares on depth planes, a counter-drifting ghost line, warp streaks on each fly-through
        const fx = document.createElement('div'); fx.setAttribute('aria-hidden', 'true');
        fx.style.cssText = 'position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden';
        const g2 = $1('[data-a="why-ghost"]').cloneNode(true); g2.removeAttribute('data-a'); g2.style.top = '18%'; fx.appendChild(g2);
        const rnd = gsap.utils.random, sqs = [];
        for (let k = 0; k < 16; k++) { const sz = rnd(6, 22, 1), q = document.createElement('span');
          q.style.cssText = 'position:absolute;left:' + rnd(2, 96) + '%;top:' + rnd(5, 95) + '%;width:' + sz + 'px;height:' + sz + 'px;background:' + (k % 3 ? '#FFD400' : '#8A8370') + ';box-shadow:0 4px 10px rgba(0,0,0,0.15);opacity:' + (0.35 + sz / 40).toFixed(2);
          q.dataset.sz = sz; fx.appendChild(q); sqs.push(q); }
        const streaks = [];
        for (let k = 0; k < 28; k++) { const l = document.createElement('span');
          l.style.cssText = 'position:absolute;left:50%;top:50%;width:2px;height:60vmax;background:#FFD400;margin-left:-1px';
          fx.appendChild(l); streaks.push(l); gsap.set(l, { rotation: k * (360 / 28) + rnd(-4, 4), transformOrigin: '50% 0%', scaleY: 0, opacity: 0 }); }
        whyEl.insertBefore(fx, whyEl.firstChild.nextSibling);
        const TT = WN * P;
        tl.fromTo(g2, { xPercent: -45 }, { xPercent: 5, duration: TT }, 0);
        sqs.forEach(q => { const d = +q.dataset.sz / 22;
          tl.fromTo(q, { y: 300 * d, rotation: rnd(-40, 40), x: 0 }, { y: -500 * d, x: rnd(-80, 80), rotation: rnd(120, 300) * (Math.random() < 0.5 ? -1 : 1), duration: TT }, 0); });
        for (let i = 0; i < WN - 1; i++) { const t = i * P + 1.15;
          tl.fromTo(streaks, { scaleY: 0, opacity: 0 }, { scaleY: () => rnd(0.4, 1), opacity: 0.45, stagger: { each: 0.004, from: 'random' }, duration: 0.3, ease: 'power3.in', immediateRender: i === 0 }, t)
            .to(streaks, { opacity: 0, scaleY: 1.2, duration: 0.3, ease: 'power2.out' }, t + 0.35)
            .to(sqs, { scale: 2.2, duration: 0.3, ease: 'power3.in', yoyo: true, repeat: 1 }, t); }
        // depth numerals: a giant outlined number per reason on its own plane, lagging the act so the scene has real depth
        wActs.forEach((act, i) => { const s = i * P, big = document.createElement('div');
          big.textContent = String(i + 1).padStart(2, '0');
          big.style.cssText = "position:absolute;left:50%;top:56%;font-weight:700;font-size:min(62vh,46vw);line-height:1;letter-spacing:-0.06em;color:transparent;-webkit-text-stroke:2px rgba(255,212,0,0.55);white-space:nowrap";
          fx.appendChild(big);
          tl.fromTo(big, { xPercent: -50, yPercent: -50, scale: 0.2, opacity: 0, rotation: i % 2 ? 8 : -8 }, { scale: 0.9, opacity: 0.8, rotation: 0, duration: 0.8, ease: 'power3.out', immediateRender: true }, s)
            .to(big, { scale: 1.05, x: i % 2 ? 60 : -60, duration: 0.6 }, s + 0.8);
          if (i < WN - 1) tl.to(big, { scale: 3.5, opacity: 0, duration: 0.7, ease: 'power3.in' }, s + 1.2); });
        // copy lights up word by word while you hold on each reason
        const subOrig = [];
        wActs.forEach((act, i) => { const sub = act.querySelector('[data-a="why-sub"]'); subOrig.push([sub, sub.innerHTML]);
          sub.innerHTML = sub.textContent.split(' ').map(w => '<span style="display:inline-block;margin-right:0.25em">' + w + '</span>').join('');
          tl.fromTo(sub.children, { opacity: 0.12, y: 6 }, { opacity: 1, y: 0, stagger: 0.035, duration: 0.15, immediateRender: i > 0 }, i * P + 0.5); });
        const tiltEls = wActs.map(a => a.children[0]);
        const wMove = e => { const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
          gsap.to(tiltEls, { rotationY: nx * 22, rotationX: -ny * 16, duration: 0.8, ease: 'power3.out' });
          gsap.to('[data-a="why-ghost"]', { y: ny * -40, duration: 1.2, ease: 'power3.out' }); };
        whyEl.addEventListener('mousemove', wMove);
        return () => { subOrig.forEach(([el, h]) => { el.innerHTML = h; }); fx.remove(); whyEl.removeEventListener('mousemove', wMove); };
      });
      wMM.add(FLAT, () => {
        wActs.forEach(act => { const tl = gsap.timeline({ scrollTrigger: { trigger: act, start: 'top 85%', end: 'top 40%', scrub: 1 } }); wIn(tl, act, 0); });
      });

      // timeline
      gsap.fromTo('[data-a="tl-fill"]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-a="tl"]', start: 'top 60%', end: 'bottom 60%', scrub: true } });
      $('[data-a="tl-item"]').forEach(it => {
        gsap.fromTo(it.querySelector('[data-a="tl-card"]'), { opacity: 0, x: 120, rotationY: -30, transformPerspective: 1000, transformOrigin: '0% 50%' }, { opacity: 1, x: 0, rotationY: 0, ease: 'none',
          scrollTrigger: { trigger: it, start: 'top 92%', end: 'top 55%', scrub: 1 } });
        gsap.fromTo(it.querySelector('[data-a="tl-dot"]'), { scale: 0.5, backgroundColor: '#4A4640' }, { scale: 1.2, backgroundColor: '#FFD400', ease: 'none',
          scrollTrigger: { trigger: it, start: 'top 64%', end: 'top 54%', scrub: true } });
      });

      // vision / mission flip in
      $('[data-a="vm"]').forEach((c, i) => gsap.fromTo(c, { rotationY: i ? -70 : 70, opacity: 0, z: -240 }, { rotationY: 0, opacity: 1, z: 0, rotation: +c.dataset.r, ease: 'none',
        scrollTrigger: { trigger: c, start: 'top 98%', end: 'top 50%', scrub: 1 } }));

      // marquee strapline
      gsap.fromTo('[data-a="marquee"]', { xPercent: 5 }, { xPercent: -40, ease: 'none', scrollTrigger: { trigger: '[data-a="marquee"]', start: 'top bottom', end: 'bottom top', scrub: true } });

      // closing — pinned zoom
      gsap.timeline({ scrollTrigger: { trigger: '[data-a="closing"]', start: 'top top', end: '+=150%', pin: true, scrub: 1 } })
        .from('[data-a="close-l"]', { y: 90, opacity: 0, stagger: 0.3, duration: 0.6, ease: 'power2.out' })
        .fromTo('[data-a="close-big"]', { scale: 0.35, opacity: 0, rotation: -8 }, { scale: 1, opacity: 1, rotation: -2, duration: 1, ease: 'power3.out' })
        .from('[data-a="close-end"]', { y: 40, opacity: 0, duration: 0.5 })
        .to('[data-a="close-note"]', { y: i => [-160, 120, -220][i], rotation: i => [-30, 24, 18][i], duration: 2.4, ease: 'none' }, 0)
        .to({}, { duration: 0.3 });

      // footer wordmark
      gsap.from('[data-a="foot-l"]', { yPercent: 110, opacity: 0, stagger: 0.05, ease: 'none',
        scrollTrigger: { trigger: '[data-a="footword"]', start: 'top bottom', end: 'top 55%', scrub: 1 } });
    }, root);
    ST.sort();
    ST.refresh();

    // hover: lift pins
    $('[data-lift]').forEach(el => {
      on(el, 'mouseenter', () => gsap.to(el, { y: -10, scale: 1.05, rotation: 0, boxShadow: '0 18px 30px rgba(0,0,0,0.18)', duration: 0.4, ease: 'power3.out' }));
      on(el, 'mouseleave', () => gsap.to(el, { y: 0, scale: 1, rotation: +el.dataset.r, boxShadow: '0 4px 10px rgba(0,0,0,0.08)', duration: 0.6, ease: 'power3.out' }));
    });
    // hover: 3D tilt
    $('[data-tilt]').forEach(el => {
      on(el, 'mousemove', e => {
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(el, { rotationY: px * 20, rotationX: -py * 20, scale: 1.04, duration: 0.5, ease: 'power2.out' });
      });
      on(el, 'mouseleave', () => gsap.to(el, { rotationY: 0, rotationX: 0, scale: 1, duration: 0.8, ease: 'power3.out' }));
    });
    // magnetic CTA
    $('[data-magnet]').forEach(el => {
      const inner = el.querySelector('[data-magnet-inner]');
      on(el, 'mousemove', e => {
        const r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        gsap.to(el, { x: dx * 0.35, y: dy * 0.35, scale: 1.06, duration: 0.5, ease: 'power3.out' });
        gsap.to(inner, { x: dx * 0.15, y: dy * 0.15, duration: 0.5, ease: 'power3.out' });
      });
      on(el, 'mouseleave', () => { gsap.to([el, inner], { x: 0, y: 0, scale: 1, duration: 0.9, ease: 'elastic.out(1,0.4)' }); });
    });

    // anchor navigation
    on(root, 'click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      const t = root.querySelector(id);
      if (!t) return;
      e.preventDefault();
      if (menu.open) menu.set(false);
      if (lenis) lenis.scrollTo(t, { duration: 1.8 });
      else window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' });
    });

    const refresh = () => ST.refresh();
    let rt; const debounced = () => { clearTimeout(rt); rt = setTimeout(refresh, 150); };
    $('img').forEach(img => { if (!img.complete) on(img, 'load', debounced); });
    window.addEventListener('load', refresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(debounced);

    return () => {
      listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
      window.removeEventListener('load', refresh);
      ctx.revert();
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
    };
  }

  const start = () => {
    if (!(window.gsap && window.ScrollTrigger && window.Lenis)) {
      console.error('Sticky Idea: animation libraries failed to load; showing the static page.');
      return;
    }
    try { initMotion(); } catch (err) { console.error('anim init failed', err); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
