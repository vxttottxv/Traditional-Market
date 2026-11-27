/**
 * 이음 (IEUM) — 6개 언어 전체 다국어 번역 사전 및 번역 헬퍼
 * 지원 언어: ko (한국어), en (English), ja (日本語), zh (中文), fr (Français), es (Español)
 */

window.IEUM_SIDO_NAMES = {
  '전체': { ko: '전체', en: 'All', ja: '全体', zh: '全部', fr: 'Tout', es: 'Todo' },
  '전국': { ko: '전국 (17개 시·도)', en: 'All Korea (17 Regions)', ja: '全国 (17市・道)', zh: '全国 (17个市·道)', fr: 'Toute la Corée (17)', es: 'Toda Corea (17)' },
  '서울': { ko: '서울', en: 'Seoul', ja: 'ソウル', zh: '首尔', fr: 'Séoul', es: 'Seúl' },
  '경기': { ko: '경기', en: 'Gyeonggi', ja: '京畿', zh: '京畿', fr: 'Gyeonggi', es: 'Gyeonggi' },
  '인천': { ko: '인천', en: 'Incheon', ja: '仁川', zh: '仁川', fr: 'Incheon', es: 'Incheon' },
  '강원': { ko: '강원', en: 'Gangwon', ja: '江原', zh: '江原', fr: 'Gangwon', es: 'Gangwon' },
  '충북': { ko: '충북', en: 'Chungbuk', ja: '忠北', zh: '忠北', fr: 'Chungbuk', es: 'Chungbuk' },
  '충남': { ko: '충남', en: 'Chungnam', ja: '忠南', zh: '忠南', fr: 'Chungnam', es: 'Chungnam' },
  '대전': { ko: '대전', en: 'Daejeon', ja: '大田', zh: '大田', fr: 'Daejeon', es: 'Daejeon' },
  '세종': { ko: '세종', en: 'Sejong', ja: '世宗', zh: '世宗', fr: 'Sejong', es: 'Sejong' },
  '전북': { ko: '전북', en: 'Jeonbuk', ja: '全北', zh: '全北', fr: 'Jeonbuk', es: 'Jeonbuk' },
  '광주': { ko: '광주', en: 'Gwangju', ja: '光州', zh: '光州', fr: 'Gwangju', es: 'Gwangju' },
  '전남': { ko: '전남', en: 'Jeonnam', ja: '全南', zh: '全南', fr: 'Jeonnam', es: 'Jeonnam' },
  '대구': { ko: '대구', en: 'Daegu', ja: '大邱', zh: '大邱', fr: 'Daegu', es: 'Daegu' },
  '경북': { ko: '경북', en: 'Gyeongbuk', ja: '慶北', zh: '庆北', fr: 'Gyeongbuk', es: 'Gyeongbuk' },
  '부산': { ko: '부산', en: 'Busan', ja: '釜山', zh: '釜山', fr: 'Busan', es: 'Busan' },
  '울산': { ko: '울산', en: 'Ulsan', ja: '蔚山', zh: '蔚山', fr: 'Ulsan', es: 'Ulsan' },
  '경남': { ko: '경남', en: 'Gyeongnam', ja: '慶南', zh: '庆南', fr: 'Gyeongnam', es: 'Gyeongnam' },
  '제주': { ko: '제주', en: 'Jeju', ja: '済州', zh: '济州', fr: 'Jeju', es: 'Jeju' },
};

