/* =========================================================
   ARKAN CAFE — script.js
   ---------------------------------------------------------
   الفهرس:
   1. الإعدادات (CONFIG)        ← روابط السوشيال وإنستجرام
   2. الصور (ASSETS)            ← مسارات الصور
   3. المنيو والأسعار (MENU)    ← هنا بتعدّل الأسعار
   4. أدوات مساعدة
   5. الصور (تحميل وعرض)
   6. المنيو (عرض + بحث)
   7. وضع الكريسماس والثلج
   8. النوافذ (المعرض + Web Made)
   9. القائمة العلوية
   10. الظهور عند التمرير + السوشيال
   11. ماوس دراع البلايستيشن
   12. التشغيل
   ========================================================= */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');


  /* =========================================================
     1. CONFIG — الإعدادات
     ========================================================= */
  const CONFIG = {
    storageKey: 'arkan-christmas-mode',   // 'on' | 'off'
    naderInstagram: 'https://www.instagram.com/nader_elbahnsawy/', // فاضي = الزر معطّل
    social: {
      facebook: 'https://www.facebook.com/share/1FNrmA8R8d/',                       // حط الرابط هنا عشان يشتغل
      instagram: '',
      tiktok: 'https://vt.tiktok.com/ZSGasqdBj/'
    }
  };


  /* =========================================================
     2. ASSETS — الصور
     ========================================================= */

  // مسارات الصور. حط الملفات في فولدر /assets بنفس الأسماء دي.
  const ASSETS = {
    logo:   'assets/logo.jpeg.',
    hero:   'assets/hero-cafe.jpg',
    cafe:   'assets/cafe.png',
    coffee: 'assets/coffee.png',
    drinks: 'assets/drinks.png',
    room1a: 'assets/room1a.png',
    room1b: 'assets/room1b.png',
    room1c: 'assets/room1c.png',
    room2a: 'assets/room2a.png',
    room2b: 'assets/room2b.png',
    room2c: 'assets/room2c.png',
    nader:  'assets/nader.jpg'
  };

  // ضيف الاسم هنا بعد ما ترفع ملفه فعلاً في /assets.
  // لحد وقتها بيظهر المكان الفاضي المصمم ومفيش طلب لملف ناقص.
  const READY_ASSETS = new Set([
    'logo', 'hero', 'cafe', 'coffee', 'drinks',
   'room1a', 'room1b', 'room1c', 'room2a', 'room2b', 'room2c', 
   'nader'
  ]);

  // ست صور بالظبط في المعرض: 3 لكل غرفة.
  const GALLERY = [
    { key: 'room1a', room: 1, title: 'الغرفة أ — نظرة عامة' },
    { key: 'room1b', room: 1, title: 'الغرفة أ — تجهيزات الجيمينج' },
    { key: 'room1c', room: 1, title: 'الغرفة أ — تفاصيل الديكور' },
    { key: 'room2a', room: 2, title: 'الغرفة ب — نظرة عامة' },
    { key: 'room2b', room: 2, title: 'الغرفة ب — تجهيزات الجيمينج' },
    { key: 'room2c', room: 2, title: 'الغرفة ب — تفاصيل الديكور' }
  ];


  /* =========================================================
     3. MENU — المنيو والأسعار
     ---------------------------------------------------------
     كل صنف بالشكل ده:   ['اسم الصنف', السعر],
       - السعر رقم بس من غير كلمة جنيه (الكلمة بتتضاف لوحدها).
       - لو السعر 0 أو فاضي، الصنف بيظهر من غير سعر.
       - بدل الرقم تقدر تكتب نص بين علامتين تنصيص، وبيظهر زي ما هو من غير "جنيه".
     مثال:  ['قهوة سادة', 35],
     مثال نص:  ['براد شاي', 'حسب عدد الأفراد'],
     ========================================================= */
  const MENU = [
    {
      id: 'hot-coffee', title: 'القهوة الساخنة', icon: 'cup',
      items: [
        ['قهوة سادة', 30],
        ['قهوة محوج', 30],
        ['قهوة غامق', 30],
        ['قهوة دبل', 40],
        ['قهوة فرنساوي', 40],
        ['إسبريسو', 60],
        ['دبل إسبريسو', 80],
        ['نسكافيه بلاك', 30],
        ['نسكافيه بلبن', 45],
        ['كوفي ميكس', 30],
        ['أمريكانو', 60],
        ['كابتشينو', 60],
        ['لاتيه', 60],
        ['فلات وايت', 60],
        ['موكا', 60],
        ['ميكاتو', 60]
      ]
    },
    {
      id: 'iced-coffee', title: 'القهوة المثلجة', icon: 'iced',
      items: [
        ['آيس لاتيه', 60],
        ['آيس لاتيه نكهات', 70],
        ['آيس كوفي', 60],
        ['آيس موكا', 60],
        ['فرابتشينو', 60]
      ]
    },
    {
      id: 'hot-drinks', title: 'المشروبات الساخنة', icon: 'tea',
      items: [
        ['شاي', 15],
        ['شاي أخضر', 20],
        ['شاي بالنعناع', 15],
        ['شاي ليمون', 15],
        ['شاي حليب', 30],
        ['براد شاي', 'حسب عدد الأفراد'],
        ['ينسون', 20],
        ['كركديه', 20],
        ['حلبة', 20],
        ['فيتامين سي', 30],
        ['أبل سيدر', 40],
        ['شاي فينو', 35],
        ['هوت شوكليت', 40],
        ['سحلب', 40],
        ['سحلب فواكه', 50],
        ['حليب بالقرفة', 25],
        ['هوت أوريو', 40],
        ['حمص الشام', 40]
      ]
    },
    {
      id: 'fresh-juices', title: 'العصائر الطازجة', icon: 'juice',
      note: ['إضافة زبادي لأي مشروب (اختيارية)', 0],
      items: [
        ['برتقال', 50],
        ['ليمون', 30],
        ['ليمون بالنعناع', 35],
        ['مانجو', 70],
        ['فراولة', 60],
        ['جوافة', 60],
        ['كوكتيل فواكه', 70],
        ['كيوي', 80],
        ['أفوكادو', 90]
      ]
    },
    {
      id: 'mojito-smoothie', title: 'الموهيتو والسموذي', icon: 'mojito',
      items: [
        ['موهيتو ليمون نعناع', 45],
        ['موهيتو ريدبول', 100],
        ['موهيتو توت', 60],
        ['موهيتو كرز', 60],
        ['سموذي ليمون بالنعناع', 50],
        ['سموذي كيوي', 90],
        ['سموذي فراولة', 70],
        ['سموذي جوافة', 70],
        ['سموذي مانجو', 80],
      ]
    },
    {
      id: 'milkshake', title: 'الميلك شيك', icon: 'shake',
      items: [
        ['جوافة', 60],
        ['فراولة', 60],
        ['فانيليا', 60],
        ['أوريو', 70],
        ['لوتس', 70],
        ['كراميل', 60],
        ['مانجو', 60],
        ['موز', 60],
        ['شوكولاتة', 60],
        ['توت أحمر', 70],
        ['توت أزرق', 70],
        ['مزيج توت', 80]
      ]
    },
    {
      id: 'shisha', title: 'الشيشة', icon: 'hookah',
      items: [
        ['شيشة قص', 10],
        ['شيشة سلوم', 10],
       ['شيشة فواكه', 70],
        ['شيشة فواكه فاخر', 80]
      ]
    },
    {
      id: 'extras', title: 'الإضافات', icon: 'plus',
      items: [
        ['عبوة زبادي', 10],
        ['حليب خالي الدسم أو نباتي', 10],
        ['نكهات مثل فانيليا , كراميل , شيكولاته , بلوبيري , وكالتالـي', 10],
        ['شوت إسبريسو إضافي', 10]
      ]
    }
  ];

  // تحويل الشكل المختصر [اسم, سعر] لكائن. (ماتلمسوش)
  // السعر: رقم، أو نص (بيظهر زي ما هو).
  const toItem = ([name, price = 0]) => ({
    name,
    price: typeof price === 'string' ? price.trim() : (Number(price) || 0)
  });
  MENU.forEach(cat => {
    cat.items = cat.items.map(toItem);
    if (cat.note) cat.note = toItem(cat.note);
  });

  const ICONS = {
    cup:    '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9zM16 10h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>',
    iced:   '<path d="M6 7h12l-1.5 13h-9L6 7zM13 7l2-4h3M8 12h8"/>',
    tea:    '<path d="M4 10h12v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3zM16 11h2a2 2 0 0 1 0 4h-2M3 21h14M8 3v3M12 3v3"/>',
    juice:  '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3 6.3 17.7"/>',
    mojito: '<path d="M7 5h10l-1.5 15h-7L7 5zM9 10h6M12 5c0-2 2-3 4-3 0 2-2 3-4 3z"/>',
    shake:  '<path d="M7 8h10l-1 12H8L7 8zM6 8c0-3 3-4 6-4s6 1 6 4M10 12v4M14 12v4"/>',
    hookah: '<path d="M10 3h4M12 3v5M9 8h6l-1 3h-4zM12 11v3M8 14h8l1 6H7zM17 12c2 0 3 1 3 3"/>',
    plus:   '<path d="M12 5v14M5 12h14"/>'
  };

  const CHEVRON =
    '<svg class="cat-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';


  /* =========================================================
     4. HELPERS — أدوات مساعدة
     ========================================================= */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const rand = (a, b) => a + Math.random() * (b - a);

  const reduceMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

  const fmtNum      = n => Number(n).toLocaleString('ar-EG');
  const isTextPrice = p => typeof p === 'string';
  const hasPrice    = p => (isTextPrice(p) ? p !== '' : Number(p) > 0);
  const formatPrice = p => (isTextPrice(p) ? p : `${Number(p)} جنيه`);
  const priceClass  = p => (isTextPrice(p) ? 'mi-price is-text' : 'mi-price');

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }
  function storageSet(key, val) {
    try { localStorage.setItem(key, val); } catch (_) { /* التخزين مش متاح */ }
  }

  // بيضيف listener على تغيّر media query (مع دعم المتصفحات القديمة)
  function onMediaChange(mq, fn) {
    if (mq.addEventListener) mq.addEventListener('change', fn);
    else mq.addListener(fn);
  }


  /* =========================================================
     5. ASSETS LOADER — استبدال الأماكن الفاضية بالصور
     ========================================================= */
  const loadedAssets = new Set();

  function probeAsset(el) {
    if (el.dataset.probed) return;
    el.dataset.probed = '1';

    const key = el.dataset.asset;
    const src = ASSETS[key];
    if (!src || !READY_ASSETS.has(key)) return;

    const probe = new Image();
    probe.onload = () => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = el.dataset.alt || '';
      img.decoding = 'async';
      if (el.dataset.priority !== 'high') img.loading = 'lazy';
      el.appendChild(img);
      el.classList.add('has-img');
      loadedAssets.add(key);
    };
    probe.src = src;
  }

  function initAssets() {
    const els = $$('[data-asset]');

    // اكتب المسار الصحيح جوه كل مكان فاضي
    els.forEach(el => {
      const pathEl = $('.ph-path', el);
      if (pathEl && ASSETS[el.dataset.asset]) pathEl.textContent = ASSETS[el.dataset.asset];
    });

    if (!('IntersectionObserver' in window)) {
      els.forEach(probeAsset);
      return;
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        probeAsset(e.target);
        io.unobserve(e.target);
      });
    }, { rootMargin: '400px 0px' });

    els.forEach(el => {
      if (el.dataset.priority === 'high') probeAsset(el);
      else io.observe(el);
    });
  }


  /* =========================================================
     6. MENU — العرض والأكورديون والبحث بالعربي
     ========================================================= */
  const menuList   = $('#menuList');
  const menuQuery  = $('#menuQuery');
  const menuClear  = $('#menuClear');
  const menuStatus = $('#menuStatus');
  const menuForm   = $('#menuSearch');

  /* ---- 6.1 تطبيع النص العربي ---- */

  // بيشيل التشكيل والتطويل ويوحّد الألف والياء والتاء المربوطة والهمزات
  function normalizeArabic(str) {
    return String(str)
      .toLowerCase()
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/ک/g, 'ك')
      .replace(/ی/g, 'ي')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // مفتاح مرن (من غير حروف المد) عشان "اسبرسو" توصل لـ "إسبريسو"
  const looseKey = s => normalizeArabic(s).replace(/[اوي]/g, '');

  /* ---- 6.2 فهرس البحث ---- */
  const SEARCH_INDEX = MENU
    .flatMap(cat => [
      ...(cat.note ? [{ cat, entry: cat.note, isNote: true }] : []),
      ...cat.items.map(entry => ({ cat, entry, isNote: false }))
    ])
    .map(r => ({
      ...r,
      strict: normalizeArabic(r.entry.name),
      loose:  looseKey(r.entry.name)
    }));

  function searchMenu(query) {
    const q = normalizeArabic(query);

    // من غير بحث: رجّع المنيو كله
    if (!q) {
      return MENU.map(c => ({ cat: c, items: c.items, note: c.note || null, total: c.items.length }));
    }

    const tokens = q.split(' ').filter(Boolean);
    let hits = SEARCH_INDEX.filter(r => tokens.every(t => r.strict.includes(t)));

    // لو مفيش نتيجة، جرّب المطابقة المرنة
    if (!hits.length) {
      const looseTokens = tokens.map(looseKey).filter(Boolean);
      if (looseTokens.length) {
        hits = SEARCH_INDEX.filter(r => looseTokens.every(t => r.loose.includes(t)));
      }
    }

    return MENU
      .map(cat => {
        const mine = hits.filter(h => h.cat === cat);
        return {
          cat,
          items: mine.filter(h => !h.isNote).map(h => h.entry),
          note:  mine.some(h => h.isNote) ? cat.note : null,
          total: cat.items.length
        };
      })
      .filter(r => r.items.length || r.note);
  }

  /* ---- 6.3 بناء العناصر ---- */
  function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = text;
    return el;
  }

  function itemRow(it) {
    const li = makeEl('li', 'mi');
    li.appendChild(makeEl('span', 'mi-name', it.name));

    // السعر والنقط بيظهروا بس لو السعر متحدد
    if (hasPrice(it.price)) {
      const dots = makeEl('span', 'mi-dots');
      dots.setAttribute('aria-hidden', 'true');
      li.append(dots, makeEl('span', priceClass(it.price), formatPrice(it.price)));
    }
    return li;
  }

  function buildCategory(result) {
    const { cat, items, note, total } = result;

    const wrap = makeEl('section', 'cat');
    wrap.dataset.cat = cat.id;

    /* الهيدر (الزر) */
    const head = makeEl('button', 'cat-head');
    head.type = 'button';
    head.id = `cat-btn-${cat.id}`;
    head.setAttribute('aria-expanded', 'false');
    head.setAttribute('aria-controls', `cat-panel-${cat.id}`);

    const ico = makeEl('span', 'cat-ico');
    ico.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[cat.icon] || ''}</svg>`;

    const title = makeEl('span', 'cat-title', cat.title);
    const count = makeEl(
      'span', 'cat-count',
      items.length === total ? fmtNum(total) : `${fmtNum(items.length)} / ${fmtNum(total)}`
    );

    head.append(ico, title, count);
    head.insertAdjacentHTML('beforeend', CHEVRON);

    /* المحتوى */
    const panel = makeEl('div', 'cat-panel');
    panel.id = `cat-panel-${cat.id}`;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', head.id);

    const inner = makeEl('div', 'cat-inner');
    const body  = makeEl('div', 'cat-body');

    if (note) {
      const n = makeEl('div', 'cat-note');
      n.appendChild(makeEl('span', '', note.name));
      if (hasPrice(note.price)) n.appendChild(makeEl('span', priceClass(note.price), formatPrice(note.price)));
      body.appendChild(n);
    }

    if (items.length) {
      const ul = document.createElement('ul');
      items.forEach(it => ul.appendChild(itemRow(it)));
      body.appendChild(ul);
    }

    inner.appendChild(body);
    panel.appendChild(inner);
    wrap.append(head, panel);
    return wrap;
  }

  /* ---- 6.4 الأكورديون (قسم واحد مفتوح في المرة) ---- */
  function setOpenCategory(id) {
    $$('.cat', menuList).forEach(c => {
      const open = c.dataset.cat === id;
      c.classList.toggle('open', open);
      $('.cat-head', c).setAttribute('aria-expanded', String(open));
    });
  }

  /* ---- 6.5 العرض ---- */
  function renderMenu(query = '') {
    const results    = searchMenu(query);
    const hasQuery   = normalizeArabic(query) !== '';
    const totalItems = results.reduce((n, r) => n + r.items.length, 0);

    menuList.textContent = '';

    if (!results.length) {
      const box = makeEl('div', 'no-results');
      box.innerHTML = '<b>مفيش نتيجة للبحث ده</b><span>جرّب كلمة تانية أو اكتب جزء من الاسم.</span>';

      const btn = makeEl('button', 'btn btn-ghost', 'امسح البحث');
      btn.type = 'button';
      btn.addEventListener('click', clearSearch);

      box.appendChild(btn);
      menuList.appendChild(box);
      menuStatus.textContent = 'مفيش نتائج.';
      return;
    }

    results.forEach(r => menuList.appendChild(buildCategory(r)));
    setOpenCategory(results[0].cat.id);

    menuStatus.textContent = hasQuery
      ? `لقينا ${fmtNum(totalItems)} صنف في ${fmtNum(results.length)} ${results.length > 2 ? 'أقسام' : 'قسم'}.`
      : `${fmtNum(MENU.reduce((n, c) => n + c.items.length, 0))} صنف في ${fmtNum(MENU.length)} أقسام.`;
  }

  function clearSearch() {
    menuQuery.value = '';
    menuClear.hidden = true;
    renderMenu('');
    menuQuery.focus();
  }

  function initMenu() {
    renderMenu('');

    menuQuery.addEventListener('input', () => {
      menuClear.hidden = menuQuery.value === '';
      renderMenu(menuQuery.value);
    });

    menuQuery.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menuQuery.value) {
        e.preventDefault();
        clearSearch();
      }
    });

    menuClear.addEventListener('click', clearSearch);
    menuForm.addEventListener('submit', e => e.preventDefault());

    menuList.addEventListener('click', e => {
      const head = e.target.closest('.cat-head');
      if (!head) return;
      const cat = head.closest('.cat');
      setOpenCategory(cat.classList.contains('open') ? null : cat.dataset.cat);
    });
  }


  /* =========================================================
     7. CHRISTMAS MODE + SNOWFALL — الكريسماس والثلج
     ========================================================= */
  const snow = (() => {
    const canvas   = $('#snow');
    const ctx      = canvas.getContext('2d');
    const mobileMq = window.matchMedia('(max-width: 720px)');

    let flakes = [];
    let w = 0, h = 0;
    let raf = 0, last = 0;
    let active = false;
    let resizeTimer = 0;

    const make = initial => {
      const r = rand(0.8, 3.2);
      return {
        x: rand(0, w),
        y: initial ? rand(0, h) : -r * 2,
        r,
        vy: 0.35 + r * 0.28 + rand(0, 0.3),
        amp: rand(0.2, 0.8),
        ph: rand(0, 6.28),
        fq: rand(0.4, 1.2),
        a: rand(0.35, 0.9)
      };
    };

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const density = mobileMq.matches ? 20000 : 11000;
      const target  = Math.round(Math.min(160, Math.max(36, (w * h) / density)));
      while (flakes.length < target) flakes.push(make(true));
      flakes.length = Math.min(flakes.length, target);

      flakes.forEach(f => {
        if (f.x > w) f.x = rand(0, w);
        if (f.y > h) f.y = rand(0, h);
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      for (const f of flakes) {
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function frame(t) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((t - last) / 16.67 || 1, 3);
      last = t;

      for (const f of flakes) {
        f.ph += f.fq * 0.02 * dt;
        f.x  += (Math.sin(f.ph) * f.amp + 0.12) * dt;
        f.y  += f.vy * dt;

        if (f.y > h + f.r)      Object.assign(f, make(false));
        else if (f.x > w + 10)  f.x = -10;
        else if (f.x < -10)     f.x = w + 10;
      }
      draw();
    }

    function loop() {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!active) return;
      if (reduceMotionMq.matches) { draw(); return; }  // ثلج ثابت بس
      if (document.hidden) return;                     // وقف لما التاب مخفي
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    return {
      start() {
        if (active) return;
        active = true;
        size();
        draw();
        loop();
      },
      stop() {
        active = false;
        cancelAnimationFrame(raf);
        raf = 0;
        ctx.clearRect(0, 0, w, h);
      },
      refresh: loop,
      resize() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          if (!active) return;
          size();
          if (reduceMotionMq.matches || !raf) draw();
        }, 150);
      }
    };
  })();

  const xmasBtn = $('#xmasToggle');

  function applyChristmas(on, persist) {
    root.dataset.christmas = on ? 'on' : 'off';
    xmasBtn.setAttribute('aria-checked', String(on));
    if (on) snow.start(); else snow.stop();
    if (persist) storageSet(CONFIG.storageKey, on ? 'on' : 'off');
  }

  function initChristmas() {
    const saved = storageGet(CONFIG.storageKey);
    applyChristmas(saved === null ? true : saved === 'on', false); // شغّال افتراضياً للزائر الجديد

    xmasBtn.addEventListener('click', () => applyChristmas(root.dataset.christmas !== 'on', true));
    document.addEventListener('visibilitychange', snow.refresh);
    window.addEventListener('resize', snow.resize);
    onMediaChange(reduceMotionMq, snow.refresh);
  }


  /* =========================================================
     8. OVERLAYS — معرض الصور + نافذة Web Made
     ========================================================= */
  const lightbox  = $('#lightbox');
  const lbStage   = $('#lbStage');
  const lbCaption = $('#lbCaption');
  const lbCount   = $('#lbCount');
  const modal     = $('#webMade');
  const wmIg      = $('#wmIg');
  const wmHint    = $('#wmHint');

  let activeOverlay = null;   // 'lightbox' | 'modal' | null
  let lastFocus = null;
  let lbIndex = 0;
  let savedScrollY = 0;
  let locked = false;

  /* ---- 8.1 قفل التمرير ---- */
  function lockScroll() {
    if (locked) return;
    savedScrollY = window.scrollY;
    document.body.style.top = `-${savedScrollY}px`;
    document.body.classList.add('is-locked');
    locked = true;
  }

  function unlockScroll() {
    if (!locked) return;
    document.body.classList.remove('is-locked');
    document.body.style.top = '';
    window.scrollTo({ top: savedScrollY, left: 0, behavior: 'instant' });
    locked = false;
  }

  /* ---- 8.2 فتح وقفل النوافذ ---- */
  const overlayEl = name => (name === 'lightbox' ? lightbox : modal);

  function setOverlayState(el, open) {
    el.classList.toggle('open', open);
    el.inert = !open;
    el.setAttribute('aria-hidden', String(!open));
  }

  function closeOverlay(restore = true) {
    if (!activeOverlay) return;
    setOverlayState(overlayEl(activeOverlay), false);
    activeOverlay = null;

    if (restore) {
      unlockScroll();
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    }
  }

  function openOverlay(name, focusEl) {
    if (activeOverlay && activeOverlay !== name) closeOverlay(false); // مفيش نافذتين مع بعض
    if (!activeOverlay) lastFocus = document.activeElement;

    closeNav();
    lockScroll();
    activeOverlay = name;
    setOverlayState(overlayEl(name), true);
    requestAnimationFrame(() => focusEl && focusEl.focus({ preventScroll: true }));
  }

  /* ---- 8.3 المعرض ---- */
  function showSlide(i) {
    const n = GALLERY.length;
    lbIndex = (i + n) % n;
    const g = GALLERY[lbIndex];

    lbStage.textContent = '';
    lbStage.dataset.room = String(g.room);

    if (loadedAssets.has(g.key)) {
      lbStage.className = 'lb-stage';
      const img = new Image();
      img.src = ASSETS[g.key];
      img.alt = g.title;
      lbStage.appendChild(img);
    } else {
      lbStage.className = 'lb-stage ph';
      const inner = makeEl('span', 'ph-inner');
      inner.append(
        makeEl('span', 'ph-tag', `IMAGE SLOT ${lbIndex + 1}`),
        makeEl('span', 'ph-title', g.title),
        makeEl('code', 'ph-path', ASSETS[g.key])
      );
      lbStage.appendChild(inner);
    }

    lbCaption.textContent = g.title;
    lbCount.textContent = `${lbIndex + 1} / ${n}`;
  }

  const openLightbox = i => {
    showSlide(i);
    openOverlay('lightbox', $('#lbClose'));
  };

  /* ---- 8.4 نافذة Web Made ---- */
  const openModal = () => openOverlay('modal', $('#wmClose'));

  /* ---- 8.5 الأحداث ---- */
  function trapFocus(e) {
    const box = overlayEl(activeOverlay);
    const focusable = $$('button, a[href], [tabindex]:not([tabindex="-1"])', box)
      .filter(el => (!el.disabled && el.offsetParent !== null) || el === document.activeElement);
    if (!focusable.length) return;

    const first = focusable[0];
    const lastEl = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      lastEl.focus();
    } else if (!e.shiftKey && document.activeElement === lastEl) {
      e.preventDefault();
      first.focus();
    }
  }

  function initOverlays() {
    /* المعرض */
    $$('.shot[data-gallery]').forEach(btn =>
      btn.addEventListener('click', () => openLightbox(Number(btn.dataset.gallery)))
    );
    $('#lbClose').addEventListener('click', () => closeOverlay());
    $('#lbPrev').addEventListener('click', () => showSlide(lbIndex - 1));
    $('#lbNext').addEventListener('click', () => showSlide(lbIndex + 1));

    // الضغط برّه الصورة والأزرار بيقفل
    lightbox.addEventListener('click', e => {
      if (!e.target.closest('.lb-stage, .lb-btn, #lbCaption')) closeOverlay();
    });

    // السحب باللمس (RTL: السحب لليمين = الصورة اللي بعدها)
    let touchX = 0;
    lbStage.addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lbStage.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) showSlide(lbIndex + (dx > 0 ? 1 : -1));
    }, { passive: true });

    /* نافذة Web Made */
    $$('[data-open-modal]').forEach(b => b.addEventListener('click', openModal));
    $('#wmClose').addEventListener('click', () => closeOverlay());
    modal.addEventListener('click', e => { if (e.target === modal) closeOverlay(); });

    if (CONFIG.naderInstagram) {
      wmIg.href = CONFIG.naderInstagram;
      wmIg.target = '_blank';
      wmIg.rel = 'noopener noreferrer';
      wmIg.removeAttribute('aria-disabled');
      wmHint.hidden = true;
    } else {
      wmIg.addEventListener('click', e => e.preventDefault());
    }

    /* الكيبورد */
    document.addEventListener('keydown', e => {
      if (!activeOverlay) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeOverlay();
        return;
      }

      if (activeOverlay === 'lightbox') {
        // RTL: السهم الشمال = التالي، السهم اليمين = السابق
        if (e.key === 'ArrowLeft')  { e.preventDefault(); showSlide(lbIndex + 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); showSlide(lbIndex - 1); }
      }

      if (e.key === 'Tab') trapFocus(e);
    });
  }


  /* =========================================================
     9. NAVIGATION — القائمة العلوية والتمرير السلس
     ========================================================= */
  const nav    = $('#nav');
  const burger = $('#navBurger');

  function closeNav() {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'فتح القائمة');
  }

  function initNav() {
    /* لون الشريط بعد التمرير */
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        nav.classList.toggle('scrolled', window.scrollY > 24);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* زر القائمة (موبايل) */
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) closeNav();
    });
    document.addEventListener('click', e => {
      if (nav.classList.contains('open') && !e.target.closest('#nav')) closeNav();
    });

    /* التمرير السلس لأي رابط داخلي */
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;

      const id = a.getAttribute('href').slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      closeNav();
      target.scrollIntoView({ behavior: reduceMotionMq.matches ? 'auto' : 'smooth', block: 'start' });
      try { history.replaceState(null, '', `#${id}`); } catch (_) { /* قيود file:// */ }
    });

    /* تمييز القسم الحالي في القائمة */
    if (!('IntersectionObserver' in window)) return;

    const links = $$('.nav-links a[data-nav]');
    const sections = ['home', 'menu', 'gaming', 'about', 'contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);

    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(l => {
          const on = l.getAttribute('href') === `#${en.target.id}`;
          l.classList.toggle('active', on);
          if (on) l.setAttribute('aria-current', 'true');
          else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => io.observe(s));
  }


  /* =========================================================
     10. SCROLL REVEAL + SOCIAL — الظهور عند التمرير والسوشيال
     ========================================================= */
  function initReveal() {
    const els = $$('.reveal');

    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    els.forEach(el => io.observe(el));
  }

  function initSocial() {
    $$('[data-social]').forEach(a => {
      const url = CONFIG.social[a.dataset.social];
      if (!url) return;
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.removeAttribute('aria-disabled');
      a.removeAttribute('title');
    });
  }



  /* =========================================================
     11. PAD CURSOR — ماوس دراع البلايستيشن
     ========================================================= */
  function initPadCursor() {
    // بس على الأجهزة اللي فيها ماوس حقيقي
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const NS = 'http://www.w3.org/2000/svg';
    const CLICKABLE = 'a, button, [role="button"], summary, label, .shot, .cat-head';
    const PURPLE    = '.room-purple, .txt-purple';
    const TEXTFIELD = 'input, textarea, select';

    /* ---- الدراع ---- */
    const pad = document.createElement('div');
    pad.className = 'pad-cursor';
    pad.setAttribute('aria-hidden', 'true');
    pad.innerHTML =
      '<div class="pc-inner">' +
        '<svg viewBox="6 22 228 126">' +
          '<path class="pc-body" d="M70 28H170C196 28 212 50 222 90 230 122 226 142 208 142 192 142 186 124 170 112H70C54 124 48 142 32 142 14 142 10 122 18 90 28 50 44 28 70 28Z"/>' +
          '<rect class="pc-part" x="104" y="42" width="32" height="16" rx="6"/>' +
          '<path class="pc-part" d="M57 52h10v12h12v10H67v12H57V74H45V64h12z"/>' +
          '<circle class="pc-btn b1" cx="178" cy="54" r="8"/>' +
          '<circle class="pc-btn b2" cx="178" cy="86" r="8"/>' +
          '<circle class="pc-btn b3" cx="162" cy="70" r="8"/>' +
          '<circle class="pc-btn b4" cx="194" cy="70" r="8"/>' +
          '<circle class="pc-stick s1" cx="96"  cy="92" r="12"/>' +
          '<circle class="pc-stick s2" cx="144" cy="92" r="12"/>' +
        '</svg>' +
      '</div>';

    document.body.appendChild(pad);
    root.classList.add('has-pad-cursor');

    /* ---- الحالة ---- */
    const calm = reduceMotionMq.matches;
    let mx = innerWidth / 2, my = innerHeight / 2;   // الماوس الحقيقي
    let px = mx, py = my;                            // الدراع (بيلحق بنعومة)
    let tilt = 0;
    let running = false;
    let seen = false;

    const setState = (cls, on) => pad.classList.toggle(cls, on);

    function updateTarget(el) {
      if (!el || !el.closest) return;
      setState('hide',   !!el.closest(TEXTFIELD));
      setState('hover',  !!el.closest(CLICKABLE));
      setState('purple', !!el.closest(PURPLE));
    }

    /* ---- الحركة ---- */
    function frame() {
      const k  = calm ? 1 : 0.48;
      const dx = mx - px;
      const dy = my - py;

      px += dx * k;
      py += dy * k;

      const wantTilt = calm ? 0 : Math.max(-22, Math.min(22, dx * 0.9));
      tilt += (wantTilt - tilt) * 0.2;

      pad.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      pad.style.setProperty('--tilt', `${tilt.toFixed(2)}deg`);

      const settled = Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1 && Math.abs(tilt) < 0.05;
      if (settled) { running = false; return; }
      requestAnimationFrame(frame);
    }

    function kick() {
      if (running) return;
      running = true;
      requestAnimationFrame(frame);
    }

    /* ---- الأحداث ---- */
    window.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX;
      my = e.clientY;

      if (!seen) {            // أول حركة: الدراع يظهر مكان الماوس مباشرة
        seen = true;
        px = mx; py = my;
        pad.style.transform = `translate3d(${px}px, ${py}px, 0)`;
        pad.classList.add('show');
      }
      kick();
    }, { passive: true });

    document.addEventListener('pointerover', e => updateTarget(e.target));

    // لو الصفحة اتحركت من غير ما الماوس يتحرك، نحدّث الحالة
    let scrollTick = false;
    window.addEventListener('scroll', () => {
      if (scrollTick || !seen) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        updateTarget(document.elementFromPoint(mx, my));
        scrollTick = false;
      });
    }, { passive: true });

    window.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      pad.classList.add('down');
      if (calm) return;
      // wrap بيحدد المكان، والموجة جواه بتكبر بـ scale من مركزها
      const wrap = document.createElement('div');
      wrap.className = 'pad-ripple-wrap';
      wrap.style.left = e.clientX + 'px';
      wrap.style.top  = e.clientY + 'px';

      const r = document.createElement('div');
      r.className = 'pad-ripple';
      r.style.setProperty('--glow', pad.classList.contains('purple') ? '160, 32, 240' : '47, 123, 255');

      wrap.appendChild(r);
      document.body.appendChild(wrap);
      r.addEventListener('animationend', () => wrap.remove());
    });

    window.addEventListener('pointerup', () => pad.classList.remove('down'));
    window.addEventListener('blur',      () => pad.classList.remove('down'));

    // خروج الماوس من الصفحة
    document.documentElement.addEventListener('mouseleave', () => {
      pad.classList.remove('show', 'down');
    });
    document.documentElement.addEventListener('mouseenter', () => {
      if (!seen) return;
      pad.classList.add('show');
    });
  }


  /* =========================================================
     CONTACT POPUP — اتصال وواتساب
     ========================================================= */
  function initContactPopup() {
    const trigger = $('#openContact');
    const overlay = $('#contactPopup');
    const closeBtn = $('#closeContactPopup');
    const callLink = $('#contactCallLink');
    const whatsappLink = $('#contactWhatsappLink');

    if (!trigger || !overlay || !closeBtn || !callLink || !whatsappLink) return;

    const phoneInternational = '201030650783';
    const phoneCall = '+201030650783';
    const message = encodeURIComponent('أهلاً أركان كافيه، حابب أستفسر عن الخدمة.');

    callLink.href = `tel:${phoneCall}`;
    whatsappLink.href = `https://wa.me/${phoneInternational}?text=${message}`;

    let previousFocus = null;

    function openPopup() {
      previousFocus = document.activeElement;
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      overlay.removeAttribute('inert');
      root.classList.add('contact-popup-open');
      closeBtn.focus();
    }

    function closePopup() {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.setAttribute('inert', '');
      root.classList.remove('contact-popup-open');
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    }

    trigger.addEventListener('click', openPopup);
    closeBtn.addEventListener('click', closePopup);

    overlay.addEventListener('click', event => {
      if (event.target === overlay) closePopup();
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && overlay.classList.contains('is-open')) {
        closePopup();
      }
    });
  }

  /* =========================================================
     12. INIT — التشغيل
     ========================================================= */
  initChristmas();
  initAssets();
  initMenu();
  initOverlays();
  initNav();
  initReveal();
  initSocial();
  initPadCursor();
  initContactPopup();
})();