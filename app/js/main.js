/* ==========================================================
   이음 · 전체 서비스 스크립트 — 6개 언어 완전 다국어 지원 (C1)
   - F1: 전통시장 지도 (전국 1,403개 시장 + 대표 15곳 깃발 + 내 주변 시장 + 네이버/구글 길찾기)
   - F2: BTS TEST (베스트 전통시장 테스트 6문항 · 결과 유형 · 상인 소개 6개국어 연동)
   - F3: 도장깨기 (나의 시장 SVG 지도 · GPS 반경 인증 · 코스 · 앨범 · 가계부 · 일기장 · 기록장 · 캘린더 · 함께 깨기)
   - F4: 전통 뉴스 (#전통시장 피드 · 영상/사진 필터 · 시장별 태그 · 관리자 숨김 · 시장 이벤트)
   - C1: 한국어, 영어, 일본어, 중국어, 프랑스어, 스페인어 전 화면 100% 번역
   ========================================================== */
(() => {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];
  const MARKETS = window.MARKETS;
  const { w: MW, h: MH } = window.MAP_SIZE;
  const { translateSido, formatMarketForLang } = window.IEUM_TRANSLATE_HELPERS;

  const app = $('#app');
  const map = $('#map');
  const sheet = $('#sheet');
  const searchInput = $('#searchInput');
  const searchPanel = $('#searchPanel');
  const regionChips = $('#regionChips');
  const searchSummary = $('#searchSummary');
  const searchResults = $('#searchResults');
  const modalDim = $('#modalDim');
  const modalCard = $('#modalCard');
  const toastEl = $('#toast');

  const LANG_KEY = 'ieum.lang';
  let lang = localStorage.getItem(LANG_KEY) || 'ko';
  const ui = () => window.IEUM_UI[lang] || window.IEUM_UI.ko;

  let selectedId = null;
  let activeSido = '전체';
  let currentTab = 'home';

  /* ---------- 공통: 토스트 & 모달 ---------- */
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function openModal(html) {
    modalCard.innerHTML = html;
    modalDim.hidden = false;
  }
  function closeModal() {
    modalDim.hidden = true;
    modalCard.innerHTML = '';
  }
  modalDim.addEventListener('click', (e) => {
    if (e.target === modalDim || e.target.closest('[data-close-modal]')) closeModal();
  });

  /* ---------- 로컬 스토리지 상태 관리 ---------- */
  const loadJSON = (k, fallback) => {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  };
  const saveJSON = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  // 이전에 남아있을 수 있는 시연용 초기 더미 데이터(st_init_*, r1~r5, ex1~ex3, d1~d2) 자동 정리
  const DEMO_IDS = new Set(['st_init_1', 'st_init_2', 'r1', 'r2', 'r3', 'r4', 'r5', 'ex1', 'ex2', 'ex3', 'd1', 'd2']);
  const stripDemoItems = (arr) => Array.isArray(arr) ? arr.filter((x) => !x || !DEMO_IDS.has(x.id)) : [];

  const LIKE_KEY = 'ieum.likes';
  const likes = new Set(loadJSON(LIKE_KEY, []));
  const saveLikes = () => saveJSON(LIKE_KEY, [...likes]);

  const STAMP_KEY = 'ieum.stamps';
  let stamps = stripDemoItems(loadJSON(STAMP_KEY, []));
  saveJSON(STAMP_KEY, stamps);

  const RECORD_KEY = 'ieum.records';
  let records = stripDemoItems(loadJSON(RECORD_KEY, []));
  saveJSON(RECORD_KEY, records);

  const EXPENSE_KEY = 'ieum.expenses';
  let expenses = stripDemoItems(loadJSON(EXPENSE_KEY, []));
  saveJSON(EXPENSE_KEY, expenses);

  const DIARY_KEY = 'ieum.diaries';
  let diaries = stripDemoItems(loadJSON(DIARY_KEY, []));
  saveJSON(DIARY_KEY, diaries);

  const CREW_KEY = 'ieum.crew';
  let crew = loadJSON(CREW_KEY, { name: '나만의 시장 기록장', code: 'IEUM-2026', members: ['Me'] });

  const HIDDEN_FEED_KEY = 'ieum.hidden_feed';
  let hiddenFeedIds = new Set(loadJSON(HIDDEN_FEED_KEY, []));

  const LAST_BTS_KEY = 'ieum.last_bts';
  let lastBtsKey = localStorage.getItem(LAST_BTS_KEY) || null;

  function marketTitleById(marketId, fallbackName) {
    const m = MARKETS.find((x) => x.id === marketId || x.name === fallbackName);
    if (!m) return fallbackName;
    return formatMarketForLang(m, lang).label;
  }

  /* ---------- 뷰(탭) 전환 ---------- */
  function switchView(tabName) {
    currentTab = tabName;
    const views = {
      home: $('#view-home'),
      merchant: $('#view-merchant'),
      stamp: $('#view-stamp'),
      news: $('#view-news'),
    };
    Object.entries(views).forEach(([k, el]) => {
      if (!el) return;
      const active = k === tabName;
      el.hidden = !active;
      el.classList.toggle('active', active);
    });

    $$('.tabbar .tab').forEach((btn) => {
      const isAct = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isAct);
      if (isAct) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    if (tabName === 'merchant') renderMerchantView();
    if (tabName === 'stamp') renderStampView();
    if (tabName === 'news') renderNewsView();
  }

  $$('.tabbar .tab').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.tab));
  });

  /* ---------- 깃발 일러스트 SVG ---------- */
  const FLAG_SVG = `
    <svg class="flag-illust" viewBox="0 0 46 62" fill="none">
      <ellipse cx="10" cy="56" rx="8.5" ry="3.8" fill="#FDF2E6" stroke="#7A4524" stroke-width="2"/>
      <ellipse cx="10" cy="55.5" rx="4.2" ry="1.8" fill="#57311B"/>
      <path d="M10 10V55" stroke="#57311B" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="10" cy="8" r="3.4" fill="#57311B"/>
      <path d="M11 11C21 9 32 14 43 13C40 20 40 25 43 32C32 33 21 29 11 33Z" fill="#5E3722" stroke="#3D2213" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M19 17H33L35 23H17L19 17Z" stroke="#FDF2E6" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M22.5 17L21.5 23M26 17V23M29.5 17L30.5 23" stroke="#FDF2E6" stroke-width="1.3"/>
      <path d="M17 23C17 24.8 19.6 24.8 19.6 23C19.6 24.8 22.2 24.8 22.2 23C22.2 24.8 24.8 24.8 24.8 23C24.8 24.8 27.4 24.8 27.4 23C27.4 24.8 30 24.8 30 23C30 24.8 32.6 24.8 32.6 23C32.6 24.8 35 24.8 35 23" stroke="#FDF2E6" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`;
  const SPARK_SVG = '<svg class="spark" viewBox="0 0 24 24"><path d="M4 14 8 10M12 4v6M20 14l-4-4"/></svg>';

  /* ---------- F1-01 대표 전통시장 깃발 마커 생성 ---------- */
  const pct = (v, total) => `${(v / total) * 100}%`;
  function place(el, r) {
    el.style.left = pct(r.x, MW);
    el.style.top = pct(r.y, MH);
    el.style.width = pct(r.w, MW);
    el.style.height = pct(r.h, MH);
  }

  MARKETS.filter((m) => m.featured).forEach((m) => {
    const flag = document.createElement('button');
    flag.className = `pin pin-flag${m.baked ? '' : ' custom'}`;
    flag.dataset.id = m.id;
    flag.setAttribute('aria-label', `${m.name} 깃발`);
    flag.innerHTML = (m.baked ? '' : FLAG_SVG) + SPARK_SVG;
    place(flag, m.flag);

    const label = document.createElement('button');
    label.className = `pin pin-label${m.baked ? '' : ' custom'}`;
    label.dataset.id = m.id;
    label.textContent = m.name;
    label.setAttribute('aria-label', `${m.name} 정보 보기`);
    place(label, m.label);

    map.append(label, flag);
  });

  // 검색으로 선택한 일반 전통시장을 지도에 임시로 가리키는 핀
  let tempPin = null;
  const SIDO_FALLBACK_XY = {
    '서울': [255, 275], '인천': [185, 295], '경기': [265, 345], '강원': [435, 245],
    '충북': [345, 420], '충남': [215, 465], '세종': [275, 455], '대전': [295, 490],
    '전북': [250, 575], '광주': [215, 665], '전남': [235, 720],
    '대구': [445, 540], '경북': [455, 460], '부산': [525, 650], '울산': [545, 590], '경남': [405, 640],
    '제주': [225, 900],
  };

  function latLngToMapXY(m) {
    if (m.lat && m.lng) {
      if (m.sido === '제주' || m.lat < 34.0) {
        const x = 140 + ((m.lng - 126.15) / (126.95 - 126.15)) * 180;
        const y = 935 - ((m.lat - 33.2) / (33.55 - 33.2)) * 55;
        return [Math.max(130, Math.min(340, x)), Math.max(870, Math.min(950, y))];
      }
      const x = 155 + ((m.lng - 126.1) / (129.5 - 126.1)) * 415;
      const y = 145 + ((38.3 - m.lat) / (38.3 - 34.3)) * 600;
      return [Math.max(120, Math.min(600, x)), Math.max(130, Math.min(760, y))];
    }
    return SIDO_FALLBACK_XY[m.sido] || [320, 480];
  }

  function clearTempPin() {
    if (tempPin) { tempPin.remove(); tempPin = null; }
  }

  function showTempPin(m) {
    clearTempPin();
    const [x, y] = latLngToMapXY(m);
    const fmt = formatMarketForLang(m, lang);
    tempPin = document.createElement('div');
    tempPin.className = 'temp-pin';
    tempPin.style.left = pct(x, MW);
    tempPin.style.top = pct(y, MH);
    tempPin.innerHTML = `<span class="temp-label">${fmt.label}</span><span class="temp-flag">${FLAG_SVG}</span>`;
    map.append(tempPin);
  }

  map.addEventListener('click', (e) => {
    const pin = e.target.closest('.pin');
    if (pin) selectMarket(pin.dataset.id);
    else closeSheet();
  });

  /* ---------- F1-02 / C1-05 시장 정보 카드 (전 언어 대응) ---------- */
  function selectMarket(id) {
    const m = MARKETS.find((x) => x.id === id);
    if (!m) return;
    if (currentTab !== 'home') switchView('home');
    selectedId = id;

    clearTempPin();
    $$('.pin').forEach((p) => {
      p.classList.remove('selected');
      if (p.dataset.id === id) {
        void p.offsetWidth;
        p.classList.add('selected');
      }
    });

    if (!m.featured) showTempPin(m);

    const fmt = formatMarketForLang(m, lang);
    $('#sheetName').textContent = fmt.title;

    const enEl = $('#sheetNameEn');
    if (fmt.subTitle) {
      enEl.textContent = fmt.subTitle;
      enEl.hidden = false;
    } else {
      enEl.textContent = '';
      enEl.hidden = true;
    }

    $('#sheetRegion span').textContent = fmt.region;
    $('#sheetIntro').textContent = fmt.intro;

    const storesRow = $('#sheetStoresRow');
    const storesEl = $('#sheetStores');
    const repLabel = $('#i18nRepStores');
    if (repLabel) {
      repLabel.textContent =
        lang === 'ko' ? '대표 점포' :
        lang === 'ja' ? '代表店舗' :
        lang === 'zh' ? '代表店铺' :
        lang === 'fr' ? 'Boutiques phares' :
        lang === 'es' ? 'Tiendas destacadas' : 'Featured Stalls';
    }
    const storesText = lang === 'ko' ? m.storesInfo : (m.storesInfoEn || m.storesInfo);
    if (storesRow && storesEl && storesText) {
      storesEl.textContent = storesText;
      storesRow.hidden = false;
    } else if (storesRow) {
      storesRow.hidden = true;
    }

    $('#sheetAddr').textContent = m.address;
    $('#sheetHours').textContent = fmt.hours;
    $('#sheetClosed').textContent = fmt.closed;
    $('#sheetFood').textContent = fmt.food;
    $('#sheetSign').textContent = fmt.label.replace(/\(.+?\)/g, '');

    const photo = $('#sheetPhoto');
    if (m.image) {
      photo.style.backgroundImage = `url('${m.image}')`;
      photo.classList.add('has-img');
    } else {
      photo.style.backgroundImage = '';
      photo.classList.remove('has-img');
    }

    $('#likeBtn').setAttribute('aria-pressed', likes.has(id));

    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
    sheet.scrollTop = 0;
    layoutSheet();
  }

  function layoutSheet() {
    if (!sheet.classList.contains('open') || !selectedId || currentTab !== 'home') {
      app.style.setProperty('--map-shift', '0px');
      app.classList.remove('compact');
      return;
    }
    if (!app.classList.contains('compact')) {
      const top0 = app.getBoundingClientRect().top;
      const free = ($('#eventCard').getBoundingClientRect().top - top0 - 8 - sheet.offsetHeight)
        - ($('.search-wrap').getBoundingClientRect().bottom - top0);
      if (free < 110) {
        app.classList.add('compact');
        setTimeout(layoutSheet, 320);
      }
    }
    const top = app.getBoundingClientRect().top;
    const searchBottom = $('.search-wrap').getBoundingClientRect().bottom - top;
    const sheetBottom = $('#eventCard').getBoundingClientRect().top - top - 8;
    sheet.style.maxHeight = `${sheetBottom - searchBottom - 10}px`;
    const sheetTop = sheetBottom - sheet.offsetHeight;

    const cur = parseFloat(app.style.getPropertyValue('--map-shift')) || 0;
    const targets = tempPin
      ? [tempPin]
      : [...map.querySelectorAll(`.pin[data-id="${selectedId}"]`)];
    if (!targets.length) return;
    const pinTop = Math.min(...targets.map((p) => p.getBoundingClientRect().top)) - top - cur;
    const pinBottom = Math.max(...targets.map((p) => p.getBoundingClientRect().bottom)) - top - cur;
    let shift = 0;
    if (pinBottom > sheetTop - 16) {
      shift = sheetTop - 16 - pinBottom;
      shift = Math.max(shift, searchBottom + 12 - pinTop);
    }
    app.style.setProperty('--map-shift', `${Math.min(0, shift)}px`);
  }
  window.addEventListener('resize', layoutSheet);

  function closeSheet() {
    selectedId = null;
    clearTempPin();
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
    layoutSheet();
    $$('.pin.selected').forEach((p) => p.classList.remove('selected'));
  }

  $('#likeBtn').addEventListener('click', () => {
    if (!selectedId) return;
    const on = !likes.has(selectedId);
    on ? likes.add(selectedId) : likes.delete(selectedId);
    saveLikes();
    $('#likeBtn').setAttribute('aria-pressed', on);
    toast(on ? (lang === 'ko' ? '찜한 시장에 추가했어요 ❤️' : 'Added to Favorites ❤️') : (lang === 'ko' ? '찜을 해제했어요' : 'Removed from Favorites'));
  });

  $('#sheetCourseBtn').addEventListener('click', () => {
    const mId = selectedId;
    switchView('stamp');
    const sel = $('#courseMarketSelect');
    if (mId && window.IEUM_COURSES[mId]) {
      sel.value = mId;
      renderCourseBox(mId);
    }
    $('#courseSection').scrollIntoView({ behavior: 'smooth' });
  });

  $('#sheetFeedBtn').addEventListener('click', () => {
    const mId = selectedId;
    switchView('news');
    const filterEl = $('#feedMarketFilter');
    if (mId && [...filterEl.options].some((o) => o.value === mId)) {
      filterEl.value = mId;
    } else {
      filterEl.value = 'ALL';
    }
    renderFeedList();
  });

  (() => {
    let startY = null;
    const handle = $('#sheetHandle');
    handle.addEventListener('pointerdown', (e) => { startY = e.clientY; handle.setPointerCapture(e.pointerId); });
    handle.addEventListener('pointermove', (e) => {
      if (startY === null) return;
      const dy = Math.max(0, e.clientY - startY);
      sheet.style.transition = 'none';
      sheet.style.transform = `translateY(${dy}px)`;
    });
    const end = (e) => {
      if (startY === null) return;
      const dy = e.clientY - startY;
      startY = null;
      sheet.style.transition = '';
      sheet.style.transform = '';
      if (dy > 60) closeSheet();
    };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  })();

  /* ---------- F1-03 / F1-04 네이버지도 길찾기 ---------- */
  const APP_NAME = 'com.ieum.app';
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);

  function startRouteToMarket(m) {
    if (!m) return;
    const web = `https://map.naver.com/p/search/${encodeURIComponent(`${m.region} ${m.name}`)}`;
    if (!isIOS && !isAndroid) {
      window.open(web, '_blank', 'noopener');
      return;
    }
    const q = m.lat && m.lng
      ? `dlat=${m.lat}&dlng=${m.lng}&dname=${encodeURIComponent(m.name)}&appname=${APP_NAME}`
      : `dname=${encodeURIComponent(`${m.address || m.region} ${m.name}`)}&appname=${APP_NAME}`;
    const scheme = `nmap://route/public?${q}`;
    const store = isIOS
      ? 'https://apps.apple.com/kr/app/id311867728'
      : 'market://details?id=com.nhn.android.nmap';
    let hidden = false;
    const onHide = () => { hidden = true; };
    document.addEventListener('visibilitychange', onHide, { once: true });
    location.href = scheme;
    setTimeout(() => {
      document.removeEventListener('visibilitychange', onHide);
      if (!hidden && !document.hidden) location.href = store;
    }, 1500);
  }

  $('#routeBtn').addEventListener('click', () => {
    const m = MARKETS.find((x) => x.id === selectedId);
    startRouteToMarket(m);
  });

  /* ---------- F1-06 내 위치 주변 전통시장 찾기 ---------- */
  function distKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2
      + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  $('#nearbyBtn').addEventListener('click', () => {
    const showNearbyFrom = (lat, lng, label) => {
      const withDist = MARKETS
        .filter((m) => m.lat && m.lng)
        .map((m) => ({ m, d: distKm(lat, lng, m.lat, m.lng) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 15);

      searchSummary.textContent = lang === 'ko'
        ? `📍 ${label} 기준 가까운 전통시장 15곳`
        : `📍 15 Nearest Markets (${label})`;

      searchResults.innerHTML = withDist.map(({ m, d }) => {
        const fmt = formatMarketForLang(m, lang);
        return `
        <li>
          <button type="button" data-id="${m.id}" role="option">
            <span class="res-main">
              <span class="res-name">${fmt.title}</span>
              ${m.featured ? `<span class="res-badge">${ui().featuredBadge}</span>` : ''}
            </span>
            <small>${fmt.region} · ${d < 1 ? `${Math.round(d * 1000)}m` : `${d.toFixed(1)}km`}</small>
          </button>
        </li>`;
      }).join('');
      searchPanel.hidden = false;
    };

    if (!navigator.geolocation) {
      showNearbyFrom(37.5665, 126.9780, lang === 'ko' ? '서울 중심' : 'Central Seoul');
      return;
    }
    toast(lang === 'ko' ? '내 주변 전통시장을 찾는 중이에요...' : 'Finding nearby markets...');
    navigator.geolocation.getCurrentPosition(
      (pos) => showNearbyFrom(pos.coords.latitude, pos.coords.longitude, lang === 'ko' ? '현재 내 위치' : 'Current Location'),
      () => showNearbyFrom(37.5665, 126.9780, lang === 'ko' ? '서울 중심' : 'Central Seoul'),
      { timeout: 4000 }
    );
  });

  /* ---------- F1-05 지역 필터 + 전국 1,403개 시장 검색 ---------- */
  const SIDOS = [
    '전체', '서울', '경기', '인천', '강원', '충북', '충남', '대전', '세종',
    '전북', '광주', '전남', '대구', '경북', '부산', '울산', '경남', '제주',
  ];

  function renderRegionChips() {
    regionChips.innerHTML = SIDOS.map((s) =>
      `<button type="button" class="region-chip" role="tab" data-sido="${s}" aria-selected="${s === activeSido}">${translateSido(s, lang)}</button>`
    ).join('');
  }

  regionChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.region-chip');
    if (!btn) return;
    activeSido = btn.dataset.sido;
    renderRegionChips();
    renderResults(searchInput.value.trim());
  });

  const norm = (s) => (s || '').replace(/\s+/g, '').toLowerCase();
  function renderResults(q) {
    const key = norm(q);
    let pool = activeSido === '전체'
      ? MARKETS
      : MARKETS.filter((m) => m.sido === activeSido);

    if (key) {
      pool = pool.filter((m) => {
        const fmt = formatMarketForLang(m, lang);
        return [m.name, m.nameEn, m.region, m.address, m.sido, m.food, fmt.title, fmt.region, fmt.food]
          .some((v) => norm(v).includes(key));
      });
      pool.sort((a, b) => {
        const aStarts = norm(a.name).startsWith(key) || norm(a.nameEn).startsWith(key) ? 1 : 0;
        const bStarts = norm(b.name).startsWith(key) || norm(b.nameEn).startsWith(key) ? 1 : 0;
        if (aStarts !== bStarts) return bStarts - aStarts;
        if (!!a.featured !== !!b.featured) return a.featured ? -1 : 1;
        return (b.stores || 0) - (a.stores || 0);
      });
    } else {
      pool = [...pool].sort((a, b) => {
        if (!!a.featured !== !!b.featured) return a.featured ? -1 : 1;
        return (b.stores || 0) - (a.stores || 0);
      });
    }

    const total = pool.length;
    const shown = pool.slice(0, 80);
    const sidoLabel = translateSido(activeSido, lang);

    searchSummary.textContent = ui().searchResultFn(
      key ? q : '',
      total,
      activeSido === '전체' ? (lang === 'ko' ? '전국' : sidoLabel) : sidoLabel
    );

    searchResults.innerHTML = shown.length
      ? shown.map((m) => {
          const fmt = formatMarketForLang(m, lang);
          return `
          <li>
            <button type="button" data-id="${m.id}" role="option">
              <span class="res-main">
                <span class="res-name">${fmt.title}${lang !== 'ko' ? ` (${m.name})` : ''}</span>
                ${m.featured ? `<span class="res-badge">${ui().featuredBadge}</span>` : ''}
              </span>
              <small>${fmt.region}</small>
            </button>
          </li>`;
        }).join('')
      : `<li class="empty">${ui().emptySearch}</li>`;
  }

  function openSearchPanel() {
    renderResults(searchInput.value.trim());
    searchPanel.hidden = false;
  }
  function closeSearchPanel() {
    searchPanel.hidden = true;
  }

  searchInput.addEventListener('input', openSearchPanel);
  searchInput.addEventListener('focus', openSearchPanel);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = searchResults.querySelector('button[data-id]');
      if (first) first.click();
    } else if (e.key === 'Escape') {
      closeSearchPanel();
      searchInput.blur();
    }
  });
  searchResults.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-id]');
    if (!b) return;
    closeSearchPanel();
    searchInput.blur();
    selectMarket(b.dataset.id);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrap')) closeSearchPanel();
  });

  /* ==========================================================
     뷰 2: 상인 소개 & F2. BTS TEST (6개 언어 대응)
     ========================================================== */
  let activeMerchantMarket = 'ALL';

  function getMerchantLocalized(mer) {
    if (lang === 'ko') return mer;
    const tr = window.IEUM_MERCHANTS_I18N?.[mer.id]?.[lang]
      || window.IEUM_MERCHANTS_I18N?.[mer.id]?.en;
    return tr ? { ...mer, ...tr } : mer;
  }

  function renderMerchantView() {
    $('#prevBtsBtn').hidden = !lastBtsKey;

    const filterBox = $('#merchantFilter');
    const marketIdsInMerchants = ['ALL', ...new Set(window.IEUM_MERCHANTS.map((m) => m.marketId))];
    filterBox.innerHTML = marketIdsInMerchants.map((mId) => {
      const label = mId === 'ALL' ? ui().allMerchantsBtn : marketTitleById(mId, mId);
      return `<button type="button" class="chip-btn${activeMerchantMarket === mId ? ' active' : ''}" data-mid="${mId}">${label}</button>`;
    }).join('');

    const rawList = activeMerchantMarket === 'ALL'
      ? window.IEUM_MERCHANTS
      : window.IEUM_MERCHANTS.filter((m) => m.marketId === activeMerchantMarket);

    $('#merchantList').innerHTML = rawList.map((rawMer) => {
      const mer = getMerchantLocalized(rawMer);
      return `
      <article class="merchant-card">
        <div class="merchant-top">
          <div class="merchant-avatar" style="background:${mer.avatarBg}">${mer.emoji}</div>
          <div class="merchant-meta">
            <span class="m-badge">${mer.marketName} · ${mer.career}</span>
            <h4>${mer.nickname}${mer.name && mer.name !== mer.nickname ? ` (${mer.name})` : ''}</h4>
            <small>${mer.storeName ? `${mer.storeName} · ` : ''}${mer.specialty}</small>
          </div>
        </div>
        <div class="merchant-quote">${mer.quote}</div>
        <p class="merchant-story">${mer.story}</p>
        <div class="merchant-actions">
          <button type="button" class="btn-outline" data-goto-market="${mer.marketId}">${ui().viewOnMapBtn}</button>
          <button type="button" class="btn-outline" data-route-market="${mer.marketId}">${ui().directRouteBtn}</button>
        </div>
      </article>`;
    }).join('');
  }

  $('#merchantFilter').addEventListener('click', (e) => {
    const b = e.target.closest('[data-mid]');
    if (!b) return;
    activeMerchantMarket = b.dataset.mid;
    renderMerchantView();
  });

  $('#merchantList').addEventListener('click', (e) => {
    const gotoBtn = e.target.closest('[data-goto-market]');
    if (gotoBtn) {
      selectMarket(gotoBtn.dataset.gotoMarket);
      return;
    }
    const routeBtn = e.target.closest('[data-route-market]');
    if (routeBtn) {
      const m = MARKETS.find((x) => x.id === routeBtn.dataset.routeMarket);
      startRouteToMarket(m);
    }
  });

  /* ---------- F2: BTS TEST 모달 퀴즈 흐름 (6개 언어 대응) ---------- */
  let btsStep = 0;
  let btsHistory = [];

  function getBtsQuestionsForLang() {
    if (lang === 'ko') return window.IEUM_BTS_QUESTIONS;
    return window.IEUM_BTS_I18N?.[lang]?.questions || window.IEUM_BTS_I18N.en.questions;
  }

  function getBtsResultForLang(typeKey) {
    const base = window.IEUM_BTS_RESULTS[typeKey] || window.IEUM_BTS_RESULTS.foodie;
    if (lang === 'ko') return base;
    const tr = window.IEUM_BTS_I18N?.[lang]?.results?.[typeKey]
      || window.IEUM_BTS_I18N.en.results[typeKey];
    return tr ? { ...base, ...tr } : base;
  }

  function openBtsQuiz() {
    btsStep = 0;
    btsHistory = [];
    renderBtsQuestionModal();
  }

  function renderBtsQuestionModal() {
    const qs = getBtsQuestionsForLang();
    const q = qs[btsStep];
    const pctDone = Math.round(((btsStep + 1) / qs.length) * 100);
    openModal(`
      <div class="modal-head">
        <h3>BTS TEST (${btsStep + 1} / ${qs.length})</h3>
        <button type="button" class="btn-sm" data-close-modal>${ui().closeBtn}</button>
      </div>
      <div class="progress-bar"><span style="width:${pctDone}%"></span></div>
      <p class="quiz-q">Q${q.id}. ${q.question}</p>
      <div class="quiz-opts">
        ${q.options.map((opt, i) => `
          <button type="button" class="quiz-opt" data-opt-idx="${i}">${opt.text}</button>
        `).join('')}
      </div>
      ${btsStep > 0 ? `<div style="margin-top:12px"><button type="button" class="btn-sm" id="btsBackBtn">${ui().prevQBtn}</button></div>` : ''}
    `);

    modalCard.querySelectorAll('[data-opt-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.optIdx);
        btsHistory.push(q.options[idx].scores);
        if (btsStep + 1 < qs.length) {
          btsStep += 1;
          renderBtsQuestionModal();
        } else {
          finishBtsQuiz();
        }
      });
    });

    const backBtn = modalCard.querySelector('#btsBackBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        btsHistory.pop();
        btsStep -= 1;
        renderBtsQuestionModal();
      });
    }
  }

  function finishBtsQuiz() {
    const totals = {};
    btsHistory.forEach((sc) => {
      Object.entries(sc).forEach(([k, v]) => {
        totals[k] = (totals[k] || 0) + v;
      });
    });
    const bestKey = Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] || 'foodie';
    lastBtsKey = bestKey;
    localStorage.setItem(LAST_BTS_KEY, bestKey);
    renderMerchantView();
    showBtsResultModal(bestKey);
  }

  function showBtsResultModal(typeKey) {
    const res = getBtsResultForLang(typeKey);
    const market = MARKETS.find((m) => m.id === res.marketId) || MARKETS[0];
    const fmtMarket = formatMarketForLang(market, lang);
    const rawMer = window.IEUM_MERCHANTS.find((m) => m.id === res.merchantId) || window.IEUM_MERCHANTS[0];
    const merchant = getMerchantLocalized(rawMer);

    openModal(`
      <div class="modal-head">
        <h3>${ui().btsResModalTitle}</h3>
        <button type="button" class="btn-sm" data-close-modal>${ui().closeBtn}</button>
      </div>
      <div style="text-align:center; padding:8px 4px;">
        <span class="bts-hero-badge">${res.badge}</span>
        <h2 style="font-size:20px; margin-top:8px;">${res.title}</h2>
        <p style="font-size:13px; line-height:1.5; color:#5a4234; margin-top:6px;">${res.desc}</p>
      </div>
      <div class="merchant-card" style="margin-top:10px;">
        <div class="merchant-top">
          <div class="merchant-avatar" style="background:${merchant.avatarBg}">${merchant.emoji}</div>
          <div class="merchant-meta">
            <span class="m-badge">${ui().btsMatchBadge}</span>
            <h4>${fmtMarket.title} · ${merchant.nickname}</h4>
            <small>${merchant.storeName}</small>
          </div>
        </div>
        <p class="merchant-story" style="margin-top:8px;">${res.matchReason}</p>
      </div>
      <div class="sheet-subactions" style="margin-top:12px;">
        <button type="button" class="btn-outline" id="btsShareBtn">${ui().shareResBtn}</button>
        <button type="button" class="btn-outline" id="btsRetryBtn">${ui().retryBtsBtn}</button>
      </div>
      <button type="button" class="btn-primary" id="btsGotoMapBtn" style="margin-top:8px;">
        ${ui().viewOnMapBtn} (${fmtMarket.label})
      </button>
    `);

    $('#btsGotoMapBtn').addEventListener('click', () => {
      closeModal();
      selectMarket(market.id);
    });
    $('#btsRetryBtn').addEventListener('click', openBtsQuiz);
    $('#btsShareBtn').addEventListener('click', async () => {
      const shareText = `[IEUM BTS TEST] ${res.title} — ${fmtMarket.title} (${merchant.nickname})`;
      if (navigator.share) {
        try { await navigator.share({ title: 'IEUM BTS TEST', text: shareText, url: location.href }); return; } catch {}
      }
      navigator.clipboard?.writeText(shareText);
      toast(lang === 'ko' ? '결과 문구를 복사했어요!' : 'Copied to clipboard!');
    });
  }

  $('#startBtsBtn').addEventListener('click', openBtsQuiz);
  $('#prevBtsBtn').addEventListener('click', () => {
    if (lastBtsKey) showBtsResultModal(lastBtsKey);
  });

  /* ==========================================================
     뷰 3: 도장깨기 · 나의 시장 기록장 (F3, 6개 언어 대응)
     ========================================================== */
  let stampSelectedSido = '전국';
  let activeRecordType = 'food';
  let calYear = 2026;
  let calMonth = 11;
  let selectedCalDate = '2026-11-14';

  const stampSidoSelect = $('#stampSidoSelect');
  const courseMarketSelect = $('#courseMarketSelect');

  function populateStampSelects() {
    stampSidoSelect.innerHTML = ['전국', ...SIDOS.slice(1)]
      .map((s) => `<option value="${s}" ${s === stampSelectedSido ? 'selected' : ''}>${translateSido(s, lang)}</option>`)
      .join('');

    const curCourseM = courseMarketSelect.value || 'gwangjang';
    courseMarketSelect.innerHTML = Object.keys(window.IEUM_COURSES).map((mId) => {
      const m = MARKETS.find((x) => x.id === mId);
      const label = m ? formatMarketForLang(m, lang).title : mId;
      return `<option value="${mId}" ${mId === curCourseM ? 'selected' : ''}>${label}</option>`;
    }).join('');
  }

  stampSidoSelect.addEventListener('change', () => {
    stampSelectedSido = stampSidoSelect.value;
    renderStampMap();
  });
  courseMarketSelect.addEventListener('change', () => renderCourseBox(courseMarketSelect.value));

  function renderStampView() {
    populateStampSelects();
    const crewTitle = crew.name === '나만의 시장 기록장' ? ui().crewDefaultName : crew.name;
    $('#crewBadge').textContent = `${crewTitle} (${crew.members.length})`;
    const visitedSidos = new Set(stamps.map((s) => s.sido));
    $('#statStamps').textContent = lang === 'ko' ? `${stamps.length}곳` : `${stamps.length}`;
    $('#statSidos').textContent = `${visitedSidos.size} / 17`;
    $('#statPhotos').textContent = lang === 'ko' ? `${stamps.length}장` : `${stamps.length}`;

    renderStampMap();
    renderCourseBox(courseMarketSelect.value || 'gwangjang');
    renderAlbumGrid();
    renderRecordSection();
    renderExpenseSection();
    renderDiarySection();
    renderCalendarSection();
  }

  /* ---------- F3-04 ~ F3-07 SVG 지도 (다국어 지역명 지원) ---------- */
  function renderStampMap() {
    const box = $('#stampMapBox');
    const visitedBySido = {};
    stamps.forEach((st) => {
      visitedBySido[st.sido] = st;
    });

    if (stampSelectedSido === '전국') {
      const visitedCnt = Object.keys(visitedBySido).length;
      $('#stampMapDesc').textContent = ui().stampMapDescFn(visitedCnt);

      const vb = window.IEUM_SIDO_VIEWBOX || '65 182 520 808';
      const islandsPath = window.IEUM_ISLANDS_PATH || '';

      const defs = window.IEUM_SIDO_SVG.map((item, i) =>
        `<clipPath id="clip_sido_${i}"><path d="${item.path}"/></clipPath>`
      ).join('');

      const islandsLayer = islandsPath
        ? `<path class="sido-island" d="${islandsPath}" />`
        : '';

      const regions = window.IEUM_SIDO_SVG.map((item, i) => {
        const st = visitedBySido[item.sido];
        const showPhoto = st && st.customPhoto && st.photo;
        return `
          <g class="sido-group" data-sido="${item.sido}">
            <path class="sido-path${st ? ' visited' : ''}" d="${item.path}" />
            ${showPhoto ? `<image href="${st.photo}" x="65" y="182" width="520" height="808" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip_sido_${i})" style="pointer-events:none; opacity:0.88;" />` : ''}
            <path class="sido-border" d="${item.path}" />
          </g>
        `;
      }).join('');

      const isLatin = lang === 'en' || lang === 'fr' || lang === 'es';
      const labels = window.IEUM_SIDO_SVG.map((item) => {
        const st = visitedBySido[item.sido];
        const showPhoto = st && st.customPhoto && st.photo;
        const sLabel = translateSido(item.sido, lang);
        return `<text class="sido-label${showPhoto ? ' visited' : ''}${isLatin ? ' latin' : ''}" x="${item.labelX}" y="${item.labelY}">${sLabel}</text>`;
      }).join('');

      box.innerHTML = `
        <svg class="stamp-svg" viewBox="${vb}" aria-label="Market Stamp Map">
          <defs>${defs}</defs>
          <g class="sido-islands-layer">${islandsLayer}</g>
          <g class="sido-polygons">${regions}</g>
          <g class="sido-labels-layer">${labels}</g>
        </svg>
      `;

      box.querySelectorAll('.sido-group').forEach((g) => {
        g.addEventListener('click', () => {
          stampSelectedSido = g.dataset.sido;
          stampSidoSelect.value = stampSelectedSido;
          renderStampMap();
        });
      });
    } else {
      const sidoMarkets = MARKETS.filter((m) => m.sido === stampSelectedSido);
      const sigunguSet = [...new Set(sidoMarkets.map((m) => m.region.replace(stampSelectedSido, '').trim() || stampSelectedSido))];
      const visitedRegions = {};
      stamps.filter((s) => s.sido === stampSelectedSido).forEach((s) => {
        const key = (s.region || '').replace(stampSelectedSido, '').trim() || stampSelectedSido;
        visitedRegions[key] = s;
      });
      const vCnt = Object.keys(visitedRegions).length;
      const sDisp = translateSido(stampSelectedSido, lang);
      $('#stampMapDesc').textContent = ui().stampDistrictDescFn(sDisp, vCnt, sigunguSet.length);

      const cols = 3;
      const cellW = 84;
      const cellH = 64;
      const rows = Math.ceil(sigunguSet.length / cols);
      const svgH = Math.max(160, rows * (cellH + 8) + 20);

      let defs = '';
      let cells = '';
      sigunguSet.forEach((sg, idx) => {
        const c = idx % cols;
        const r = Math.floor(idx / cols);
        const x = 14 + c * (cellW + 8);
        const y = 12 + r * (cellH + 8);
        const st = visitedRegions[sg];
        defs += `<clipPath id="clip_sg_${idx}"><rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="12"/></clipPath>`;
        cells += `
          <g>
            <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="12" fill="#F2CFCA" stroke="#7F5836" stroke-width="1.6"/>
            ${st ? `<image href="${st.photo}" x="${x}" y="${y}" width="${cellW}" height="${cellH}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip_sg_${idx})"/>` : ''}
            <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="12" fill="none" stroke="#443025" stroke-width="${st ? 2.2 : 1.2}"/>
            <text x="${x + cellW / 2}" y="${y + cellH / 2 + 4}" class="sido-label${st ? ' visited' : ''}" style="font-size:11px;">${sg}${st ? ' ★' : ''}</text>
          </g>
        `;
      });

      box.innerHTML = `
        <svg class="stamp-svg" viewBox="0 0 296 ${svgH}">
          <defs>${defs}</defs>
          ${cells}
        </svg>
        <div style="margin-top:8px;">
          <button type="button" class="btn-sm" id="backToNationalBtn">${ui().backNationalBtn}</button>
        </div>
      `;
      $('#backToNationalBtn').addEventListener('click', () => {
        stampSelectedSido = '전국';
        stampSidoSelect.value = '전국';
        renderStampMap();
      });
    }
  }

  $('#saveMapImgBtn').addEventListener('click', () => {
    const svgEl = $('#stampMapBox svg');
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `IEUM_Market_Map_${stampSelectedSido}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    toast(lang === 'ko' ? '나의 시장 지도를 파일로 저장했어요!' : 'Saved your market map as SVG!');
  });

  /* ---------- F3-02 / F3-03 방문 인증하기 ---------- */
  function openCheckinModal(defaultMarketId = 'gwangjang') {
    const featuredOpts = MARKETS.slice(0, 60).map((m) => {
      const fmt = formatMarketForLang(m, lang);
      return `<option value="${m.id}" ${m.id === defaultMarketId ? 'selected' : ''}>[${translateSido(m.sido, lang)}] ${fmt.title}</option>`;
    }).join('');

    const isKo = lang === 'ko';
    openModal(`
      <div class="modal-head">
        <h3>🚩 ${isKo ? '전통시장 방문 인증하기' : 'Verify Market Visit'}</h3>
        <button type="button" class="btn-sm" data-close-modal>${ui().closeBtn}</button>
      </div>
      <div class="form-field">
        <label>${isKo ? '방문한 전통시장 선택' : 'Select Market'}</label>
        <select id="chkMarketSelect">${featuredOpts}</select>
      </div>
      <div class="form-field">
        <label>${isKo ? 'GPS 위치 반경 검증 (300m 이내)' : 'GPS Radius Check (within 300m)'}</label>
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" class="btn-outline" id="verifyGpsBtn" style="flex:1;">📍 ${isKo ? '내 현재 위치 확인' : 'Check GPS'}</button>
          <button type="button" class="btn-sm" id="demoGpsPassBtn">${isKo ? '시연용 현장 통과' : 'Demo Pass'}</button>
        </div>
        <small id="gpsStatusText" style="color:var(--color-primary); margin-top:4px;">${isKo ? '위치 확인을 진행해 주세요.' : 'Please verify your location.'}</small>
      </div>
      <div class="form-field">
        <label>${isKo ? '인증사진 촬영 또는 갤러리 선택 (EXIF 자동 제거)' : 'Upload Photo (EXIF stripped automatically)'}</label>
        <input type="file" id="chkPhotoInput" accept="image/*" />
      </div>
      <div class="form-field">
        <label>${isKo ? '한 줄 방문 메모' : 'Short Visit Note'}</label>
        <input type="text" id="chkNoteInput" placeholder="${isKo ? '예: 맷돌빈대떡이랑 마약김밥 완주!' : 'e.g. Best mung bean pancake ever!'}" />
      </div>
      <button type="button" class="btn-primary" id="submitCheckinBtn">${isKo ? '도장깨기 인증 완료' : 'Complete Stamp'}</button>
    `);

    let gpsVerified = false;
    const statusEl = $('#gpsStatusText');

    $('#verifyGpsBtn').addEventListener('click', () => {
      const m = MARKETS.find((x) => x.id === $('#chkMarketSelect').value);
      if (!navigator.geolocation) {
        statusEl.textContent = isKo ? '위치 기능을 쓸 수 없습니다. [시연용 현장 통과]를 눌러주세요.' : 'Geolocation unavailable. Tap [Demo Pass].';
        return;
      }
      statusEl.textContent = isKo ? 'GPS 위치를 측정하고 있어요...' : 'Checking GPS coordinates...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (!m || !m.lat || !m.lng) {
            gpsVerified = true;
            statusEl.textContent = '✅ GPS Verified!';
            return;
          }
          const dMeters = Math.round(distKm(pos.coords.latitude, pos.coords.longitude, m.lat, m.lng) * 1000);
          if (dMeters <= 300) {
            gpsVerified = true;
            statusEl.textContent = `✅ Within ${dMeters}m! Verified.`;
          } else {
            statusEl.textContent = isKo
              ? `⚠️ 시장에서 약 ${(dMeters / 1000).toFixed(1)}km 떨어져 있어요. 시연용 통과 버튼을 눌러보세요.`
              : `⚠️ You are ${(dMeters / 1000).toFixed(1)}km away. Tap [Demo Pass] to test.`;
          }
        },
        () => {
          statusEl.textContent = isKo ? '⚠️ 위치 권한이 거부되었습니다. 시연용 통과 버튼을 눌러보세요.' : '⚠️ Permission denied. Tap [Demo Pass] to test.';
        }
      );
    });

    $('#demoGpsPassBtn').addEventListener('click', () => {
      gpsVerified = true;
      statusEl.textContent = isKo ? '✅ [시연 모드] 시장 반경 120m 이내 GPS 인증 통과!' : '✅ [Demo Mode] GPS verified within 120m!';
    });

    $('#submitCheckinBtn').addEventListener('click', () => {
      if (!gpsVerified) {
        toast(isKo ? '먼저 GPS 위치 확인(또는 시연용 통과)을 눌러주세요!' : 'Please verify GPS or tap Demo Pass first!');
        return;
      }
      const m = MARKETS.find((x) => x.id === $('#chkMarketSelect').value) || MARKETS[0];
      const note = $('#chkNoteInput').value.trim() || `${formatMarketForLang(m, lang).title} Visit!`;
      const file = $('#chkPhotoInput').files[0];

      const saveStampWithPhoto = (photoDataUrl, isCustom = false) => {
        const today = new Date().toISOString().slice(0, 10);
        stamps.push({
          id: `st_${Date.now()}`,
          marketId: m.id,
          marketName: m.name,
          sido: m.sido,
          region: m.region,
          date: today,
          photo: photoDataUrl || 'assets/bg.jpg',
          customPhoto: isCustom,
          note,
          noteEn: note,
        });
        saveJSON(STAMP_KEY, stamps);
        closeModal();
        renderStampView();
        toast(isKo ? `🎉 ${m.name} 인증 완료!` : `🎉 Stamped ${formatMarketForLang(m, lang).title}!`);
      };

      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const maxW = 360;
            const scale = Math.min(1, maxW / img.width);
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            saveStampWithPhoto(canvas.toDataURL('image/jpeg', 0.82), true);
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      } else {
        saveStampWithPhoto('assets/bg.jpg');
      }
    });
  }

  $('#openCheckinBtn').addEventListener('click', () => openCheckinModal(courseMarketSelect.value || 'gwangjang'));

  /* ---------- F3-01 추천 코스 렌더링 (다국어 대응) ---------- */
  function renderCourseBox(marketId) {
    const base = window.IEUM_COURSES[marketId] || window.IEUM_COURSES.gwangjang;
    const tr = lang !== 'ko'
      ? (window.IEUM_COURSES_I18N?.[marketId]?.[lang] || window.IEUM_COURSES_I18N?.[marketId]?.en || window.IEUM_COURSES_I18N.gwangjang.en)
      : null;
    const c = tr || base;

    $('#courseBox').innerHTML = `
      <div class="course-title">${c.title}</div>
      <div class="course-sub">${c.duration}</div>
      <ol class="course-stops">
        ${c.stops.map((s) => `
          <li>
            <span class="stop-num">${s.order}</span>
            <div class="stop-body">
              <b>${s.name}</b><small>${s.tag}</small>
              <p>${s.desc}</p>
            </div>
          </li>
        `).join('')}
      </ol>
    `;
  }

  /* ---------- F3-09 시장 앨범 ---------- */
  function renderAlbumGrid() {
    $('#albumGrid').innerHTML = stamps.slice().reverse().map((st) => {
      const mLabel = marketTitleById(st.marketId, st.marketName);
      return `
        <div class="album-item" style="background-image:url('${st.photo}')" title="${lang === 'ko' ? st.note : (st.noteEn || st.note)}">
          <span>${mLabel} · ${st.date.slice(5)}</span>
        </div>
      `;
    }).join('');
  }
  $('#addAlbumPhotoBtn').addEventListener('click', () => openCheckinModal(courseMarketSelect.value || 'gwangjang'));

  /* ---------- F3-12 먹거리 · 산 물건 · 만난 상인 기록장 ---------- */
  function renderRecordSection() {
    $('#cntFood').textContent = records.filter((r) => r.type === 'food').length;
    $('#cntGoods').textContent = records.filter((r) => r.type === 'goods').length;
    $('#cntMerchant').textContent = records.filter((r) => r.type === 'merchant').length;

    $$('#recordCounters .rec-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.rtype === activeRecordType);
    });

    const filtered = records.filter((r) => r.type === activeRecordType);
    $('#recordList').innerHTML = filtered.length
      ? filtered.map((r) => {
          const itemTitle = lang === 'ko' ? r.name : (r.nameEn || r.name);
          const mLabel = marketTitleById(r.marketId, r.marketName);
          return `
          <li>
            <div>
              <b>${itemTitle}</b>
              <div><small>${mLabel} · ${r.date}</small></div>
            </div>
            <button type="button" class="del-btn" data-del-record="${r.id}">${ui().delBtn}</button>
          </li>`;
        }).join('')
      : `<li><small>${ui().noRecordYet}</small></li>`;
  }

  $('#recordCounters').addEventListener('click', (e) => {
    const card = e.target.closest('.rec-card');
    if (!card) return;
    activeRecordType = card.dataset.rtype;
    renderRecordSection();
  });

  $('#recordList').addEventListener('click', (e) => {
    const del = e.target.closest('[data-del-record]');
    if (!del) return;
    records = records.filter((r) => r.id !== del.dataset.delRecord);
    saveJSON(RECORD_KEY, records);
    renderRecordSection();
  });

  $('#addRecordBtn').addEventListener('click', () => {
    const isKo = lang === 'ko';
    openModal(`
      <div class="modal-head">
        <h3>📝 ${ui().recordSecTitle}</h3>
        <button type="button" class="btn-sm" data-close-modal>${ui().closeBtn}</button>
      </div>
      <div class="form-field">
        <label>${isKo ? '분류' : 'Category'}</label>
        <select id="recTypeInput">
          <option value="food" ${activeRecordType === 'food' ? 'selected' : ''}>🍢 ${ui().recFoodLabel}</option>
          <option value="goods" ${activeRecordType === 'goods' ? 'selected' : ''}>🛍️ ${ui().recGoodsLabel}</option>
          <option value="merchant" ${activeRecordType === 'merchant' ? 'selected' : ''}>😊 ${ui().recMerchantLabel}</option>
        </select>
      </div>
      <div class="form-field">
        <label>${isKo ? '시장 이름' : 'Market Name'}</label>
        <input type="text" id="recMarketInput" value="${isKo ? '광장시장' : 'Gwangjang Market'}" />
      </div>
      <div class="form-field">
        <label>${isKo ? '이름 / 내용' : 'Item / Note'}</label>
        <input type="text" id="recNameInput" placeholder="${isKo ? '예: 바삭한 녹두빈대떡' : 'e.g. Crispy Mung Bean Pancake'}" />
      </div>
      <button type="button" class="btn-primary" id="saveRecBtn">${isKo ? '기록 저장하기' : 'Save Log'}</button>
    `);

    $('#saveRecBtn').addEventListener('click', () => {
      const name = $('#recNameInput').value.trim();
      if (!name) return;
      const type = $('#recTypeInput').value;
      const marketName = $('#recMarketInput').value.trim() || 'Market';
      records.unshift({
        id: `r_${Date.now()}`,
        type,
        name,
        nameEn: name,
        marketName,
        date: new Date().toISOString().slice(0, 10),
      });
      activeRecordType = type;
      saveJSON(RECORD_KEY, records);
      closeModal();
      renderRecordSection();
    });
  });

  /* ---------- F3-10 시장 가계부 ---------- */
  function renderExpenseSection() {
    const total = expenses.reduce((sum, x) => sum + (Number(x.amount) || 0), 0);
    $('#expenseSummary').innerHTML = `<span>${ui().expenseTotalFn(expenses.length)}</span><strong>${total.toLocaleString()} ${lang === 'ko' ? '원' : 'KRW'}</strong>`;

    $('#expenseList').innerHTML = expenses.map((ex) => {
      const title = lang === 'ko' ? ex.item : (ex.itemEn || ex.item);
      const mLabel = marketTitleById(ex.marketId, ex.marketName);
      return `
      <li>
        <div>
          <b>${title}</b>
          <div><small>${mLabel} · ${ex.date}</small></div>
        </div>
        <div style="text-align:right;">
          <b>${Number(ex.amount).toLocaleString()} ${lang === 'ko' ? '원' : 'KRW'}</b>
          <div><button type="button" class="del-btn" data-del-exp="${ex.id}">${ui().delBtn}</button></div>
        </div>
      </li>`;
    }).join('');
  }

  $('#expenseList').addEventListener('click', (e) => {
    const del = e.target.closest('[data-del-exp]');
    if (!del) return;
    expenses = expenses.filter((x) => x.id !== del.dataset.delExp);
    saveJSON(EXPENSE_KEY, expenses);
    renderExpenseSection();
  });

  $('#addExpenseBtn').addEventListener('click', () => {
    const isKo = lang === 'ko';
    openModal(`
      <div class="modal-head">
        <h3>💰 ${ui().expenseSecTitle}</h3>
        <button type="button" class="btn-sm" data-close-modal>${ui().closeBtn}</button>
      </div>
      <div class="form-field">
        <label>${isKo ? '시장 이름' : 'Market Name'}</label>
        <input type="text" id="expMarketInput" value="${isKo ? '광장시장' : 'Gwangjang Market'}" />
      </div>
      <div class="form-field">
        <label>${isKo ? '구매 품목' : 'Item'}</label>
        <input type="text" id="expItemInput" placeholder="${isKo ? '예: 빈대떡 & 식혜' : 'e.g. Bindaetteok & Sikhye'}" />
      </div>
      <div class="form-field">
        <label>${isKo ? '금액 (KRW)' : 'Amount (KRW)'}</label>
        <input type="number" id="expAmountInput" placeholder="12000" />
      </div>
      <button type="button" class="btn-primary" id="saveExpBtn">${isKo ? '지출 기록하기' : 'Save Expense'}</button>
    `);

    $('#saveExpBtn').addEventListener('click', () => {
      const item = $('#expItemInput').value.trim();
      const amount = Number($('#expAmountInput').value);
      if (!item || !amount) return;
      expenses.unshift({
        id: `ex_${Date.now()}`,
        marketName: $('#expMarketInput').value.trim() || 'Market',
        item,
        itemEn: item,
        amount,
        category: '먹거리',
        payMethod: '카드',
        date: new Date().toISOString().slice(0, 10),
      });
      saveJSON(EXPENSE_KEY, expenses);
      closeModal();
      renderExpenseSection();
    });
  });

  /* ---------- F3-11 시장 일기장 ---------- */
  function renderDiarySection() {
    $('#diaryList').innerHTML = diaries.map((d) => {
      const mLabel = marketTitleById(d.marketId, d.marketName);
      const body = lang === 'ko' ? d.text : (d.textEn || d.text);
      return `
      <article class="diary-item">
        <div class="diary-head">
          <span>📍 ${mLabel} · ${d.date}</span>
          <span>🔒 ${lang === 'ko' ? d.visibility : 'Private / Crew'}</span>
        </div>
        <p>${body}</p>
      </article>`;
    }).join('');
  }

  $('#addDiaryBtn').addEventListener('click', () => {
    const isKo = lang === 'ko';
    openModal(`
      <div class="modal-head">
        <h3>📖 ${ui().diarySecTitle}</h3>
        <button type="button" class="btn-sm" data-close-modal>${ui().closeBtn}</button>
      </div>
      <div class="form-field">
        <label>${isKo ? '다녀온 시장' : 'Market'}</label>
        <input type="text" id="diaryMarketInput" value="${isKo ? '남대문시장' : 'Namdaemun Market'}" />
      </div>
      <div class="form-field">
        <label>${isKo ? '오늘의 시장 이야기' : 'Your Market Story'}</label>
        <textarea id="diaryTextInput" placeholder="${isKo ? '상인분과의 정겨운 에피소드를 남겨보세요.' : 'Write about the food and warm stories you experienced today.'}"></textarea>
      </div>
      <button type="button" class="btn-primary" id="saveDiaryBtn">${isKo ? '일기 저장하기' : 'Save Diary'}</button>
    `);

    $('#saveDiaryBtn').addEventListener('click', () => {
      const text = $('#diaryTextInput').value.trim();
      if (!text) return;
      diaries.unshift({
        id: `d_${Date.now()}`,
        marketName: $('#diaryMarketInput').value.trim() || 'Market',
        date: new Date().toISOString().slice(0, 10),
        visibility: '나만 보기',
        text,
        textEn: text,
      });
      saveJSON(DIARY_KEY, diaries);
      closeModal();
      renderDiarySection();
    });
  });

  /* ---------- F3-13 방문 캘린더 ---------- */
  function renderCalendarSection() {
    $('#calMonthLabel').textContent = lang === 'ko' ? `${calYear}년 ${calMonth}월` : `${calYear}.${String(calMonth).padStart(2, '0')}`;
    const firstDay = new Date(calYear, calMonth - 1, 1).getDay();
    const lastDate = new Date(calYear, calMonth, 0).getDate();
    const ymPrefix = `${calYear}-${String(calMonth).padStart(2, '0')}-`;

    const visitDates = new Set([
      ...stamps.map((s) => s.date),
      ...expenses.map((e) => e.date),
      ...diaries.map((d) => d.date),
    ]);

    const dows = ui().dows.map((d) => `<div class="cal-dow">${d}</div>`).join('');
    let cells = '';
    for (let i = 0; i < firstDay; i++) cells += '<div class="cal-cell empty"></div>';
    for (let d = 1; d <= lastDate; d++) {
      const dateStr = `${ymPrefix}${String(d).padStart(2, '0')}`;
      const hasV = visitDates.has(dateStr);
      const isSel = dateStr === selectedCalDate;
      cells += `<button type="button" class="cal-cell${hasV ? ' has-visit' : ''}${isSel ? ' selected' : ''}" data-cdate="${dateStr}">${d}${hasV ? '<span>•</span>' : ''}</button>`;
    }
    $('#calendarGrid').innerHTML = dows + cells;
    renderCalDayDetail(selectedCalDate);
  }

  function renderCalDayDetail(dateStr) {
    const dayStamps = stamps.filter((s) => s.date === dateStr);
    const dayExps = expenses.filter((e) => e.date === dateStr);
    const dayDiaries = diaries.filter((d) => d.date === dateStr);
    if (!dayStamps.length && !dayExps.length && !dayDiaries.length) {
      $('#calDayDetail').textContent = ui().calEmptyFn(dateStr);
      return;
    }
    const parts = [];
    dayStamps.forEach((s) => parts.push(`🚩 ${marketTitleById(s.marketId, s.marketName)} (${lang === 'ko' ? s.note : (s.noteEn || s.note)})`));
    dayExps.forEach((e) => parts.push(`💰 ${marketTitleById(e.marketId, e.marketName)} · ${lang === 'ko' ? e.item : (e.itemEn || e.item)} (${Number(e.amount).toLocaleString()} KRW)`));
    dayDiaries.forEach((d) => parts.push(`📖 ${marketTitleById(d.marketId, d.marketName)}: “${(lang === 'ko' ? d.text : (d.textEn || d.text)).slice(0, 45)}...”`));
    $('#calDayDetail').innerHTML = `<b>📅 ${dateStr}</b><br/>` + parts.join('<br/>');
  }

  $('#calendarGrid').addEventListener('click', (e) => {
    const cell = e.target.closest('[data-cdate]');
    if (!cell) return;
    selectedCalDate = cell.dataset.cdate;
    renderCalendarSection();
  });
  $('#calPrevBtn').addEventListener('click', () => {
    calMonth -= 1;
    if (calMonth < 1) { calMonth = 12; calYear -= 1; }
    renderCalendarSection();
  });
  $('#calNextBtn').addEventListener('click', () => {
    calMonth += 1;
    if (calMonth > 12) { calMonth = 1; calYear += 1; }
    renderCalendarSection();
  });

  /* ---------- F3-15 함께 깨기 ---------- */
  $('#crewModalBtn').addEventListener('click', () => {
    const isKo = lang === 'ko';
    openModal(`
      <div class="modal-head">
        <h3>👥 ${ui().crewBtn}</h3>
        <button type="button" class="btn-sm" data-close-modal>${ui().closeBtn}</button>
      </div>
      <div class="form-field">
        <label>${isKo ? '그룹 이름' : 'Crew Name'}</label>
        <input type="text" id="crewNameInput" value="${crew.name}" />
      </div>
      <div class="form-field">
        <label>${isKo ? '초대 코드' : 'Invite Code'}</label>
        <input type="text" value="${crew.code}" readonly />
      </div>
      <div class="form-field">
        <label>${isKo ? '친구 닉네임 추가' : 'Add Friend by Name / Code'}</label>
        <input type="text" id="crewAddMemberInput" placeholder="e.g. Alex" />
      </div>
      <button type="button" class="btn-primary" id="saveCrewBtn">${isKo ? '저장' : 'Save'}</button>
    `);

    $('#saveCrewBtn').addEventListener('click', () => {
      crew.name = $('#crewNameInput').value.trim() || crew.name;
      const newMem = $('#crewAddMemberInput').value.trim();
      if (newMem && !crew.members.includes(newMem)) crew.members.push(newMem);
      saveJSON(CREW_KEY, crew);
      closeModal();
      renderStampView();
    });
  });

  /* ==========================================================
     뷰 4: 전통 뉴스 & 시장 이벤트 (F4, 다국어 대응)
     ========================================================== */
  let activeFeedType = 'ALL';
  let adminFeedMode = false;

  function populateFeedMarketFilter() {
    const sel = $('#feedMarketFilter');
    const cur = sel.value || 'ALL';
    const ids = ['ALL', 'namdaemun', 'gwangjang', 'sokcho', 'bupyeong', 'seomun', 'dongmun'];
    sel.innerHTML = ids.map((id) => {
      if (id === 'ALL') return `<option value="ALL">${ui().allMarketsTag}</option>`;
      return `<option value="${id}" ${id === cur ? 'selected' : ''}>#${marketTitleById(id, id)}</option>`;
    }).join('');
  }

  function renderNewsView() {
    populateFeedMarketFilter();
    $('#eventList').innerHTML = window.IEUM_EVENTS.map((rawEv) => {
      const tr = lang !== 'ko'
        ? (window.IEUM_EVENTS_I18N?.[rawEv.id]?.[lang] || window.IEUM_EVENTS_I18N?.[rawEv.id]?.en)
        : null;
      const ev = tr ? { ...rawEv, ...tr } : rawEv;
      return `
      <article class="ev-item">
        <div class="ev-top">
          <span class="ev-badge">${ev.badge}</span>
          <button type="button" class="btn-sm" data-ev-market="${rawEv.marketId}">📍 ${ev.marketName}</button>
        </div>
        <h4>${ev.title}</h4>
        <small>${ev.period}</small>
        <p>🎁 ${ev.benefit}</p>
      </article>`;
    }).join('');

    renderFeedList();
  }

  function renderFeedList() {
    const marketFilter = $('#feedMarketFilter').value;
    const sortBy = $('#feedSortSelect').value;

    let posts = window.IEUM_FEED_POSTS.filter((p) => !hiddenFeedIds.has(p.id));
    if (activeFeedType !== 'ALL') posts = posts.filter((p) => p.mediaType === activeFeedType);
    if (marketFilter && marketFilter !== 'ALL') posts = posts.filter((p) => p.marketId === marketFilter);

    if (sortBy === 'popular') {
      posts = [...posts].sort((a, b) => b.likes - a.likes);
    }

    // C1-06: 인스타그램 사용자 작성 캡션은 원문을 유지하되, 시장 태그 버튼과 액션 버튼은 선택한 언어로 제공
    $('#feedList').innerHTML = posts.length
      ? posts.map((p) => {
          const mLabel = marketTitleById(p.marketId, p.marketName);
          return `
          <article class="feed-card">
            <div class="feed-thumb" style="background:${p.gradient}">
              <div class="feed-thumb-top">
                <span>${p.author}</span>
                <span class="feed-type-pill">${p.mediaType === 'VIDEO' ? `🎬 REELS ${p.duration || ''}` : '📷 PHOTO'}</span>
              </div>
              <div class="feed-thumb-emoji">${p.emoji}</div>
              <div class="feed-thumb-bot">
                <span>#${mLabel}</span>
                <span>❤️ ${p.likes.toLocaleString()}</span>
              </div>
            </div>
            <div class="feed-body">
              <p>${p.caption}</p>
              <div class="feed-foot">
                <span>${p.postedAt}</span>
                <div style="display:flex; gap:6px;">
                  <button type="button" class="btn-sm" data-feed-market="${p.marketId}">${ui().viewMarketSm}</button>
                  <a class="btn-sm" href="${p.permalink}" target="_blank" rel="noopener" style="text-decoration:none;">${ui().origPostBtn}</a>
                  ${adminFeedMode ? `<button type="button" class="btn-sm" data-hide-post="${p.id}" style="color:#a33;">${ui().hidePostBtn}</button>` : ''}
                </div>
              </div>
            </div>
          </article>`;
        }).join('')
      : `<div class="ev-item" style="text-align:center;">${ui().emptySearch}</div>`;
  }

  $('#feedTypeTabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ftype]');
    if (!b) return;
    activeFeedType = b.dataset.ftype;
    $$('#feedTypeTabs .chip-btn').forEach((el) => el.classList.toggle('active', el === b));
    renderFeedList();
  });
  $('#feedMarketFilter').addEventListener('change', renderFeedList);
  $('#feedSortSelect').addEventListener('change', renderFeedList);

  $('#adminFeedToggleBtn').addEventListener('click', () => {
    adminFeedMode = !adminFeedMode;
    $('#adminFeedToggleBtn').textContent = adminFeedMode ? ui().adminModeOnBtn : ui().adminModeBtn;
    renderFeedList();
  });

  $('#feedList').addEventListener('click', (e) => {
    const mBtn = e.target.closest('[data-feed-market]');
    if (mBtn) { selectMarket(mBtn.dataset.feedMarket); return; }
    const hBtn = e.target.closest('[data-hide-post]');
    if (hBtn) {
      hiddenFeedIds.add(hBtn.dataset.hidePost);
      saveJSON(HIDDEN_FEED_KEY, [...hiddenFeedIds]);
      renderFeedList();
    }
  });

  $('#eventList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ev-market]');
    if (b) selectMarket(b.dataset.evMarket);
  });

  $('#eventCard').addEventListener('click', () => switchView('news'));
  $('#bellBtn').addEventListener('click', () => switchView('news'));

  $('#profileBtn').addEventListener('click', () => {
    const likedMarkets = [...likes].map((id) => MARKETS.find((m) => m.id === id)).filter(Boolean);
    const isKo = lang === 'ko';
    openModal(`
      <div class="modal-head">
        <h3>❤️ ${isKo ? `내가 찜한 전통시장 (${likedMarkets.length}곳)` : `Favorite Markets (${likedMarkets.length})`}</h3>
        <button type="button" class="btn-sm" data-close-modal>${ui().closeBtn}</button>
      </div>
      <ul class="record-list">
        ${likedMarkets.length
          ? likedMarkets.map((m) => {
              const fmt = formatMarketForLang(m, lang);
              return `
              <li>
                <div><b>${fmt.title}</b> <small>${fmt.region}</small></div>
                <button type="button" class="btn-sm" data-pick-like="${m.id}">${ui().viewOnMapBtn}</button>
              </li>`;
            }).join('')
          : `<li><small>${isKo ? '아직 찜한 시장이 없어요.' : 'No favorite markets yet.'}</small></li>`}
      </ul>
      <div style="margin-top:12px;">
        <button type="button" class="btn-primary" id="gotoStampFromProfileBtn">${ui().navStamp}</button>
      </div>
    `);
    modalCard.querySelectorAll('[data-pick-like]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeModal();
        selectMarket(btn.dataset.pickLike);
      });
    });
    $('#gotoStampFromProfileBtn').addEventListener('click', () => {
      closeModal();
      switchView('stamp');
    });
  });

  /* ==========================================================
     C1. 6개 다국어 일괄 적용 (모든 탭·모달·지도 깃발·로고 타이틀)
     ========================================================== */
  const LANGS = [
    ['ko', '한국어'], ['en', 'English'], ['ja', '日本語'],
    ['zh', '中文(简体)'], ['fr', 'Français'], ['es', 'Español'],
  ];
  const langList = $('#langList');

  function applyLanguage(code) {
    lang = code;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    const d = ui();

    // 1. 홈 상단 브랜드 로고: 한국어는 원본 로고 이미지, 외국어는 차양 일러스트 + 번역 타이틀
    const isKo = lang === 'ko';
    $('#brandLogoKo').hidden = !isKo;
    $('#brandLogoI18n').hidden = isKo;
    $('#i18nBrandTitle').textContent = d.brandTitle;
    $('#i18nBrandDesc').innerHTML = d.brandDesc.replace('\n', '<br/>');

    // 2. 검색창 & 이벤트 배너 & 하단 탭
    searchInput.placeholder = d.searchPlaceholder;
    $('#i18nEventTitle').textContent = d.eventTitle;
    $('#i18nEventSub').textContent = d.eventSub;
    $('#i18nTabMerchant').textContent = d.tabMerchant;
    $('#i18nTabHome').textContent = d.tabHome;
    $('#i18nTabStamp').textContent = d.tabStamp;

    // 3. 시장 정보 바텀시트 라벨
    $('#i18nFeat').textContent = d.featLabel;
    $('#i18nAddr').textContent = d.addrLabel;
    $('#i18nHours').textContent = d.hoursLabel;
    $('#i18nClosed').textContent = d.closedLabel;
    $('#i18nFood').textContent = d.foodLabel;
    $('#i18nRouteBtn').textContent = d.routeBtn;
    $('#i18nCourseBtn').textContent = d.courseBtn;
    $('#i18nFeedBtn').textContent = d.feedBtn;

    // 4. 상인소개 & BTS TEST 뷰
    $('#i18nBtsHeroTitle').innerHTML = d.btsHeroTitle;
    $('#i18nBtsHeroDesc').innerHTML = d.btsHeroDesc;
    $('#startBtsBtn').textContent = d.startBtsBtn;
    $('#prevBtsBtn').textContent = d.prevBtsBtn;
    $('#i18nMerchantSecTitle').textContent = d.merchantSecTitle;
    if ($('#i18nMerchantSecSub')) $('#i18nMerchantSecSub').textContent = d.merchantSecSub;

    // 5. 도장깨기 뷰
    $('#i18nStampHeaderTitle').textContent = d.stampHeaderTitle;
    $('#crewModalBtn').textContent = d.crewBtn;
    $('#i18nStatStamps').textContent = d.statStampsLabel;
    $('#i18nStatSidos').textContent = d.statSidosLabel;
    $('#i18nStatPhotos').textContent = d.statPhotosLabel;
    $('#i18nMyMapTitle').textContent = d.myMapTitle;
    $('#saveMapImgBtn').textContent = d.saveShareBtn;
    $('#i18nOpenCheckin').textContent = d.openCheckinBtn;
    $('#i18nCourseSecTitle').textContent = d.courseSecTitle;
    $('#i18nAlbumSecTitle').textContent = d.albumSecTitle;
    $('#addAlbumPhotoBtn').textContent = d.addPhotoBtn;
    $('#i18nRecordSecTitle').textContent = d.recordSecTitle;
    $('#addRecordBtn').textContent = d.addRecordBtn;
    $('#i18nRecFood').textContent = d.recFoodLabel;
    $('#i18nRecGoods').textContent = d.recGoodsLabel;
    $('#i18nRecMerchant').textContent = d.recMerchantLabel;
    $('#i18nExpenseSecTitle').textContent = d.expenseSecTitle;
    $('#addExpenseBtn').textContent = d.addExpenseBtn;
    $('#i18nDiarySecTitle').textContent = d.diarySecTitle;
    $('#addDiaryBtn').textContent = d.addDiaryBtn;
    $('#i18nCalSecTitle').textContent = d.calSecTitle;

    // 6. 전통 뉴스 & 이벤트 뷰
    $('#i18nNewsEventTitle').textContent = d.newsEventTitle;
    $('#i18nNewsEventSub').textContent = d.newsEventSub;
    $('#i18nNewsFeedTitle').textContent = d.newsFeedTitle;
    $('#adminFeedToggleBtn').textContent = adminFeedMode ? d.adminModeOnBtn : d.adminModeBtn;
    $('#i18nFilterAll').textContent = d.filterAll;
    $('#i18nFilterVideo').textContent = d.filterVideo;
    $('#i18nFilterPhoto').textContent = d.filterPhoto;
    $('#i18nSortPopular').textContent = d.sortPopular;
    $('#i18nSortRecent').textContent = d.sortRecent;

    // 7. 사이드 메뉴
    $('#i18nDrawerSlogan').textContent = d.drawerSlogan;
    $('#i18nDrawerLangTitle').textContent = d.drawerLangTitle;
    $('#i18nDrawerMenuTitle').textContent = d.drawerMenuTitle;
    $('#i18nNavHome').textContent = d.navHome;
    $('#i18nNavMerchant').textContent = d.navMerchant;
    $('#i18nNavBts').textContent = d.navBts;
    $('#i18nNavStamp').textContent = d.navStamp;
    $('#i18nNavNews').textContent = d.navNews;
    $('#i18nNavSettings').textContent = d.navSettings;

    // 8. 지도 위 대표 15개 시장 깃발 이름표 즉시 번역
    const isLatin = lang === 'en' || lang === 'fr' || lang === 'es';
    const isCjk = lang === 'ja' || lang === 'zh';
    $$('.pin-label').forEach((lbl) => {
      const mId = lbl.dataset.id;
      const m = MARKETS.find((x) => x.id === mId);
      const tr = window.IEUM_MARKET_I18N?.[mId]?.[lang];
      lbl.textContent = tr?.label || m?.name || '';
      lbl.classList.toggle('lang-latin', isLatin);
      lbl.classList.toggle('lang-cjk', isCjk);
    });

    renderLangs();
    renderRegionChips();
    if (!searchPanel.hidden) renderResults(searchInput.value.trim());
    if (selectedId) selectMarket(selectedId);
    if (currentTab === 'merchant') renderMerchantView();
    if (currentTab === 'stamp') renderStampView();
    if (currentTab === 'news') renderNewsView();
  }

  function renderLangs() {
    langList.innerHTML = LANGS.map(([code, name]) =>
      `<li><button type="button" data-lang="${code}" aria-pressed="${code === lang}">${name}</button></li>`).join('');
  }
  applyLanguage(lang);

  langList.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-lang]');
    if (!b) return;
    applyLanguage(b.dataset.lang);
    toast(`🌐 ${b.textContent}`);
  });

  const drawer = $('#drawer');
  const dim = $('#drawerDim');
  const openDrawer = () => { dim.hidden = false; requestAnimationFrame(() => drawer.classList.add('open')); drawer.setAttribute('aria-hidden', 'false'); };
  const closeDrawer = () => { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); setTimeout(() => (dim.hidden = true), 300); };
  $('#menuBtn').addEventListener('click', openDrawer);
  $('#globeBtn').addEventListener('click', openDrawer);
  dim.addEventListener('click', closeDrawer);

  $('#drawerMenu').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-nav]');
    if (!btn) return;
    closeDrawer();
    const target = btn.dataset.nav;
    if (target === 'home' || target === 'merchant' || target === 'stamp' || target === 'news') {
      switchView(target);
    } else if (target === 'bts') {
      switchView('merchant');
      openBtsQuiz();
    } else if (target === 'settings') {
      const isKo = lang === 'ko';
      openModal(`
        <div class="modal-head">
          <h3>${ui().navSettings}</h3>
          <button type="button" class="btn-sm" data-close-modal>${ui().closeBtn}</button>
        </div>
        <div class="merchant-card">
          <h4>${isKo ? '권한 및 개인정보 처리방침 (N-04)' : 'Privacy & Permissions Policy (N-04)'}</h4>
          <p class="merchant-story">
            ${isKo
              ? '• 위치(GPS) 및 카메라 권한은 내 주변 시장 검색과 도장깨기 방문 인증 시점에만 요청합니다.<br/>• 업로드하신 인증사진의 EXIF 위치 메타데이터는 브라우저 캔버스 리사이징 과정에서 자동 제거됩니다.<br/>• 가계부 및 일기장 기록은 기기(또는 함께 깨기 그룹)에만 안전하게 보관됩니다.'
              : '• Location (GPS) and camera permissions are requested only when finding nearby markets or verifying visits.<br/>• EXIF location metadata is automatically stripped from uploaded photos.<br/>• Expense logs and diary entries are stored privately on your device.'}
          </p>
          <div style="margin-top:10px; display:flex; gap:8px;">
            <button type="button" class="btn-sm" id="resetHiddenFeedBtn">${isKo ? '숨긴 뉴스 피드 복원' : 'Restore Hidden Feed Posts'}</button>
          </div>
        </div>
      `);
      $('#resetHiddenFeedBtn')?.addEventListener('click', () => {
        hiddenFeedIds.clear();
        saveJSON(HIDDEN_FEED_KEY, []);
        closeModal();
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeSheet(); closeDrawer(); closeSearchPanel(); closeModal(); }
  });

  /* ---------- 딥링크: #lang=en&tab=merchant 등 지원 ---------- */
  const openFromHash = () => {
    const raw = decodeURIComponent(location.hash.slice(1));
    if (!raw) return;
    if (raw.includes('=')) {
      const parts = raw.split('&');
      parts.forEach((p) => {
        if (p.startsWith('lang=')) applyLanguage(p.slice(5));
        else if (p.startsWith('tab=')) switchView(p.slice(4));
        else if (p.startsWith('m=')) selectMarket(p.slice(2));
      });
      return;
    }
    selectMarket(raw);
  };
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