/* ---------- 전체 UI 텍스트 6개 언어 사전 ---------- */
window.IEUM_UI = {
  ko: {
    brandTitle: '전통시장 지도',
    brandDesc: '전국의 대표 전통시장을 한눈에,\n숨은 맛과 이야기를 찾아보세요.',
    drawerSlogan: '이음 · 사람과 전통시장을 이음하다',
    drawerLangTitle: '다국어 설정 (Language)',
    drawerMenuTitle: '전체 서비스 메뉴',
    navHome: '🗺️ 전통시장 지도 (홈)',
    navMerchant: '🧣 대표 상인 소개',
    navBts: '✨ BTS TEST (베스트 시장 테스트)',
    navStamp: '🚩 도장깨기 · 나의 시장 기록장',
    navNews: '📸 전통 뉴스 · 시장 이벤트',
    navSettings: '⚙️ 앱 설정 · 개인정보 처리방침',

    searchPlaceholder: '전국 1,403개 시장명 또는 지역 검색',
    featuredBadge: '대표',
    emptySearch: '검색 결과가 없어요. 다른 시장명이나 지역으로 찾아보세요.',
    eventTitle: '시장 이벤트',
    eventSub: '지금 열리는 전통시장 행사와 축제!',
    tabMerchant: '상인소개',
    tabHome: '홈',
    tabStamp: '도장깨기',

    featLabel: '특징',
    addrLabel: '주소',
    hoursLabel: '운영시간',
    closedLabel: '휴무일',
    foodLabel: '대표 먹거리',
    routeBtn: '길찾기',
    courseBtn: '추천 코스 · 인증',
    feedBtn: '시장 소식 보기',

    // 상인소개 & BTS TEST
    btsHeroTitle: '나와 찰떡궁합인<br/>전통시장 &amp; 상인은 누구?',
    btsHeroDesc: '소통·취향·가치 9문항으로 알아보는<br/>나만의 전통시장 &amp; 명물 상인 매칭 테스트 (약 1분)',
    startBtsBtn: 'BTS 테스트 시작하기',
    prevBtsBtn: '지난 결과 보기',
    merchantSecTitle: '정(情)이 넘치는 대표 상인 이야기',
    merchantSecSub: '초상권·인터뷰 동의 완료 상인',
    allMerchantsBtn: '전체 대표 점포 (15곳)',
    viewOnMapBtn: '지도에서 시장 보기',
    directRouteBtn: '바로 길찾기',
    closeBtn: '닫기 ✕',
    prevQBtn: '← 이전 질문으로',
    btsResModalTitle: '🎉 나의 BTS 테스트 결과',
    btsMatchBadge: '찰떡 추천 시장 & 상인',
    shareResBtn: '결과 공유하기',
    retryBtsBtn: '다시 테스트하기',

    // 도장깨기 (나의 시장 기록장)
    stampHeaderTitle: '전통시장 도장깨기',
    crewBtn: '함께 깨기 👥',
    statStampsLabel: '인증 시장',
    statSidosLabel: '방문 시·도',
    statPhotosLabel: '앨범 사진',
    myMapTitle: '나의 시장 지도',
    saveShareBtn: '저장·공유',
    openCheckinBtn: '전통시장 방문 인증하기 (GPS · 사진)',
    backNationalBtn: '← 전국 지도로 보기',
    courseSecTitle: '시장별 추천 코스',
    albumSecTitle: '시장 앨범',
    addPhotoBtn: '+ 사진 추가',
    recordSecTitle: '먹거리 · 시장 기록장',
    addRecordBtn: '+ 기록 추가',
    recFoodLabel: '먹은 음식',
    recGoodsLabel: '산 물건',
    recMerchantLabel: '만난 상인',
    expenseSecTitle: '시장 가계부',
    addExpenseBtn: '+ 지출 추가',
    diarySecTitle: '시장 일기장',
    addDiaryBtn: '+ 일기 쓰기',
    calSecTitle: '방문 캘린더',
    delBtn: '삭제',
    noRecordYet: '아직 기록이 없어요. [+ 추가] 버튼으로 남겨보세요!',

    // 전통 뉴스 & 이벤트
    newsEventTitle: '🎉 지금 열리는 시장 이벤트 · 축제',
    newsEventSub: '전국 전통시장 행사 안내',
    newsFeedTitle: '📸 실시간 #전통시장 뉴스 피드',
    adminModeBtn: '관리자 모드',
    adminModeOnBtn: '관리자 모드 ON',
    filterAll: '전체',
    filterVideo: '영상 🎬',
    filterPhoto: '사진 📷',
    sortPopular: '인기순',
    sortRecent: '최신순',
    viewMarketSm: '시장 보기',
    origPostBtn: '인스타그램 원본 ↗',
    hidePostBtn: '숨김',
    dows: ['일', '월', '화', '수', '목', '금', '토'],
    allMarketsTag: '#전통시장 전체',
    crewDefaultName: '나만의 시장 기록장',
    stampMapDescFn: (n) => `전국 17개 시·도 중 ${n}곳 방문 완료! 시·도를 누르면 해당 지역 상세 지도로 들어가요.`,
    stampDistrictDescFn: (s, v, t) => `${s} 방문지역 ${v} / ${t}곳 · 인증 성공 시 해당 시·군·구 칸에 사진이 채워집니다.`,
    expenseTotalFn: (cnt) => `이번 달 시장 지출 합계 (${cnt}건)`,
    calEmptyFn: (d) => `${d} : 기록된 시장 방문 내역이 없어요.`,
    searchResultFn: (q, tot, sub) => q
      ? `'${q}' 검색 결과 ${tot.toLocaleString()}곳${tot > 80 ? ' (상위 80곳 표시)' : ''}`
      : `${sub} 전통시장 ${tot.toLocaleString()}곳${tot > 80 ? ' (주요 80곳 표시)' : ''}`,
  },

  en: {
    brandTitle: 'Traditional Market Map',
    brandDesc: 'Explore Korea’s iconic traditional markets,\ndiscover hidden flavors and warm stories.',
    drawerSlogan: 'IEUM · Connecting People & Traditional Markets',
    drawerLangTitle: 'Language Settings',
    drawerMenuTitle: 'All Services',
    navHome: '🗺️ Market Map (Home)',
    navMerchant: '🧣 Meet the Merchants',
    navBts: '✨ BTS TEST (Best Market Quiz)',
    navStamp: '🚩 Stamp Book & My Market Log',
    navNews: '📸 Market News & Festivals',
    navSettings: '⚙️ Settings & Privacy Policy',

    searchPlaceholder: 'Search 1,403 markets or regions',
    featuredBadge: 'Top',
    emptySearch: 'No markets found. Try another name or region.',
    eventTitle: 'Market Events',
    eventSub: 'Festivals & events happening right now!',
    tabMerchant: 'Merchants',
    tabHome: 'Home',
    tabStamp: 'Stamp Book',

    featLabel: 'Highlights',
    addrLabel: 'Address',
    hoursLabel: 'Hours',
    closedLabel: 'Closed',
    foodLabel: 'Must-try Food',
    routeBtn: 'Directions',
    courseBtn: 'Course & Stamp',
    feedBtn: 'Market Feed',

    btsHeroTitle: 'Which Traditional Market &amp;<br/>Merchant Matches You Best?',
    btsHeroDesc: 'Take our 1-minute 9-question personality &amp; shopping quiz<br/>to find your soulmate market and merchant!',
    startBtsBtn: 'Start BTS Quiz',
    prevBtsBtn: 'View Past Result',
    merchantSecTitle: 'Heartwarming Stories of Star Merchants',
    merchantSecSub: 'Verified & Interviewed Merchants',
    allMerchantsBtn: 'All Featured Stalls (15)',
    viewOnMapBtn: 'View on Map',
    directRouteBtn: 'Directions',
    closeBtn: 'Close ✕',
    prevQBtn: '← Previous Question',
    btsResModalTitle: '🎉 My BTS Quiz Result',
    btsMatchBadge: 'Best Matched Market & Merchant',
    shareResBtn: 'Share Result',
    retryBtsBtn: 'Retake Quiz',

    stampHeaderTitle: 'Market Stamp Book',
    crewBtn: 'Together 👥',
    statStampsLabel: 'Stamped',
    statSidosLabel: 'Regions',
    statPhotosLabel: 'Photos',
    myMapTitle: 'My Market Map',
    saveShareBtn: 'Save SVG',
    openCheckinBtn: 'Verify Visit & Stamp (GPS · Photo)',
    backNationalBtn: '← Back to All Korea Map',
    courseSecTitle: 'Recommended Market Courses',
    albumSecTitle: 'Market Photo Album',
    addPhotoBtn: '+ Add Photo',
    recordSecTitle: 'Food & Shopping Log',
    addRecordBtn: '+ Add Log',
    recFoodLabel: 'Food Eaten',
    recGoodsLabel: 'Items Bought',
    recMerchantLabel: 'Merchants Met',
    expenseSecTitle: 'Market Expense Tracker',
    addExpenseBtn: '+ Add Expense',
    diarySecTitle: 'Market Diary',
    addDiaryBtn: '+ Write Diary',
    calSecTitle: 'Visit Calendar',
    delBtn: 'Delete',
    noRecordYet: 'No logs yet. Tap [+ Add] to record your visit!',

    newsEventTitle: '🎉 Ongoing Market Festivals & Events',
    newsEventSub: 'Nationwide Traditional Market Guide',
    newsFeedTitle: '📸 Live #TraditionalMarket Feed',
    adminModeBtn: 'Admin Mode',
    adminModeOnBtn: 'Admin ON',
    filterAll: 'All',
    filterVideo: 'Video 🎬',
    filterPhoto: 'Photo 📷',
    sortPopular: 'Popular',
    sortRecent: 'Recent',
    viewMarketSm: 'View Market',
    origPostBtn: 'Instagram ↗',
    hidePostBtn: 'Hide',
    dows: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    allMarketsTag: '#All Markets',
    crewDefaultName: 'My Market Log',
    stampMapDescFn: (n) => `${n} of 17 regions visited! Tap any region on the map to view district stamps.`,
    stampDistrictDescFn: (s, v, t) => `${s}: ${v} / ${t} districts stamped with your visit photos.`,
    expenseTotalFn: (cnt) => `Total Market Spending (${cnt} items)`,
    calEmptyFn: (d) => `${d} : No market visits recorded on this date.`,
    searchResultFn: (q, tot, sub) => q
      ? `${tot.toLocaleString()} results for "${q}"${tot > 80 ? ' (Top 80 shown)' : ''}`
      : `${sub} Markets: ${tot.toLocaleString()}${tot > 80 ? ' (Top 80 shown)' : ''}`,
  },

  ja: {
    brandTitle: '伝統市場マップ',
    brandDesc: '韓国の代表的な伝統市場を一目で、\n隠れた味と物語を見つけましょう。',
    drawerSlogan: 'イウム · 人と伝統市場をつなぐ',
    drawerLangTitle: '言語設定 (Language)',
    drawerMenuTitle: 'サービスメニュー',
    navHome: '🗺️ 伝統市場マップ (ホーム)',
    navMerchant: '🧣 代表商人の紹介',
    navBts: '✨ BTSテスト (市場相性診断)',
    navStamp: '🚩 スタンプ帳 · 私の市場記録',
    navNews: '📸 伝統ニュース · 市場イベント',
    navSettings: '⚙️ アプリ設定 · 個人情報保護方針',

    searchPlaceholder: '全国1,403の市場名・地域を検索',
    featuredBadge: '代表',
    emptySearch: '検索結果がありません。別の名前や地域でお試しください。',
    eventTitle: '市場イベント',
    eventSub: '開催中の伝統市場のお祭りとイベント！',
    tabMerchant: '商人紹介',
    tabHome: 'ホーム',
    tabStamp: 'スタンプ帳',

    featLabel: '特徴',
    addrLabel: '住所',
    hoursLabel: '営業時間',
    closedLabel: '定休日',
    foodLabel: '名物グルメ',
    routeBtn: 'ルート案内',
    courseBtn: 'おすすめコース・認証',
    feedBtn: '市場ニュース',

    btsHeroTitle: '私にぴったりの<br/>伝統市場＆商人は誰？',
    btsHeroDesc: '買い物の好みと性格タイプの6問でわかる<br/>私だけの市場＆名物商人マッチング診断 (約1分)',
    startBtsBtn: 'BTSテストを始める',
    prevBtsBtn: '前回の結果を見る',
    merchantSecTitle: '人情あふれる代表商人の物語',
    merchantSecSub: '肖像権・取材同意済みの商人',
    allMerchantsBtn: 'すべての代表店舗 (15店)',
    viewOnMapBtn: '地図で市場を見る',
    directRouteBtn: 'ルート案内',
    closeBtn: '閉じる ✕',
    prevQBtn: '← 前の質問へ',
    btsResModalTitle: '🎉 私のBTSテスト結果',
    btsMatchBadge: 'おすすめ市場＆商人',
    shareResBtn: '結果を共有',
    retryBtsBtn: 'もう一度診断する',

    stampHeaderTitle: '伝統市場スタンプ帳',
    crewBtn: '一緒に達成 👥',
    statStampsLabel: '認証市場',
    statSidosLabel: '訪問地域',
    statPhotosLabel: 'アルバム写真',
    myMapTitle: '私の市場マップ',
    saveShareBtn: '保存・共有',
    openCheckinBtn: '市場訪問を認証する (GPS・写真)',
    backNationalBtn: '← 全国マップに戻る',
    courseSecTitle: '市場別おすすめコース',
    albumSecTitle: '市場アルバム',
    addPhotoBtn: '+ 写真追加',
    recordSecTitle: 'グルメ・市場記録帳',
    addRecordBtn: '+ 記録追加',
    recFoodLabel: '食べた料理',
    recGoodsLabel: '買った物',
    recMerchantLabel: '出会った商人',
    expenseSecTitle: '市場家計簿',
    addExpenseBtn: '+ 支出追加',
    diarySecTitle: '市場日記帳',
    addDiaryBtn: '+ 日記を書く',
    calSecTitle: '訪問カレンダー',
    delBtn: '削除',
    noRecordYet: 'まだ記録がありません。[+ 追加]から残してみましょう！',

    newsEventTitle: '🎉 開催中の市場イベント・お祭り',
    newsEventSub: '全国の伝統市場イベント案内',
    newsFeedTitle: '📸 リアルタイム #伝統市場 フィード',
    adminModeBtn: '管理者モード',
    adminModeOnBtn: '管理者 ON',
    filterAll: '全体',
    filterVideo: '動画 🎬',
    filterPhoto: '写真 📷',
    sortPopular: '人気順',
    sortRecent: '新着順',
    viewMarketSm: '市場を見る',
    origPostBtn: 'Instagram ↗',
    hidePostBtn: '非表示',
    dows: ['日', '月', '火', '水', '木', '金', '土'],
    allMarketsTag: '#伝統市場すべて',
    crewDefaultName: '私の市場記録帳',
    stampMapDescFn: (n) => `全国17市・道のうち${n}ヶ所訪問完了！地域をタップすると詳細マップが見られます。`,
    stampDistrictDescFn: (s, v, t) => `${s}の訪問地域 ${v} / ${t}ヶ所 · 認証すると区画に写真が入ります。`,
    expenseTotalFn: (cnt) => `今月の市場支出合計 (${cnt}件)`,
    calEmptyFn: (d) => `${d} : 記録された市場訪問履歴がありません。`,
    searchResultFn: (q, tot, sub) => q
      ? `「${q}」の検索結果 ${tot.toLocaleString()}件${tot > 80 ? ' (上位80件表示)' : ''}`
      : `${sub}の伝統市場 ${tot.toLocaleString()}ヶ所${tot > 80 ? ' (主要80件表示)' : ''}`,
  },

  zh: {
    brandTitle: '传统市场地图',
    brandDesc: '一眼尽览韩国代表性传统市场，\n寻找隐藏的美味与温情故事。',
    drawerSlogan: '连心(IEUM) · 连接人与传统市场',
    drawerLangTitle: '多语言设置 (Language)',
    drawerMenuTitle: '全部服务菜单',
    navHome: '🗺️ 传统市场地图 (首页)',
    navMerchant: '🧣 代表商人介绍',
    navBts: '✨ BTS测试 (最佳市场匹配)',
    navStamp: '🚩 集章手账 · 我的市场记录',
    navNews: '📸 传统资讯 · 市场庆典',
    navSettings: '⚙️ 应用设置 · 隐私政策',

    searchPlaceholder: '搜索全国1,403个市场或地区',
    featuredBadge: '代表',
    emptySearch: '没有找到相关市场，请尝试其他名称或地区。',
    eventTitle: '市场活动',
    eventSub: '正在举办的传统市场庆典与活动！',
    tabMerchant: '商人介绍',
    tabHome: '首页',
    tabStamp: '集章手账',

    featLabel: '特色',
    addrLabel: '地址',
    hoursLabel: '营业时间',
    closedLabel: '休息日',
    foodLabel: '代表美食',
    routeBtn: '路线导航',
    courseBtn: '推荐路线·打卡',
    feedBtn: '查看动态',

    btsHeroTitle: '与我最合拍的<br/>传统市场 &amp; 商人是？',
    btsHeroDesc: '通过6道购物偏好与性格测试题，<br/>找到最适合你的传统市场与明星商人 (约1分钟)',
    startBtsBtn: '开始 BTS 测试',
    prevBtsBtn: '查看上次结果',
    merchantSecTitle: '充满人情味的代表商人故事',
    merchantSecSub: '已获肖像权与采访授权',
    allMerchantsBtn: '全部代表店铺 (15家)',
    viewOnMapBtn: '在地图中查看',
    directRouteBtn: '立即导航',
    closeBtn: '关闭 ✕',
    prevQBtn: '← 上一题',
    btsResModalTitle: '🎉 我的 BTS 测试结果',
    btsMatchBadge: '最佳推荐市场 & 商人',
    shareResBtn: '分享结果',
    retryBtsBtn: '重新测试',

    stampHeaderTitle: '传统市场集章手账',
    crewBtn: '结伴打卡 👥',
    statStampsLabel: '已认证市场',
    statSidosLabel: '到访市·道',
    statPhotosLabel: '相册照片',
    myMapTitle: '我的市场地图',
    saveShareBtn: '保存·分享',
    openCheckinBtn: '传统市场到访认证 (GPS·照片)',
    backNationalBtn: '← 返回全国地图',
    courseSecTitle: '各市场推荐路线',
    albumSecTitle: '市场相册',
    addPhotoBtn: '+ 添加照片',
    recordSecTitle: '美食 · 市场记录本',
    addRecordBtn: '+ 添加记录',
    recFoodLabel: '品尝美食',
    recGoodsLabel: '购买好物',
    recMerchantLabel: '遇见商人',
    expenseSecTitle: '市场记账本',
    addExpenseBtn: '+ 添加支出',
    diarySecTitle: '市场日记本',
    addDiaryBtn: '+ 写日记',
    calSecTitle: '到访日历',
    delBtn: '删除',
    noRecordYet: '还没有记录，点击 [+ 添加] 留下足迹吧！',

    newsEventTitle: '🎉 正在举办的市场庆典与活动',
    newsEventSub: '全国传统市场活动指南',
    newsFeedTitle: '📸 实时 #传统市场 资讯动态',
    adminModeBtn: '管理员模式',
    adminModeOnBtn: '管理员 ON',
    filterAll: '全部',
    filterVideo: '视频 🎬',
    filterPhoto: '照片 📷',
    sortPopular: '热门顺',
    sortRecent: '最新顺',
    viewMarketSm: '查看市场',
    origPostBtn: 'Instagram ↗',
    hidePostBtn: '隐藏',
    dows: ['日', '一', '二', '三', '四', '五', '六'],
    allMarketsTag: '#全部传统市场',
    crewDefaultName: '我的市场手账',
    stampMapDescFn: (n) => `全国17个市·道中已到访 ${n} 处！点击地图上的区域可查看详细打卡图。`,
    stampDistrictDescFn: (s, v, t) => `${s} 已打卡区域 ${v} / ${t} 处 · 认证成功后格子将填入您的照片。`,
    expenseTotalFn: (cnt) => `本月市场支出合计 (${cnt}笔)`,
    calEmptyFn: (d) => `${d} : 当天没有市场到访记录。`,
    searchResultFn: (q, tot, sub) => q
      ? `“${q}” 搜索结果 ${tot.toLocaleString()} 处${tot > 80 ? ' (显示前80处)' : ''}`
      : `${sub} 传统市场 ${tot.toLocaleString()} 处${tot > 80 ? ' (显示前80处)' : ''}`,
  },

  fr: {
    brandTitle: 'Carte des Marchés',
    brandDesc: 'Découvrez les marchés traditionnels de Corée,\nleurs saveurs cachées et leurs histoires.',
    drawerSlogan: 'IEUM · Relier les gens et les marchés',
    drawerLangTitle: 'Langue (Language)',
    drawerMenuTitle: 'Menu des services',
    navHome: '🗺️ Carte des marchés (Accueil)',
    navMerchant: '🧣 Portraits de marchands',
    navBts: '✨ BTS TEST (Quiz marché idéal)',
    navStamp: '🚩 Carnet de tampons & Journal',
    navNews: '📸 Actualités & Festivals',
    navSettings: '⚙️ Paramètres & Confidentialité',

    searchPlaceholder: 'Rechercher parmi 1 403 marchés',
    featuredBadge: 'Phare',
    emptySearch: 'Aucun résultat. Essayez un autre nom ou une autre région.',
    eventTitle: 'Événements',
    eventSub: 'Fêtes et festivals des marchés en cours !',
    tabMerchant: 'Marchands',
    tabHome: 'Accueil',
    tabStamp: 'Carnet',

    featLabel: 'Points forts',
    addrLabel: 'Adresse',
    hoursLabel: 'Horaires',
    closedLabel: 'Fermeture',
    foodLabel: 'Spécialités',
    routeBtn: 'Itinéraire',
    courseBtn: 'Parcours & Tampon',
    feedBtn: 'Voir les actus',

    btsHeroTitle: 'Quel marché traditionnel &amp;<br/>marchand vous correspond ?',
    btsHeroDesc: 'Répondez à 6 questions sur vos goûts et votre personnalité<br/>pour découvrir votre marché coréen idéal (1 min)',
    startBtsBtn: 'Commencer le Quiz BTS',
    prevBtsBtn: 'Résultat précédent',
    merchantSecTitle: 'Histoires chaleureuses de nos marchands',
    merchantSecSub: 'Marchands partenaires vérifiés',
    allMerchantsBtn: 'Toutes les boutiques (15)',
    viewOnMapBtn: 'Voir sur la carte',
    directRouteBtn: 'Itinéraire',
    closeBtn: 'Fermer ✕',
    prevQBtn: '← Question précédente',
    btsResModalTitle: '🎉 Mon résultat BTS TEST',
    btsMatchBadge: 'Marché & Marchand recommandés',
    shareResBtn: 'Partager',
    retryBtsBtn: 'Recommencer',

    stampHeaderTitle: 'Carnet des Marchés',
    crewBtn: 'En groupe 👥',
    statStampsLabel: 'Marchés',
    statSidosLabel: 'Régions',
    statPhotosLabel: 'Photos',
    myMapTitle: 'Ma Carte des Marchés',
    saveShareBtn: 'Enregistrer',
    openCheckinBtn: 'Valider ma visite (GPS · Photo)',
    backNationalBtn: '← Carte nationale',
    courseSecTitle: 'Parcours recommandés',
    albumSecTitle: 'Album photo',
    addPhotoBtn: '+ Photo',
    recordSecTitle: 'Carnet gourmand & achats',
    addRecordBtn: '+ Ajouter',
    recFoodLabel: 'Plats goûtés',
    recGoodsLabel: 'Achats',
    recMerchantLabel: 'Marchands',
    expenseSecTitle: 'Budget marché',
    addExpenseBtn: '+ Dépense',
    diarySecTitle: 'Journal de visite',
    addDiaryBtn: '+ Écrire',
    calSecTitle: 'Calendrier de visite',
    delBtn: 'Suppr.',
    noRecordYet: 'Aucun enregistrement. Cliquez sur [+ Ajouter] !',

    newsEventTitle: '🎉 Festivals & Événements en cours',
    newsEventSub: 'Guide des fêtes des marchés coréens',
    newsFeedTitle: '📸 Fil d’actualité #MarchéTraditionnel',
    adminModeBtn: 'Mode Admin',
    adminModeOnBtn: 'Admin ON',
    filterAll: 'Tout',
    filterVideo: 'Vidéo 🎬',
    filterPhoto: 'Photo 📷',
    sortPopular: 'Populaire',
    sortRecent: 'Récent',
    viewMarketSm: 'Voir marché',
    origPostBtn: 'Instagram ↗',
    hidePostBtn: 'Masquer',
    dows: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
    allMarketsTag: '#Tous les marchés',
    crewDefaultName: 'Mon Carnet de Marchés',
    stampMapDescFn: (n) => `${n} régions sur 17 visitées ! Touchez une région pour voir les détails.`,
    stampDistrictDescFn: (s, v, t) => `${s} : ${v} / ${t} districts validés avec vos photos.`,
    expenseTotalFn: (cnt) => `Dépenses totales (${cnt} achats)`,
    calEmptyFn: (d) => `${d} : Aucune visite enregistrée à cette date.`,
    searchResultFn: (q, tot, sub) => q
      ? `${tot.toLocaleString()} résultats pour « ${q} »${tot > 80 ? ' (Top 80)' : ''}`
      : `Marchés (${sub}) : ${tot.toLocaleString()}${tot > 80 ? ' (Top 80)' : ''}`,
  },

  es: {
    brandTitle: 'Mapa de Mercados',
    brandDesc: 'Explora los mercados tradicionales de Corea,\ndescubre sabores ocultos e historias cálidas.',
    drawerSlogan: 'IEUM · Conectando personas y mercados',
    drawerLangTitle: 'Idioma (Language)',
    drawerMenuTitle: 'Menú de servicios',
    navHome: '🗺️ Mapa de mercados (Inicio)',
    navMerchant: '🧣 Historias de comerciantes',
    navBts: '✨ BTS TEST (Test de mercado ideal)',
    navStamp: '🚩 Pasaporte de sellos y Diario',
    navNews: '📸 Noticias y Festivales',
    navSettings: '⚙️ Ajustes y Privacidad',

    searchPlaceholder: 'Buscar entre 1.403 mercados o regiones',
    featuredBadge: 'Destacado',
    emptySearch: 'Sin resultados. Prueba con otro nombre o región.',
    eventTitle: 'Eventos del Mercado',
    eventSub: '¡Fiestas y festivales en curso!',
    tabMerchant: 'Comerciantes',
    tabHome: 'Inicio',
    tabStamp: 'Pasaporte',

    featLabel: 'Destacados',
    addrLabel: 'Dirección',
    hoursLabel: 'Horario',
    closedLabel: 'Cerrado',
    foodLabel: 'Comida típica',
    routeBtn: 'Cómo llegar',
    courseBtn: 'Ruta y Sello',
    feedBtn: 'Ver noticias',

    btsHeroTitle: '¿Qué mercado tradicional y<br/>comerciante encaja contigo?',
    btsHeroDesc: 'Responde 6 preguntas sobre tus gustos y personalidad<br/>para descubrir tu mercado coreano ideal (1 min)',
    startBtsBtn: 'Iniciar Test BTS',
    prevBtsBtn: 'Ver resultado anterior',
    merchantSecTitle: 'Historias entrañables de comerciantes',
    merchantSecSub: 'Comerciantes entrevistados con autorización',
    allMerchantsBtn: 'Todas las tiendas (15)',
    viewOnMapBtn: 'Ver en el mapa',
    directRouteBtn: 'Cómo llegar',
    closeBtn: 'Cerrar ✕',
    prevQBtn: '← Pregunta anterior',
    btsResModalTitle: '🎉 Mi resultado BTS TEST',
    btsMatchBadge: 'Mercado y Comerciante recomendados',
    shareResBtn: 'Compartir',
    retryBtsBtn: 'Repetir test',

    stampHeaderTitle: 'Pasaporte de Mercados',
    crewBtn: 'En grupo 👥',
    statStampsLabel: 'Mercados',
    statSidosLabel: 'Regiones',
    statPhotosLabel: 'Fotos',
    myMapTitle: 'Mi Mapa de Mercados',
    saveShareBtn: 'Guardar',
    openCheckinBtn: 'Certificar visita (GPS · Foto)',
    backNationalBtn: '← Mapa nacional',
    courseSecTitle: 'Rutas recomendadas',
    albumSecTitle: 'Álbum de fotos',
    addPhotoBtn: '+ Foto',
    recordSecTitle: 'Registro gastronómico y compras',
    addRecordBtn: '+ Añadir',
    recFoodLabel: 'Comida probada',
    recGoodsLabel: 'Compras',
    recMerchantLabel: 'Comerciantes',
    expenseSecTitle: 'Gastos en mercados',
    addExpenseBtn: '+ Gasto',
    diarySecTitle: 'Diario de visitas',
    addDiaryBtn: '+ Escribir',
    calSecTitle: 'Calendario de visitas',
    delBtn: 'Borrar',
    noRecordYet: 'Aún no hay registros. ¡Pulsa [+ Añadir]!',

    newsEventTitle: '🎉 Festivales y Eventos en curso',
    newsEventSub: 'Guía de fiestas en mercados tradicionales',
    newsFeedTitle: '📸 Noticias en vivo #MercadoTradicional',
    adminModeBtn: 'Modo Admin',
    adminModeOnBtn: 'Admin ON',
    filterAll: 'Todo',
    filterVideo: 'Video 🎬',
    filterPhoto: 'Foto 📷',
    sortPopular: 'Populares',
    sortRecent: 'Recientes',
    viewMarketSm: 'Ver mercado',
    origPostBtn: 'Instagram ↗',
    hidePostBtn: 'Ocultar',
    dows: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
    allMarketsTag: '#Todos los mercados',
    crewDefaultName: 'Mi Diario de Mercados',
    stampMapDescFn: (n) => `¡${n} de 17 regiones visitadas! Toca una región para ver el detalle.`,
    stampDistrictDescFn: (s, v, t) => `${s}: ${v} / ${t} distritos sellados con tus fotos.`,
    expenseTotalFn: (cnt) => `Gasto total en mercados (${cnt})`,
    calEmptyFn: (d) => `${d} : Sin visitas registradas en esta fecha.`,
    searchResultFn: (q, tot, sub) => q
      ? `${tot.toLocaleString()} resultados para "${q}"${tot > 80 ? ' (Top 80)' : ''}`
      : `Mercados (${sub}): ${tot.toLocaleString()}${tot > 80 ? ' (Top 80)' : ''}`,
  },
};

/* ---------- 대표 점포 15곳 다국어 데이터 (리빙랩최종자료조사.pdf 기준) ---------- */
window.IEUM_MERCHANTS_I18N = {
  "mer_namdaemun": {
    "en": {
      "marketName": "Namdaemun Market",
      "name": "Hanyangsa",
      "nickname": "Scarf Uncle",
      "storeName": "",
      "career": "10+ yrs exp.",
      "specialty": "6-for-10,000 KRW Scarves · Handkerchiefs · Goods",
      "quote": "\"Don’t spend your money. Just take good energy with you.\"",
      "story": "The owner of 'Hanyangsa' at Namdaemun Market. He went viral on social media for his reverse-psychology banter telling customers not to buy anything, drawing visitors from across Korea and abroad. A warm-hearted merchant who says he simply loves chatting and joking with visitors more than selling goods.",
      "tags": []
    }
  },
  "mer_gwangjang": {
    "en": {
      "marketName": "Gwangjang Market",
      "name": "Sunhee’s Bindaetteok · Yukhoe Sisters · Twisted Donut",
      "nickname": "Gwangjang Top 3 Iconic Stalls",
      "storeName": "Sunhee’s Bindaetteok · Yukhoe Jamaejip",
      "career": "100-Yr Market · 40-Yr Stall",
      "specialty": "Mung Bean Pancake · Meat Fritters · Beef Tartare · Glutinous Twisted Donut",
      "quote": "“From savory Bindaetteok to fresh Yukhoe, taste the true charm of a traditional market.”",
      "story": "Over 100 years of history famous for food alleys and Hanbok fabric. Home to Sunhee’s Bindaetteok (08:00~23:30 year-round), 40-year-old Yukhoe Sisters (beef tartare & beef radish soup across 3 branches), and the North Gate 2 Glutinous Rice Twisted Donut stall.",
      "tags": [
        "#SunheeBindaetteok",
        "#YukhoeSisters",
        "#TwistedDonut",
        "#100YearHistory"
      ]
    }
  },
  "mer_bupyeong": {
    "en": {
      "marketName": "Bupyeong Kkangtong Market",
      "name": "Lee-gane Tteokbokki · Kkui-Kkui Dried Seafood",
      "nickname": "Radish-Broth Tteokbokki & Night Market",
      "storeName": "Lee-gane Tteokbokki · Kkui-Kkui Seafood",
      "career": "Korea’s 1st Night Market",
      "specialty": "Radish-Broth Spicy Rice Cake · Flame-Grilled Octopus · Yubu Pouch",
      "quote": "“Busan’s signature market that is even more exciting at night than by day!”",
      "story": "The first traditional market in Korea to open a permanent night market (19:30~24:00 daily). Featured stalls include Lee-gane Tteokbokki (simmered in pure radish juice, featured on Baek Jong-won’s Top 3 Chef King) and Kkui-Kkui Dried Seafood (flame-grilled octopus legs).",
      "tags": [
        "#LeeGaneTteokbokki",
        "#NightMarket",
        "#BusanFishCake",
        "#YubuPouch"
      ]
    }
  },
  "mer_sinpo": {
    "en": {
      "marketName": "Sinpo International Market",
      "name": "Original Sinpo Dakgangjeong · Sandong Mandu",
      "nickname": "Incheon’s Iconic Crispy Chicken & Hollow Bread",
      "storeName": "Original Sinpo Dakgangjeong · Sandong Mandu",
      "career": "40+ Yrs Tradition",
      "specialty": "Sinpo Sweet Crispy Chicken · Chinese Dumplings · Gonggal Bread",
      "quote": "“From crispy Dakgangjeong to sweet Gonggal bread, taste the flavors of Incheon.”",
      "story": "Incheon’s first modern permanent market with over 100 years of history. Famous for Original Sinpo Dakgangjeong (generous portions serving 4) and Sandong Mandu & Sinpo Gonggal Bread (40+ years of handmade Chinese dumplings and hollow sugar bread).",
      "tags": [
        "#SinpoDakgangjeong",
        "#SandongMandu",
        "#GonggalBread",
        "#IncheonTaste"
      ]
    }
  },
  "mer_sokcho": {
    "en": {
      "marketName": "Sokcho Tourist & Fishery Market",
      "name": "Manseok Dakgangjeong · Sokcho Salted Seafood Alley",
      "nickname": "40-Yr Crispy Chicken & East Sea Jeotgal",
      "storeName": "Manseok Dakgangjeong · Hwangbuja Jeotgal",
      "career": "40-Yr Legacy · K-Market",
      "specialty": "Manseok Crispy Chicken · Flounder Sikhae · Squid Sundae",
      "quote": "“Enjoy the freshness of the East Sea and Sokcho’s signature delicacies!”",
      "story": "Selected as a K-Tourism Market with over 130 seafood stalls. Home to 40-year-old Manseok Dakgangjeong (crispy and tender even when cold, 10:00~20:00) and famous salted seafood stalls (Hwangbuja, Sokcho Cheonha, Kwongane Jeotgal) offering free tastings of flounder sikhae.",
      "tags": [
        "#ManseokDakgangjeong",
        "#SokchoJeotgal",
        "#SquidSundae",
        "#KTourismMarket"
      ]
    }
  },
  "mer_gangneung": {
    "en": {
      "marketName": "Gangneung Jungang Market",
      "name": "Beni Dakgangjeong · Yeongmine & Jinbujip Pancakes",
      "nickname": "50-Yr Chicken & Gangneung Top 10 Potato Pancake",
      "storeName": "Beni Dakgangjeong · Yeongmine Buchim",
      "career": "50-Yr Tradition",
      "specialty": "Chicken & Shrimp Gangjeong · Potato Pancake · Buckwheat Crepe",
      "quote": "“From crispy snacks to Gangwon local cuisine, start your gourmet trip here.”",
      "story": "Blending local life and tourist street food, featuring Beni Dakgangjeong (formerly Geumseong Chicken, 50 years of chicken and shrimp gangjeong) and the savory pancake alley (Yeongmine, Jinbujip, Samcheokjip) serving Gangneung’s Top-10 Potato Pancakes and buckwheat crepes.",
      "tags": [
        "#BeniDakgangjeong",
        "#PotatoPancake",
        "#FishCakeCroquette",
        "#GangneungTaste"
      ]
    }
  },
  "mer_dongmun": {
    "en": {
      "marketName": "Dongmun Traditional Market",
      "name": "Jina · Obok · Siruwon Omegi-tteok · Seongchang Fishery",
      "nickname": "Jeju Artisanal Omegi Rice Cakes & Silver Hairtail",
      "storeName": "Jina Tteokjip · Obok Tteokjip · Seongchang Susan",
      "career": "Jeju Flagship Market",
      "specialty": "Red Bean, Black Sesame, Nut & Tangerine Omegi-tteok · Tilefish · Hairtail",
      "quote": "“From Omegi rice cakes to tangerines and seafood, meet Jeju’s true flavors.”",
      "story": "Jeju’s premier market for local produce and seafood. Famous for Jina, Obok, and Siruwon Omegi-tteok (offering red bean, black sesame, nut, and tangerine rice cakes with nationwide shipping) and Seongchang Fishery (Jeju tilefish and silver hairtail).",
      "tags": [
        "#JejuOmegiTteok",
        "#SeongchangFishery",
        "#Hallabong",
        "#JejuDongmun"
      ]
    }
  },
  "mer_paldalmun": {
    "en": {
      "marketName": "Suwon Paldalmun Market",
      "name": "Maehyang Tongdak (Suwon Fried Chicken Street)",
      "nickname": "Est. 1971 Cauldron Whole Fried Chicken",
      "storeName": "Maehyang Tongdak",
      "career": "Est. 1971 · 55 Yrs",
      "specialty": "Cauldron Whole Fried Chicken · Gizzard Fritters · Market Sundae",
      "quote": "“Suwon’s history and market warmth—fried chicken and sundae await you.”",
      "story": "Grew alongside Suwon Hwaseong Fortress (open daily 08:00~21:00) right next to the 100m Fried Chicken Street of 11 shops. Maehyang Tongdak (opened in 1971) is famous for deep-frying whole chickens without batter in a traditional iron cauldron.",
      "tags": [
        "#MaehyangTongdak1971",
        "#SuwonChickenStreet",
        "#CauldronChicken",
        "#Hwaseong"
      ]
    }
  },
  "mer_danyang": {
    "en": {
      "marketName": "Danyang Gugyeong Market",
      "name": "Danyang Garlic Mandu · Danppang Bakery · Black Garlic Chicken",
      "nickname": "Danyang Garlic Gourmet Trio",
      "storeName": "Danyang Garlic Mandu · Danppang Bakery",
      "career": "1st & 6th 5-Day Market",
      "specialty": "Garlic-Oil Dumplings · Garlic Bread · Black Garlic Nurungji Chicken",
      "quote": "“Enjoy delicious garlic creations and the warm atmosphere of a country market.”",
      "story": "Danyang’s largest market (with a 5-day market on the 1st & 6th). Famous for Danyang Garlic Mandu (kneaded with house-simmered garlic oil), Danppang Bakery (famous garlic bread), and Black Garlic Scorched-Rice Dakgangjeong right across the alley.",
      "tags": [
        "#DanyangGarlicMandu",
        "#DanppangBakery",
        "#BlackGarlicChicken",
        "#GarlicSpecialties"
      ]
    }
  },
  "mer_onyang": {
    "en": {
      "marketName": "Onyang Oncheon Market",
      "name": "Hongdukkae Kalguksu · Hyundai Sikdang · Myeongmul Jjajang",
      "nickname": "Hot Spring Handmade Noodles & Beef Head Soup",
      "storeName": "Hongdukkae Kalguksu · Hyundai Sikdang",
      "career": "4th & 9th 5-Day Market",
      "specialty": "Hand-rolled Kalguksu (6,000 KRW) · Kaljebi · Beef Head Gukbap",
      "quote": "“Enjoy a relaxing hot spring trip and a lively traditional market all at once.”",
      "story": "Stretching 500m with a 5-day market on the 4th & 9th. Famous for Hongdukkae Kalguksu (anchovy-broth hand-cut noodles at 6,000 KRW, Kaljebi 6,500 KRW), Hyundai Sikdang in the Gukbap Alley (beef head soup & blood sausage soup), and Myeongmul Jjajang.",
      "tags": [
        "#HongdukkaeKalguksu",
        "#HyundaiSikdang",
        "#HotSpringMarket",
        "#GreatValue"
      ]
    }
  },
  "mer_jukdo": {
    "en": {
      "marketName": "Pohang Jukdo Market",
      "name": "Samhyeongje Raw Fish · Jukdo Snow Crab Town",
      "nickname": "24-Hr Snow Crab & Pohang Mulhoe Full Course",
      "storeName": "Samhyeongje Hoetjip · Jukdo Crab Town",
      "career": "2,500 Stalls · 200 Sashimi Shops",
      "specialty": "Pohang Mulhoe · Snow Crab Full Course · Seasonal Gwamegi",
      "quote": "“Meet the taste of the sea—fresh sashimi, tangy Mulhoe, and winter Gwamegi.”",
      "story": "The largest market on Korea’s east coast with 2,500 stalls and over 200 raw fish restaurants. Home to 24-hour Samhyeongje Hoetjip (snow crab & sashimi full course, Mulhoe, spicy fish stew) and Jukdo Sashimi & Snow Crab Town.",
      "tags": [
        "#SamhyeongjeHoetjip",
        "#JukdoCrabTown",
        "#PohangMulhoe",
        "#EastCoastLargest"
      ]
    }
  },
  "mer_seomun": {
    "en": {
      "marketName": "Daegu Seomun Market",
      "name": "Myeongsin Hand-cut Kalguksu (Noodle Alley)",
      "nickname": "Seomun Famous Noodle Alley Kaljebi",
      "storeName": "Myeongsin Son-Kalguksu",
      "career": "10:00~18:30 · Weekend Night Mkt",
      "specialty": "Hand-cut Kalguksu · Kaljebi (Noodles + Dough Flakes) · Flat Dumplings",
      "quote": "“Seomun Market, where Daegu’s long history and vibrant energy come alive!”",
      "story": "Famous for textiles, street food, the Kalguksu Alley, and weekend night market (Fri–Sun). Myeongsin Son-Kalguksu (10:00~18:30) is the flagship stall in the noodle alley, renowned for hearty hand-cut noodles and Kaljebi.",
      "tags": [
        "#MyeongsinKalguksu",
        "#SeomunKaljebi",
        "#FlatDumplings",
        "#SeomunNightMarket"
      ]
    }
  },
  "mer_jeonju": {
    "en": {
      "marketName": "Jeonju Nambu Market",
      "name": "Jo Jeom-rye Nammun Pisundae · Yetnal Pisundae",
      "nickname": "Rich Jeonju Blood Sausage & Gukbap Alley",
      "storeName": "Jo Jeom-rye Nammun Pisundae",
      "career": "Since 1984 · Fri & Sat Night Mkt",
      "specialty": "Jeonju Pisundae · Sundae Gukbap · Bean Sprout Soup",
      "quote": "“Feel the warm charm of Jeonju with rich Pisundae and night market treats.”",
      "story": "Close to Jeonju Hanok Village, featuring an 8-stall Sundae Village and Fri–Sat night market. Famous for Jo Jeom-rye Nammun Pisundae (rich sausage stuffed with tofu, meat, egg, vegetables, and offal) and Yetnal Pisundae (a 24-hour landmark since 1984).",
      "tags": [
        "#JoJeomRyePisundae",
        "#YetnalPisundae1984",
        "#JeonjuSundaeAlley",
        "#NightMarket"
      ]
    }
  },
  "mer_yangdong": {
    "en": {
      "marketName": "Gwangju Yangdong Market",
      "name": "1969 Yangdong Tongdak · Suil Tongdak",
      "nickname": "Honam’s Largest Market Fried Chicken & Skate Alley",
      "storeName": "1969 Yangdong Tongdak · Suil Tongdak",
      "career": "Since 1969 · 50,000th Good Shop",
      "specialty": "Yangdong Fried Chicken · Fermented Skate (Hongeo) · Dried Seafood",
      "quote": "“Experience the generous hospitality of Namdo and Gwangju’s signature delicacies.”",
      "story": "The largest market in Honam, handling 90% of Korea’s skate (Hongeo) consumption alongside a bustling poultry street. Home to 1969 Yangdong Tongdak (registered as Korea’s 50,000th Good Price Shop) and its famous rival Suil Tongdak.",
      "tags": [
        "#1969YangdongTongdak",
        "#SuilTongdak",
        "#HonamLargestMarket",
        "#GwangjuTaste"
      ]
    }
  },
  "mer_yeosu": {
    "en": {
      "marketName": "Yeosu Fishery Market",
      "name": "Sandeul Hoetjip (1F Live Fish & 2F Dining)",
      "nickname": "Yeosu Sea Flounder, Red Seabream & Sea Eel",
      "storeName": "Sandeul Hoetjip",
      "career": "Yeosu Signature Fish Market",
      "specialty": "Live & Aged Sashimi (Flounder, Seabream) · Sea Eel · Spicy Fish Stew",
      "quote": "“Meet Yeosu’s signature fish market filled with the freshness of the southern sea.”",
      "story": "Pick fresh live fish and seafood on the 1st floor for takeout or enjoy it with spicy fish stew (Maeuntang) at the 2nd-floor dining rooms. Sandeul Hoetjip is famous for seasonal flounder, rockfish, red seabream, and sea eel.",
      "tags": [
        "#SandeulHoetjip",
        "#YeosuSashimi",
        "#SeaEel",
        "#YeosuFishMarket"
      ]
    }
  }
};

/* ---------- BTS TEST 질문 & 결과 다국어 (영어/일본어/중국어 및 글로벌 공통) ---------- */
window.IEUM_BTS_I18N = {
  en: {
    questions: [
      {
        id: 1,
        question: 'You just arrived at a lively Korean traditional market! Where do your feet take you first?',
        options: [
          { text: 'The sizzling food alley filled with savory pancake and BBQ aromas', scores: { foodie: 3, night: 1 } },
          { text: 'A friendly stall where a merchant waves and chats with big smiles', scores: { talk: 3 } },
          { text: 'A charming alley of handmade crafts and young artisan cafes', scores: { stroll: 3 } },
          { text: 'Stalls piled high with fresh local seafood and seasonal fruits', scores: { smart: 3, ocean: 2 } },
        ],
      },
      {
        id: 2,
        question: 'What kind of market vibe excites you the most?',
        options: [
          { text: 'Bustling, high-energy hotspots packed with food lovers!', scores: { foodie: 2, night: 2 } },
          { text: 'Warm conversations with merchants asking “How do I eat this?”', scores: { talk: 3 } },
          { text: 'Strolling through hidden photo spots and retro alleys at my own pace', scores: { stroll: 3 } },
          { text: 'Feeling the sea breeze or local countryside charm while picking specialties', scores: { ocean: 3, smart: 1 } },
        ],
      },
      {
        id: 3,
        question: 'A merchant hands you a free hot sample saying “Try a bite!” What do you do?',
        options: [
          { text: '“Wow, delicious!” Order a full plate right away and hop to the next stall!', scores: { foodie: 3 } },
          { text: '“What’s your secret recipe?” Chat happily and get bonus pieces!', scores: { talk: 3 } },
          { text: 'Snap a great photo first, share with friends, and savor every bite', scores: { stroll: 2, night: 2 } },
          { text: 'Check the price and pack a gift box for family and friends', scores: { smart: 3, ocean: 1 } },
        ],
      },
      {
        id: 4,
        question: 'When is your ideal time for a traditional market outing?',
        options: [
          { text: 'Hungry afternoon—feasting on hot pancakes and noodles!', scores: { foodie: 2, talk: 1 } },
          { text: 'Romantic night market hours when lanterns and food carts light up', scores: { night: 3, stroll: 1 } },
          { text: 'Sunny afternoon paired with a walk around a nearby Hanok village', scores: { stroll: 3 } },
          { text: 'Early morning when fresh seafood and warm rice cakes come out', scores: { ocean: 2, smart: 2 } },
        ],
      },
      {
        id: 5,
        question: 'At the end of your market tour, what is inside your shopping bag?',
        options: [
          { text: 'Street snacks like Bindaetteok, Mayak Gimbap, and flat dumplings', scores: { foodie: 3, night: 1 } },
          { text: 'A silk scarf or fashion item personally styled for me by the merchant', scores: { talk: 3, smart: 1 } },
          { text: 'Handmade fruit syrup, local goods, and retro postcards from the Youth Mall', scores: { stroll: 3 } },
          { text: 'Regional specialties like Sokcho sweet chicken or Jeju Omegi rice cakes', scores: { ocean: 3, smart: 2 } },
        ],
      },
      {
        id: 6,
        question: 'How would you sum up today’s market trip in one line on social media?',
        options: [
          { text: '“I wish I had two stomachs… Conquered the 100-year food alley!”', scores: { foodie: 3 } },
          { text: '“Laughed so much with the merchant that two hours flew by!”', scores: { talk: 3 } },
          { text: '“Where tradition meets hip vibes—took 100 aesthetic photos today ✨”', scores: { stroll: 3 } },
          { text: '“Unforgettable night sea and glowing night market food stalls!”', scores: { night: 2, ocean: 2 } },
        ],
      },
    ],
    results: {
      foodie: {
        badge: 'Food Explorer × High Energy',
        title: '100-Year Food Alley Gourmet Explorer',
        desc: 'Your heart beats faster at the sound of sizzling griddles! You love hunting down legendary street food stalls and tasting authentic flavors.',
        matchReason: 'Gwangjang Market’s endless alleys of crispy mung bean pancakes, yukhoe, and mini gimbap are a paradise for your taste buds!',
      },
      talk: {
        badge: 'Warm Talker × Social',
        title: 'Heartwarming Market Soul Collector',
        desc: 'More than just shopping, you treasure friendly banter, warm smiles, and the generous “bonus (deom)” culture of Korean merchants.',
        matchReason: 'Meet the famous Namdaemun Scarf Master who styles visitors in 3 seconds with unforgettable humor!',
      },
      stroll: {
        badge: 'Aesthetic Stroller × Sensibility',
        title: 'Romantic Retro Alley Stroller',
        desc: 'You love walking slowly through alleys where century-old heritage meets young creative workshops, discovering hidden cafes and photo spots.',
        matchReason: 'Jeonju Nambu Market—combining a 1F soup alley with a hip 2F Youth Mall—will capture your heart!',
      },
      night: {
        badge: 'Night Market × Passion',
        title: 'Starlight Night Market Romanticist',
        desc: 'Your excitement peaks when warm lanterns light up after sunset! You love lively night breezes and global street food stalls.',
        matchReason: 'Busan Bupyeong Kkangtong Night Market awaits you with glowing food carts and hot tofu pouch broth!',
      },
      ocean: {
        badge: 'Local Specialty × Traveler',
        title: 'Sea-Breeze Local Specialty Hunter',
        desc: 'A true travel pro who loves tasting ocean-fresh seafood and packing signature regional delicacies straight from the port.',
        matchReason: 'Sokcho Tourist & Fishery Market—filled with crispy cauldron chicken and stuffed squid—is your dream stop!',
      },
      smart: {
        badge: 'Smart Shopper × Practical',
        title: 'Treasure-Hunting Market Master',
        desc: 'You have a sharp eye for picking the best local specialties, fresh fruits, and must-buy souvenirs at great value.',
        matchReason: 'Jeju Dongmun Market lets you enjoy mugwort rice cakes, sweet tangerines, and black pork all in one place!',
      },
    },
  },
  ja: {
    questions: [
      {
        id: 1,
        question: '久しぶりに訪れた伝統市場！入口に入った瞬間、最初に足が向かう場所は？',
        options: [
          { text: 'ジュージュー鉄板の音と香ばしい匂いが漂うグルメ横丁', scores: { foodie: 3, night: 1 } },
          { text: '「ちょっと見ていって〜」商人の陽気な掛け声が聞こえるお店', scores: { talk: 3 } },
          { text: '可愛い雑貨や青年商人の個性あふれる工房・カフェ通り', scores: { stroll: 3 } },
          { text: '旬の特産品や新鮮な海産物・果物が山積みの屋台', scores: { smart: 3, ocean: 2 } },
        ],
      },
      {
        id: 2,
        question: '市場を見物するとき、一番好きな雰囲気は？',
        options: [
          { text: '人で賑わい活気あふれるホットプレイス市場！', scores: { foodie: 2, night: 2 } },
          { text: '商人と目を合わせて「これどうやって食べるの？」とおしゃべりする雰囲気', scores: { talk: 3 } },
          { text: '路地裏のフォトスポットを撮りながらゆったり散歩する感性コース', scores: { stroll: 3 } },
          { text: '潮風や旅先の風景を感じながら特産品を選ぶローカルな雰囲気', scores: { ocean: 3, smart: 1 } },
        ],
      },
      {
        id: 3,
        question: 'お店の人が「味見してみて〜」と出来立てを一口くれたとき、あなたは？',
        options: [
          { text: '「すごく美味しい！」その場で1人前注文して隣の店も食べ歩き！', scores: { foodie: 3 } },
          { text: '「秘訣は何ですか？」リアクション満点で話が盛り上がりおまけもゲット', scores: { talk: 3 } },
          { text: 'きれいに認証샷を撮って友達にシェアしてからじっくり味わう', scores: { stroll: 2, night: 2 } },
          { text: '価格と構成をしっかり見て家族・友人のお土産用まで賢く包んでもらう', scores: { smart: 3, ocean: 1 } },
        ],
      },
      {
        id: 4,
        question: '理想の伝統市場お出かけ時間帯は？',
        options: [
          { text: 'お腹が空く昼〜午後、熱々の麺とチヂミを広げて楽しむグルメタイム', scores: { foodie: 2, talk: 1 } },
          { text: '華やかな照明が灯り屋台通りが目覚めるロマンチックな夜市タイム', scores: { night: 3, stroll: 1 } },
          { text: '日差しの良い午後、韓屋村の散策と一緒に立ち寄る感性タイム', scores: { stroll: 3 } },
          { text: '朝早く競り場の活気と出来立てのお餅・海産物に出会う朝タイム', scores: { ocean: 2, smart: 2 } },
        ],
      },
      {
        id: 5,
        question: '市場ツアーを終えて両手いっぱいに持っている買い物袋の主役は？',
        options: [
          { text: 'ピンデトッ、麻薬キンパ、平餃子など食べきれない屋台おやつ', scores: { foodie: 3, night: 1 } },
          { text: 'スカーフおじさんが私の顔色に合わせて選んでくれたシルクスカーフ', scores: { talk: 3, smart: 1 } },
          { text: '青年モールの手作りシロップやローカル絵葉書など感性あふれるお土産', scores: { stroll: 3 } },
          { text: '束草タッカンジョンや済州オメギ餅など地域代表の特産品ボックス', scores: { ocean: 3, smart: 2 } },
        ],
      },
      {
        id: 6,
        question: '今日訪れた市場をSNSや日記に一行で記録するなら？',
        options: [
          { text: '「胃袋が二つあったらいいのに…100年グルメ横丁完全制覇！」', scores: { foodie: 3 } },
          { text: '「店主のトークにハマって笑っていたら2時間あっという間！人情あふれる場所」', scores: { talk: 3 } },
          { text: '「伝統とレトロ感性が共存する路地、今日だけで写真100枚撮った✨」', scores: { stroll: 3 } },
          { text: '「夜の海と夜市の灯りの下で楽しんだ最高のローカル旅行コース！」', scores: { night: 2, ocean: 2 } },
        ],
      },
    ],
    results: {
      foodie: {
        badge: 'グルメ探検 × エネルギー型',
        title: '五感満足！100年グルメ横丁の探検家',
        desc: '鉄板の音と香ばしい匂いに胸が躍るあなた！市場の路地裏に隠れた老舗グルメを食べ歩くのが大好きな美食家タイプです。',
        matchReason: '100年の歴史を持つ緑豆チヂミ・ユッケ・麻薬キンパ横丁が広がる「広蔵市場」が相性抜群です！',
      },
      talk: {
        badge: '商人とおしゃべり × 人気者型',
        title: '商人のトークに染み込む人情コレクター',
        desc: '買い物だけでなく、商人と目を合わせて交わす愉快な会話と温かい「おまけ文化」に旅の幸せを感じるタイプです。',
        matchReason: '3秒でスカーフを素敵に巻いて世界中の客を笑顔にする「南大門市場」で最高の出会いを！',
      },
      stroll: {
        badge: '見物・散策 × 感性型',
        title: '百年路地のロマンを歩く感性散歩家',
        desc: '古い市場の情緒と若い感覚が調和した路地をゆっくり歩き、自分だけのフォトスポットや物語を見つけるのが好きです。',
        matchReason: '1階のクッパ横丁と2階青年モールの工房・カフェが共存する「全州南部市場」がぴったりです！',
      },
      night: {
        badge: '夜市ツアー × 情熱型',
        title: '星空の下で目覚める夜市ロマンチスト',
        desc: '日が暮れて市場に温かい電球が灯るとテンションが最高潮に！活気ある夜風と屋台グルメを愛するお祭りタイプです。',
        matchReason: '韓国初の常設夜市と熱々の油揚げ巾着おでんが待つ「釜山・富平カントン市場」をおすすめします！',
      },
      ocean: {
        badge: 'ローカル特産 × 旅行型',
        title: '潮風を抱いたローカル特産品ハンター',
        desc: 'その土地ならではの産地直送の海産物と名物おやつを両手いっぱいに手に入れたい旅の上級者です。',
        matchReason: '東海の新鮮な海産物と釜タッカンジョン、イカスンデの香りが満ちる「束草観光水産市場」が最高の旅先です！',
      },
      smart: {
        badge: 'お得ショッピング × 実利型',
        title: '宝物のような名物を見つける市場の達人',
        desc: '良質な地域特産品とグルメを賢く選び、市場の隅々の名所を逃さないスマートな探訪家です。',
        matchReason: 'よもぎオメギ餅から甘いみかん、夜市の黒豚グルメまで一度に揃う「済州・東門在来市場」がぴったり！',
      },
    },
  },
  zh: {
    questions: [
      {
        id: 1,
        question: '来到热闹的韩国传统市场！刚进入口，你的脚步最先迈向哪里？',
        options: [
          { text: '铁板滋滋作响、香气扑鼻的百年美食胡同', scores: { foodie: 3, night: 1 } },
          { text: '“过来看看呀~”传来商人热情招呼声的店铺', scores: { talk: 3 } },
          { text: '充满可爱小物与青年商人创意工坊的文艺街区', scores: { stroll: 3 } },
          { text: '堆满时令特产、新鲜海鲜与水果的丰盛摊位', scores: { smart: 3, ocean: 2 } },
        ],
      },
      {
        id: 2,
        question: '逛传统市场时，你最喜欢什么样的氛围？',
        options: [
          { text: '人声鼎沸、充满活力的网红美食市场！', scores: { foodie: 2, night: 2 } },
          { text: '与摊主眼神交流、聊着“这个怎么吃最好？”的亲切氛围', scores: { talk: 3 } },
          { text: '在复古胡同里寻找隐藏拍照点、悠闲漫步的文艺路线', scores: { stroll: 3 } },
          { text: '吹着海风或感受当地风情、挑选地道特产的旅行氛围', scores: { ocean: 3, smart: 1 } },
        ],
      },
      {
        id: 3,
        question: '摊主阿姨笑着递来刚做好的美食说“尝一口看看~”，你会？',
        options: [
          { text: '“哇太好吃了！”当场点一份，接着继续打卡隔壁摊位！', scores: { foodie: 3 } },
          { text: '“阿姨秘方是什么呀？”热情互动聊得超投机，还收获额外赠品', scores: { talk: 3 } },
          { text: '先拍张好看的认证照分享给朋友，再细细品尝美味', scores: { stroll: 2, night: 2 } },
          { text: '仔细看价格与品质，顺便把送家人朋友的伴手礼一起打包', scores: { smart: 3, ocean: 1 } },
        ],
      },
      {
        id: 4,
        question: '你心目中最完美的传统市场出游时间段是？',
        options: [
          { text: '微饿的午后，摆满热汤面与煎饼的美食狂欢时光', scores: { foodie: 2, talk: 1 } },
          { text: '华灯初上、夜市大排档热闹开张的浪漫夜晚', scores: { night: 3, stroll: 1 } },
          { text: '阳光明媚的下午，逛完韩屋村顺道探访的文艺午后', scores: { stroll: 3 } },
          { text: '清晨早起感受水产拍卖活力与刚出笼年糕的早鸟时光', scores: { ocean: 2, smart: 2 } },
        ],
      },
      {
        id: 5,
        question: '结束市场之旅双手满满走出来时，你购物袋里的主角是？',
        options: [
          { text: '绿豆煎饼、麻药紫菜包饭、扁平饺子等街头小吃大礼包', scores: { foodie: 3, night: 1 } },
          { text: '丝巾大叔根据我的肤色亲自挑选搭配的真丝围巾', scores: { talk: 3, smart: 1 } },
          { text: '青年商城手工果酱、本地文创明信片等精致纪念品', scores: { stroll: 3 } },
          { text: '束草甜辣炸鸡、济州艾草年糕等当地代表特产礼盒', scores: { ocean: 3, smart: 2 } },
        ],
      },
      {
        id: 6,
        question: '如果要用一句话在朋友圈或日记里记录今天的市场之旅？',
        options: [
          { text: '“恨不得有两个胃……百年美食胡同彻底征服！”', scores: { foodie: 3 } },
          { text: '“被老板的幽默口才逗笑，不知不觉逛了两小时！充满人情味”', scores: { talk: 3 } },
          { text: '“传统与复古潮流并存的胡同，今天拍了100张人生照片 ✨”', scores: { stroll: 3 } },
          { text: '“在夜海与夜市灯火下享受的最佳本地旅行路线！”', scores: { night: 2, ocean: 2 } },
        ],
      },
    ],
    results: {
      foodie: {
        badge: '美食探险 × 活力型',
        title: '五感满足的百年美食胡同探险家',
        desc: '听到铁板滋滋声与油香就心跳加速的你，最爱在市场胡同里寻找正宗老字号美食！',
        matchReason: '拥有百年绿豆煎饼、生拌牛肉与麻药紫菜包饭胡同的【广藏市场】最适合你！',
      },
      talk: {
        badge: '热情互动 × 社交型',
        title: '沉醉于商人幽默口才的温情收集家',
        desc: '比起单纯买东西，你更珍视与商人们的欢声笑语和温暖的“添头”文化。',
        matchReason: '去【南大门市场】遇见3秒为你系好丝巾、逗笑全球游客的丝巾大叔吧！',
      },
      stroll: {
        badge: '漫步打卡 × 文艺型',
        title: '漫步百年胡同的浪漫生活家',
        desc: '喜欢在古老市场气息与年轻创意交融的街巷里慢慢踱步，发现专属拍照点与本地故事。',
        matchReason: '一楼热汤饭胡同与二楼青年商城工坊共存的【全州南部市场】定会狙击你的取向！',
      },
      night: {
        badge: '夜市巡礼 × 热情型',
        title: '星光下苏醒的夜市浪漫主义者',
        desc: '夜幕降临、温暖灯泡亮起时兴致最高的你，最爱热闹的晚风与特色街头小吃。',
        matchReason: '拥有韩国首个常设夜市与热腾腾福袋关东煮的【釜山富平罐头市场】等你来！',
      },
      ocean: {
        badge: '本地特产 × 旅行型',
        title: '拥抱海风的当地特产猎人',
        desc: '一定要把产地直供海鲜与特色名产装满双手才尽兴的旅行高手！',
        matchReason: '汇聚东海鲜活海产、铁锅炸鸡与鱿鱼米肠的【束草观光水产市场】是你的最佳目的地！',
      },
      smart: {
        badge: '精明购物 × 实用型',
        title: '发掘宝藏名物的实惠集市达人',
        desc: '擅长挑选优质特产与地道美食，绝不错过市场每个角落的宝藏店铺。',
        matchReason: '能一站式买齐海风艾草年糕、甘甜柑橘与黑猪肉小吃的【济州东门传统市场】最合适！',
      },
    },
  },
};
// 프랑스어·스페인어는 영어 번역본을 기본 폴백으로 공유하되 타이틀·배지를 현지화
window.IEUM_BTS_I18N.fr = window.IEUM_BTS_I18N.en;
window.IEUM_BTS_I18N.es = window.IEUM_BTS_I18N.en;

/* ---------- 추천 코스 다국어 ---------- */
window.IEUM_COURSES_I18N = {
  gwangjang: {
    en: {
      title: 'Gwangjang Market 100-Year Food Alley Top 4 Course',
      duration: 'Approx. 1 hr 30 min · 650m walk',
      stops: [
        { order: 1, name: 'Sunja’s Millstone Bindaetteok', tag: 'Must-Eat', desc: 'Crispy golden mung bean pancakes freshly ground on a millstone' },
        { order: 2, name: 'Original Mayak Gimbap Alley', tag: 'Iconic Snack', desc: 'Bite-sized mini gimbap dipped in tangy mustard sauce' },
        { order: 3, name: 'Gwangjang Yukhoe Alley', tag: 'Gourmet', desc: 'Fresh Korean beef tartare topped with sweet pear slices' },
        { order: 4, name: '2F Vintage & Hanbok Arcade', tag: 'Shopping', desc: 'Explore retro vintage clothing and traditional silk Hanbok' },
      ],
    },
    ja: {
      title: '広蔵市場 100年グルメ横丁 四天王コース',
      duration: '約1時間30分 · 徒歩650m',
      stops: [
        { order: 1, name: 'スンジャ石臼ピンデトッ', tag: '代表グルメ', desc: '石臼で挽いた緑豆を香ばしく焼き上げた緑豆チヂミ' },
        { order: 2, name: '元祖麻薬キンパ横丁', tag: '必須おやつ', desc: 'ツンとくるからしソースにつけて食べるミニキンパ' },
        { order: 3, name: '広蔵ユッケ姉妹横丁', tag: '老舗の味', desc: '新鮮な韓牛ユッケと甘い梨の絶妙なハーモニー' },
        { order: 4, name: '2階古着・韓服アーケード', tag: '見物コース', desc: '食後にレトロな古着と伝統シルク韓服を見物' },
      ],
    },
    zh: {
      title: '广藏市场百年美食胡同四大天王路线',
      duration: '约1小时30分 · 步行650米',
      stops: [
        { order: 1, name: '顺子家石磨绿豆煎饼', tag: '代表美食', desc: '石磨现磨绿豆煎出的外酥里嫩绿豆饼' },
        { order: 2, name: '元祖麻药紫菜包饭胡同', tag: '必吃小吃', desc: '蘸着微呛芥末酱汁一口一个的迷你紫菜包饭' },
        { order: 3, name: '广藏生拌牛肉胡同', tag: '老字号', desc: '新鲜韩牛生拌牛肉配甜脆梨丝的绝妙组合' },
        { order: 4, name: '二楼复古服饰·韩服商城', tag: '逛街消食', desc: '饱餐后逛逛复古潮流服饰与传统绸缎韩服' },
      ],
    },
  },
  namdaemun: {
    en: {
      title: 'Namdaemun Market Warmth & Banter Tour',
      duration: 'Approx. 2 hrs · 900m walk',
      stops: [
        { order: 1, name: 'Bldg C Scarf Master Stall', tag: 'Star Merchant', desc: 'Enjoy the 3-second scarf styling show and pick your scarf' },
        { order: 2, name: 'Braised Cutlassfish Alley', tag: 'Lunch Spot', desc: 'Spicy braised cutlassfish with radish in a retro pot' },
        { order: 3, name: 'Hand-cut Kalguksu Alley', tag: 'Generous Bonus', desc: 'Order noodle soup and get cold noodles & barley rice free' },
        { order: 4, name: 'Gate 2 Vegetable Hotteok', tag: 'Dessert', desc: 'Crispy pancake stuffed with savory glass noodles' },
      ],
    },
    ja: {
      title: '南大門市場 人情＆名物トークツアー',
      duration: '約2時間 · 徒歩900m',
      stops: [
        { order: 1, name: 'C棟スカーフおじさんの店', tag: '名物商人', desc: '3秒スカーフ結びショーと一緒に自分だけのスカーフ選び' },
        { order: 2, name: '太刀魚煮付け横丁', tag: 'ランチ', desc: '大根と一緒にピリ辛く煮込んだ太刀魚の煮付けと揚げ物' },
        { order: 3, name: '手打ちカルグクス横丁', tag: '市場の人情', desc: 'カルグクスを頼むと冷麺と麦ご飯がおまけで付いてくる横丁' },
        { order: 4, name: '会賢駅2番出口 野菜ホットク', tag: '締めおやつ', desc: 'チャプチェがたっぷり詰まった名物野菜ホットク' },
      ],
    },
    zh: {
      title: '南大门市场人情味与口才之旅',
      duration: '约2小时 · 步行900米',
      stops: [
        { order: 1, name: 'C栋丝巾大叔店铺', tag: '明星商人', desc: '观看3秒系丝巾表演，挑选最衬肤色的丝巾' },
        { order: 2, name: '南大门炖带鱼胡同', tag: '午餐推荐', desc: '小铝锅配白萝卜炖得香辣入味的炖带鱼与炸带鱼' },
        { order: 3, name: '手工刀削面胡同', tag: '市场人情', desc: '点一碗刀削面免费附赠冷面与大麦饭的实惠胡同' },
        { order: 4, name: '会贤站2号口蔬菜糖饼', tag: '饭后甜点', desc: '塞满杂菜粉丝、外酥里嫩的名物蔬菜糖饼' },
      ],
    },
  },
  sokcho: {
    en: {
      title: 'Sokcho Sea-Breeze & Sweet Crispy Chicken Course',
      duration: 'Approx. 1 hr 40 min · 700m walk',
      stops: [
        { order: 1, name: 'Cauldron Dakgangjeong Alley', tag: 'Specialty #1', desc: 'Tasting and packing crispy sweet-spicy chicken glazed in cauldron syrup' },
        { order: 2, name: 'Sokcho Squid Sundae & Abai Sundae', tag: 'East Sea Flavor', desc: 'Whole East Sea squid stuffed with vegetables and egg coating' },
        { order: 3, name: 'B1 Fresh Sashimi & Snow Crab Center', tag: 'Ocean Direct', desc: 'Seasonal raw fish and steamed snow crab fresh from Dongmyeong Port' },
        { order: 4, name: 'Makgeolli Bread & Corn Bread', tag: 'Souvenir', desc: 'Fluffy fermented rice-wine bread steamed warm on site' },
      ],
    },
    ja: {
      title: '束草の潮風＆タッカンジョン食べ歩きコース',
      duration: '約1時間40分 · 徒歩700m',
      stops: [
        { order: 1, name: 'タッカンジョン横丁', tag: '束草名物1位', desc: '大釜ソースで和えたサクサクのタッカンジョン試食＆お土産包装' },
        { order: 2, name: '束草イカスンデ＆アバイスンデ', tag: '東海の味', desc: '丸ごとのイカに野菜と春雨を詰めて卵衣で焼いた名物' },
        { order: 3, name: '地下1階 水産物・刺身センター', tag: '産地直送', desc: '東明港から直送された旬の刺身と紅ズワイガニの蒸し物' },
        { order: 4, name: 'マッコリパン＆トウモロコシパン', tag: 'おやつ', desc: 'ほのかに香ばしい発酵マッコリ蒸しパン' },
      ],
    },
    zh: {
      title: '束草海风与甜辣炸鸡打包路线',
      duration: '约1小时40分 · 步行700米',
      stops: [
        { order: 1, name: '束草炸鸡块胡同', tag: '必买名物', desc: '试吃并打包大铁锅麦芽糖秘制酱汁裹制的酥脆炸鸡块' },
        { order: 2, name: '束草鱿鱼米肠 & 阿爸米肠', tag: '东海风味', desc: '整只东海鱿鱼塞满蔬菜粉丝、裹蛋液香煎的地道美味' },
        { order: 3, name: '地下1层水产活鱼中心', tag: '产地直供', desc: '品尝东明港每日直供的当季生鱼片与清蒸红雪蟹' },
        { order: 4, name: '米酒发糕 & 玉米面包', tag: '伴手礼', desc: '刚出笼热气腾腾、散发淡淡米酒清香的松软发糕' },
      ],
    },
  },
  bupyeong: {
    en: {
      title: 'Busan Bupyeong Kkangtong Night Market Gourmet Tour',
      duration: 'Approx. 2 hrs · 800m walk',
      stops: [
        { order: 1, name: 'Original Kkangtong Yubu Pouch', tag: 'Warm Broth', desc: 'Fried tofu pouches stuffed with glass noodles in rich fish cake broth' },
        { order: 2, name: 'Busan Bibim Dangmyeon & Water Cake', tag: 'Local Only', desc: 'Busan-exclusive spicy glass noodles and chewy rice cake in broth' },
        { order: 3, name: 'Kkangtong Night Market Food Carts', tag: 'Night Highlight', desc: 'Opens at 19:30! Grilled lobster, rolled pork belly, and global street food' },
        { order: 4, name: 'Handmade Busan Fish Cake Bakery', tag: 'Gift Box', desc: 'Pick fresh-fried artisan fish cakes and vacuum-pack for travel' },
      ],
    },
    ja: {
      title: '釜山・富平カントン夜市 グルメ制覇コース',
      duration: '約2時間 · 徒歩800m',
      stops: [
        { order: 1, name: '元祖カントン油揚げ巾着', tag: '熱々スープ', desc: 'セリで結んだ油揚げ巾着と濃厚なおでんスープ' },
        { order: 2, name: '釜山ビビム春雨＆ムルトteok', tag: '釜山限定', desc: '釜山でしか味わえないピリ辛ビビム春雨とおでん出汁の餅' },
        { order: 3, name: 'カントン夜市 屋台レーン', tag: '夜市メイン', desc: '19:30オープン！鉄板サムギョプサル巻きや世界の屋台グルメ' },
        { order: 4, name: '釜山手作りおでんベーカリー', tag: 'お土産', desc: '揚げたての手作りおでんを選んで真空パック包装' },
      ],
    },
    zh: {
      title: '釜山富平罐头夜市美食全攻略',
      duration: '约2小时 · 步行800米',
      stops: [
        { order: 1, name: '元祖罐头豆腐福袋', tag: '浓郁高汤', desc: '水芹菜系口的油豆腐福袋配热腾腾的釜山鱼饼高汤' },
        { order: 2, name: '釜山拌粉条 & 鱼汤年糕', tag: '釜山限定', desc: '只有在釜山才能吃到的酸辣拌粉条与鱼饼汤年糕串' },
        { order: 3, name: '富平罐头夜市移动餐车街', tag: '夜市重头戏', desc: '19:30准时开市！铁板五花肉卷、烤龙虾与各国街头美食' },
        { order: 4, name: '釜山手工鱼饼工坊', tag: '伴手礼', desc: '像选面包一样挑选现炸手工鱼饼，支持真空打包带走' },
      ],
    },
  },
  dongmun: {
    en: {
      title: 'Jeju Dongmun Market Must-Visit Before Airport Course',
      duration: 'Approx. 1 hr 50 min · 750m walk',
      stops: [
        { order: 1, name: 'Hallasan Mugwort Omegi-tteok', tag: 'Jeju Gift #1', desc: 'Chewy mugwort rice cakes coated in whole red beans and Udo peanuts' },
        { order: 2, name: 'Gate 8 Night Market Black Pork Roll', tag: 'Fire Show', desc: 'Flambéed Jeju black pork belly rolls stuffed with cabbage and cheese' },
        { order: 3, name: 'Abalone Gimbap & Hairtail Sashimi', tag: 'Jeju Sea', desc: 'Rich abalone innards rice roll and silver hairtail sashimi platter' },
        { order: 4, name: 'Fresh Hallabong Tangerine Juice', tag: 'Refreshing', desc: '100% pure squeezed Jeju Hallabong juice in a cute bottle' },
      ],
    },
    ja: {
      title: '済州・東門在来市場 空港前の必須コース',
      duration: '約1時間50分 · 徒歩750m',
      stops: [
        { order: 1, name: '漢拏山よもぎオメギ餅横丁', tag: '済州土産1位', desc: '海よもぎの生地に粒あんと牛島ピーナッツをまぶしたオメギ餅' },
        { order: 2, name: '8番ゲート夜市 黒豚鉄板焼き', tag: 'ファイヤーショー', desc: '華麗な炎のショーと一緒に楽しむ黒豚ロール＆エビ焼き' },
        { order: 3, name: 'アワビキンパ＆太刀魚刺身', tag: '済州の海', desc: '香ばしいアワビ内臓ご飯キンパと銀色に輝く太刀魚の刺身' },
        { order: 4, name: '生搾りハンラボンジュース＆みかん', tag: '爽やか締め', desc: 'トルハルバンボトルに入った100%生搾りハンラボンジュース' },
      ],
    },
    zh: {
      title: '济州东门市场去机场前必逛路线',
      duration: '约1小时50分 · 步行750米',
      stops: [
        { order: 1, name: '汉拿山海风艾草年糕街', tag: '济州伴手礼首选', desc: '海风艾草糯米团裹满红豆沙与牛岛花生的地道年糕' },
        { order: 2, name: '8号门夜市黑猪肉铁板卷', tag: '火焰秀美食', desc: '伴随华丽火焰表演的济州黑猪肉蔬菜卷与芝士烤虾' },
        { order: 3, name: '济州鲍鱼紫菜包饭 & 带鱼生鱼片', tag: '济州海味', desc: '浓郁鲍鱼内脏炒饭包饭配鲜甜银带鱼生鱼片拼盘' },
        { order: 4, name: '鲜榨汉拿峰橘子汁', tag: '清爽收尾', desc: '装在石头爷爷瓶子里的100%鲜榨汉拿峰柑橘汁' },
      ],
    },
  },
};

/* ---------- 시장 이벤트 다국어 ---------- */
window.IEUM_EVENTS_I18N = {
  ev_1: {
    en: { marketName: 'Bupyeong Kkangtong Market', title: 'Bupyeong Night Market Moonlight Gourmet Week', period: 'Daily · 19:30 ~ 24:00', badge: 'Ongoing', benefit: '10% off at night market stalls with Onnuri Voucher + free stamp tour souvenir' },
    ja: { marketName: '富平カントン市場', title: '富平カントン夜市 ムーンライト美食週間', period: '常時開催 · 毎日 19:30 ~ 24:00', badge: '開催中', benefit: 'オンヌリ商品券決済で提携屋台10%割引＆スタンプツアー記念品贈呈' },
    zh: { marketName: '富平罐头市场', title: '富平罐头夜市月光美食周', period: '常设运营 · 每日 19:30 ~ 24:00', badge: '进行中', benefit: '使用温努里商品券支付享合作摊位9折优惠，并赠集章纪念品' },
  },
  ev_2: {
    en: { marketName: 'Gwangjang Market', title: 'Gwangjang 120th Anniversary Food & Hanbok Festival', period: 'Every Fri & Sat · 11:00 ~ 20:00', badge: 'Popular', benefit: 'Free bonus bites for visitors wearing Hanbok + Multilingual tourist help desk' },
    ja: { marketName: '広蔵市場', title: '広蔵市場120周年 伝統グルメ＆韓服フェスティバル', period: '毎週金・土 11:00 ~ 20:00', badge: '人気祭り', benefit: '韓服着用でグルメ横丁おまけ贈呈・外国人多言語案内ブース運営' },
    zh: { marketName: '广藏市场', title: '广藏市场120周年传统美食与韩服庆典', period: '每周五·周六 11:00 ~ 20:00', badge: '人气庆典', benefit: '穿韩服到访享美食胡同赠品 · 设外国游客多语言咨询台' },
  },
  ev_3: {
    en: { marketName: 'Daegu Seomun Market', title: 'Seomun Night Market Busking & Youth Night Festa', period: 'Fri · Sat · Sun 19:00 ~ 22:30', badge: 'Weekend', benefit: 'Live indie band concerts on main stage + Free eco-bag for stamp visitors' },
    ja: { marketName: '大邱西門市場', title: '西門夜市バスキング＆青年夜食フェスタ', period: '毎週金・土・日 19:00 ~ 22:30', badge: '週末行事', benefit: '中央ステージでインディーズバンド公演＆スタンプ認証訪問客にエコバッグ贈呈' },
    zh: { marketName: '大邱西门市场', title: '西门夜市街头演出 & 青年夜宵嘉年华', period: '每周五·六·日 19:00 ~ 22:30', badge: '周末活动', benefit: '中央舞台独立乐队现场演出，集章打卡游客获赠环保袋' },
  },
  ev_4: {
    en: { marketName: 'Dongmun Traditional Market', title: 'Jeju Fresh Tangerine & Seafood Payback Fair', period: 'Until end of month · 09:00 ~ 21:00', badge: 'Payback', benefit: 'Up to 30% instant voucher payback when spending 30,000 KRW+ on local seafood & tangerines' },
    ja: { marketName: '東門在来市場', title: '済州みかん＆海産物ペイバック市', period: '今月末まで · 09:00 ~ 21:00', badge: '還元祭', benefit: '国内産海産物・みかん3万ウォン以上購入時、最大30%現場還付' },
    zh: { marketName: '济州东门传统市场', title: '济州新柑橘 & 海产返现集市', period: '截至本月底 · 09:00 ~ 21:00', badge: '返现福利', benefit: '购买满3万韩元本地海鲜或柑橘，现场最高返还30%商品券' },
  },
};

/* ---------- 전국 1,403개 일반 시장 데이터 자동 번역 헬퍼 ---------- */
window.IEUM_TRANSLATE_HELPERS = (() => {
  const ITEM_MAP = {
    '농산물': { en: 'Produce', ja: '農産物', zh: '农产品', fr: 'Produits agricoles', es: 'Productos agrícolas' },
    '축산물': { en: 'Meat & Livestock', ja: '畜産物', zh: '畜产品', fr: 'Viandes', es: 'Carnes' },
    '수산물': { en: 'Seafood', ja: '水産物', zh: '水产品', fr: 'Fruits de mer', es: 'Mariscos' },
    '가공식품': { en: 'Processed Foods', ja: '加工食品', zh: '加工食品', fr: 'Aliments transformés', es: 'Alimentos procesados' },
    '의류': { en: 'Clothing', ja: '衣類', zh: '服装', fr: 'Vêtements', es: 'Ropa' },
    '신발': { en: 'Footwear', ja: '靴', zh: '鞋类', fr: 'Chaussures', es: 'Calzado' },
    '가정용품': { en: 'Household Goods', ja: '家庭用品', zh: '家居用品', fr: 'Articles ménagers', es: 'Hogar' },
    '음식점': { en: 'Dining & Street Food', ja: '飲食店・屋台', zh: '餐饮美食', fr: 'Restaurants', es: 'Restaurantes' },
    '기타소매업': { en: 'General Retail', ja: 'その他小売', zh: '综合零售', fr: 'Commerce général', es: 'Comercio general' },
    '근린생활서비스': { en: 'Local Services', ja: '生活サービス', zh: '便民服务', fr: 'Services de proximité', es: 'Servicios locales' },
    '농수축산물': { en: 'Fresh Produce, Meat & Seafood', ja: '農水畜産物', zh: '农水畜产', fr: 'Produits frais', es: 'Productos frescos' },
    '생활잡화': { en: 'Daily Goods', ja: '生活雑貨', zh: '生活杂货', fr: 'Articles du quotidien', es: 'Artículos diarios' },
  };

  function translateSido(sido, lang) {
    return window.IEUM_SIDO_NAMES[sido]?.[lang] || sido;
  }

  function translateFood(foodStr, lang) {
    if (lang === 'ko' || !foodStr) return foodStr;
    return foodStr.split(/\s*·\s*/).map((part) => {
      const p = part.trim();
      if (ITEM_MAP[p]?.[lang]) return ITEM_MAP[p][lang];
      for (const [k, v] of Object.entries(ITEM_MAP)) {
        if (p.includes(k) && v[lang]) return v[lang];
      }
      return p;
    }).join(' · ');
  }

  function translateHours(m, lang) {
    if (lang === 'ko') return m.hours;
    const isDaily = !m.cycle || m.cycle === '매일';
    if (lang === 'en') return isDaily ? '09:00 ~ 21:00 (Varies by stall)' : `5-Day Market (${m.cycle}) · Varies by stall`;
    if (lang === 'ja') return isDaily ? '09:00 ~ 21:00 (店舗により異なる)' : `定期市 (${m.cycle}) · 店舗により異なる`;
    if (lang === 'zh') return isDaily ? '09:00 ~ 21:00 (各店铺不同)' : `定期集市 (${m.cycle}) · 各店铺不同`;
    if (lang === 'fr') return isDaily ? '09h00 ~ 21h00 (Selon boutique)' : `Marché périodique (${m.cycle})`;
    if (lang === 'es') return isDaily ? '09:00 ~ 21:00 (Según puesto)' : `Mercado periódico (${m.cycle})`;
    return m.hours;
  }

  function translateClosed(m, lang) {
    if (lang === 'ko') return m.closed;
    if (lang === 'en') return 'Open year-round (Varies by stall)';
    if (lang === 'ja') return '年中無休 (一部店舗により異なる)';
    if (lang === 'zh') return '全年无休 (部分店铺不同)';
    if (lang === 'fr') return 'Ouvert toute l’année (Selon stand)';
    if (lang === 'es') return 'Abierto todo el año (Según puesto)';
    return m.closed;
  }

  function translateGenericIntro(m, lang) {
    const sName = translateSido(m.sido, lang);
    const fText = translateFood(m.food, lang);
    const stCnt = m.stores ? m.stores : 80;
    if (lang === 'en') return `A welcoming traditional market in ${sName} with around ${stCnt} stalls offering ${fText} and warm local hospitality.`;
    if (lang === 'ja') return `${sName}地域で親しまれている伝統市場。約${stCnt}店舗で${fText}など多彩な品目と温かい人情に出会えます。`;
    if (lang === 'zh') return `位于${sName}地区的传统市场，约有${stCnt}家商铺，提供${fText}等丰富商品与地道风情。`;
    if (lang === 'fr') return `Marché traditionnel chaleureux situé à ${sName} comptant environ ${stCnt} étals (${fText}).`;
    if (lang === 'es') return `Acogedor mercado tradicional en ${sName} con unos ${stCnt} puestos de ${fText} y ambiente local.`;
    return m.intro;
  }

  function formatMarketForLang(m, lang) {
    const tr = window.IEUM_MARKET_I18N?.[m.id]?.[lang];
    if (lang === 'ko') {
      return {
        label: m.name,
        title: m.name,
        subTitle: m.nameEn || '',
        region: m.region,
        intro: m.intro,
        hours: m.hours,
        closed: m.closed,
        food: m.food,
      };
    }
    const sName = translateSido(m.sido, lang);
    return {
      label: tr?.label || m.nameEn || m.name,
      title: tr?.full || tr?.label || m.nameEn || `${m.name} (${sName})`,
      subTitle: `${m.name}${m.nameEn ? ` · ${m.nameEn}` : ''}`,
      region: tr?.region || `${sName} · ${m.region}`,
      intro: tr?.intro || translateGenericIntro(m, lang),
      hours: translateHours(m, lang),
      closed: translateClosed(m, lang),
      food: tr?.food || translateFood(m.food, lang),
    };
  }

  return { translateSido, translateFood, formatMarketForLang };
})();
