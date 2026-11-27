/**
 * =====================================================================
 * 이음(IEUM) — 로그인(이용자/상인 역할 분리) + BTS TEST 상인 성향 매칭 모듈
 * 대학교 1학년 팀 프로젝트용: 단계별 한국어 주석 포함
 *
 * 주요 기능:
 *  1) 로그인 화면 (#loginOverlay):
 *     - [일반 이용자] vs [전통시장 상인] 역할 선택 로그인
 *     - 상인 선택 시 [기존 가게 로그인] 또는 [+ 신규 상인·가게 등록] 가능
 *  2) 역할별 화면 분리:
 *     - 일반 이용자(customer): 상인 모드(상인 테스트·상인 등록·프로필 수정)가 절대 보이지 않음!
 *       손님용 BTS TEST(9문항)만 응시 가능하며 나와 맞는 상인 TOP 3 추천을 받음.
 *     - 전통시장 상인(merchant): 상인 전용 대시보드(#merchantOnlyDashboard)가 표시되어
 *       상인용 BTS 성향 테스트(9문항), 내 가게 프로필 수정, 추천 노출 ON/OFF, 신규 상인 등록 가능.
 *  3) 6개 언어(ko, en, ja, zh, fr, es) 다국어 키 완벽 지원
 * =====================================================================
 */
(() => {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];

  /* ---------- 1. 6개 언어 화면 문구 사전 ---------- */
  const BTS_UI_I18N = {
    ko: {
      // 로그인 · 회원가입 & 역할 선택 화면
      loginTitle: '이음 (IEUM)',
      loginSub: '사람과 전통시장을 이음하다<br/>이용자 또는 상인 역할을 선택해 주세요.',
      roleCustomerTitle: '일반 이용자',
      roleCustomerDesc: '시장 탐색 · BTS 매칭 · 도장깨기',
      roleMerchantTitle: '전통시장 상인',
      roleMerchantDesc: '상인 등록 · 상인 테스트 · 가게 관리',
      tabAuthLogin: '로그인',
      tabAuthSignup: '회원가입',
      loginIdLabel: '아이디',
      loginIdPlaceholder: '아이디를 입력하세요',
      loginPwLabel: '비밀번호',
      loginPwPlaceholder: '비밀번호를 입력하세요',
      signupIdLabel: '아이디 (필수)',
      signupIdPlaceholder: '사용할 아이디 입력 (영문/숫자)',
      signupPwLabel: '비밀번호 (필수)',
      signupPwPlaceholder: '비밀번호 입력',
      signupPwConfirmLabel: '비밀번호 확인',
      signupPwConfirmPlaceholder: '비밀번호 재입력',
      signupNameLabel: '닉네임 / 이름 (필수)',
      signupNamePlaceholder: '닉네임 또는 사장님 성함 입력',
      merchantRegDivider: '🏪 상인 인증 및 내 가게 등록',
      socialDivider: '또는 간편 로그인',
      kakaoLoginBtn: '카카오로 시작하기',
      googleLoginBtn: 'Google로 시작하기',
      noAccountYet: '아직 계정이 없으신가요?',
      gotoSignupBtn: '회원가입하기',
      alreadyHaveAccount: '이미 계정이 있으신가요?',
      gotoLoginBtn: '로그인하기',
      submitSignupCustBtn: '✨ 이용자 회원가입 완료',
      submitSignupMercBtn: '🏪 상인 회원가입 및 가게 등록',
      custNameLabel: '이용자 닉네임',
      custNamePlaceholder: '닉네임을 입력하세요',
      custLoginHint: '💡 일반 이용자로 로그인하면 상인 전용 관리 메뉴는 숨겨지고, 손님용 BTS TEST와 시장 탐색 기능을 이용할 수 있어요.',
      startAsCustomerBtn: '🛍️ 이용자로 로그인',
      mSubExisting: '기존 가게 로그인',
      mSubRegister: '+ 신규 상인·가게 등록',
      selectMyStoreLabel: '로그인할 내 가게',
      regStoreNameLabel: '가게 이름 (필수, 최대 20자)',
      regMarketLabel: '소속 전통시장 (필수)',
      regMenusLabel: '대표 메뉴 (필수, 쉼표로 최대 3개)',
      regIntroLabel: '가게 한 줄 소개 (최대 40자)',
      regEmojiLabel: '가게 대표 아이콘',
      merchantCodeLabel: '관리자 발급 상인 코드',
      autoFillCodeBtn: '시연 코드 자동입력 (IEUM-2026)',
      mercLoginHint: '💡 상인으로 로그인하면 상인용 BTS 성향 테스트(9문항)와 가게 등록·프로필 수정, 추천 노출 설정을 할 수 있어요.',
      startAsMerchantBtn: '🏪 상인으로 로그인',
      registerAndStartBtn: '🏪 신규 상인 등록 및 로그인',
      roleBadgeCustomerFmt: (name) => `🛍️ 이용자 (${name}) · 전환`,
      roleBadgeMerchantFmt: (store) => `🏪 상인 (${store}) · 전환`,
      drawerLogoutBtn: '🚪 로그아웃 · 역할 전환 (이용자 ↔ 상인)',
      // 상인 전용 대시보드
      merchantDashBadge: '🏪 사장님 전용 상인 모드',
      merchantDashTitleFmt: (storeName) => `${storeName} 사장님 관리 홈`,
      merchantDashDesc: '상인용 BTS 성향 테스트(9문항)를 완료하면 성향이 잘 맞는 손님에게 사장님 가게가 자동 추천됩니다.',
      btnMerchantTakeTest: '✨ 상인용 BTS 성향 테스트 시작 (9문항)',
      btnMerchantRetakeTest: '🔄 상인용 BTS 성향 다시 테스트 (9문항)',
      btnMerchantEditProfile: '📝 내 가게 프로필 · 노출 설정',
      btnMerchantAddNewStore: '➕ 신규 상인 추가 등록',
      // 공통 테스트 & 결과
      merchantGuideBanner: '사장님의 가게 운영 스타일을 골라주세요 (상인용 9문항)',
      customerGuideBanner: '시장에서의 내 취향과 가장 가까운 보기를 골라주세요 (손님용 9문항)',
      prevBtn: '← 이전',
      closeBtn: '닫기 ✕',
      axisBarTitle: '나의 3대 성향 축 분석',
      matchedMerchantsTitle: '🤝 나와 잘 맞는 전통시장 상인 TOP 3',
      perfectMatchBadge: '💖 찰떡 궁합',
      matchRateLabel: '일치도',
      routeBtn: '길찾기',
      viewStoreBtn: '가게 보기',
      retryBtn: '다시 하기',
      shareBtn: '결과 공유하기',
      emptyMerchantsMsg: '아직 추천할 사장님이 없어요',
      gotoMapBtn: '전통시장 지도 보기',
      networkErrorMsg: '추천 상인 목록을 불러오지 못했어요',
      retryLoadBtn: '다시 시도',
      whyMatchedTitle: '💡 왜 이 사장님이 추천됐을까?',
      bothSameFmt: (trait) => `둘 다 ${trait} 스타일 ✓`,
      diffStyleFmt: (cTrait, mTrait) => `손님은 ${cTrait}, 사장님은 ${mTrait}`,
      menusLabel: '대표 메뉴',
      storeIntroLabel: '사장님 한 줄 소개',
      merchantHomeTitle: '🏪 상인 모드 · 가게 성향 & 프로필 관리',
      selectStoreLabel: '내 가게 선택 (로그인 가게)',
      notTestedMsg: '⚠️ 아직 상인 성향 테스트를 안 하셨어요! 테스트를 완료해야 손님에게 추천됩니다.',
      testedStatusFmt: (typeName, code, date) => `✅ 내 상인 성향: ${typeName} (${code}) · 최근 응시: ${date}`,
      startMerchantTestBtn: '상인용 성향 테스트 시작 (9문항)',
      retakeMerchantTestBtn: '다시 테스트하기',
      merchantRecommendNotice: '✨ 이 성향을 가진 손님들에게 사장님 가게가 우선 추천돼요!',
      profileSectionTitle: '📝 추천 카드에 보일 가게 프로필',
      storeNameLabel: '가게 이름 (필수, 최대 20자)',
      marketSelectLabel: '소속 시장 (필수)',
      menusInputLabel: '대표 메뉴 (필수, 쉼표로 최대 3개)',
      introInputLabel: '한 줄 소개 (선택, 최대 40자)',
      visibilityLabel: '추천 노출 켜기 / 끄기 (휴업 시 끄기)',
      visibilityOn: '켜짐 (손님에게 추천 노출 중)',
      visibilityOff: '꺼짐 (추천 목록에서 제외됨)',
      saveProfileBtn: '프로필 및 노출 설정 저장',
      savedToast: '가게 프로필과 노출 설정을 저장했어요!',
      invalidCodeToast: '올바른 상인 코드를 입력해 주세요 (시연 코드: IEUM-2026)',
      registeredToastFmt: (name) => `🎉 '${name}' 신규 상인 등록이 완료되었어요! 이제 상인 성향 테스트를 진행해 보세요.`,
    },
    en: {
      loginTitle: 'IEUM · Traditional Markets',
      loginSub: 'Connecting People & Markets<br/>Please choose your role to sign in.',
      roleCustomerTitle: 'Visitor / Guest',
      roleCustomerDesc: 'Explore Map · BTS Match · Stamp Book',
      roleMerchantTitle: 'Market Merchant',
      roleMerchantDesc: 'Register Stall · Owner Quiz · Manage',
      tabAuthLogin: 'Sign In',
      tabAuthSignup: 'Sign Up',
      loginIdLabel: 'User ID',
      loginIdPlaceholder: 'Enter your ID',
      loginPwLabel: 'Password',
      loginPwPlaceholder: 'Enter your password',
      signupIdLabel: 'User ID (Required)',
      signupIdPlaceholder: 'Choose a User ID',
      signupPwLabel: 'Password (Required)',
      signupPwPlaceholder: 'Password',
      signupPwConfirmLabel: 'Confirm Password',
      signupPwConfirmPlaceholder: 'Re-enter password',
      signupNameLabel: 'Nickname / Name (Required)',
      signupNamePlaceholder: 'Enter nickname or owner name',
      merchantRegDivider: '🏪 Merchant Verification & Stall Info',
      socialDivider: 'OR continue with',
      kakaoLoginBtn: 'Continue with Kakao',
      googleLoginBtn: 'Continue with Google',
      noAccountYet: 'Don’t have an account?',
      gotoSignupBtn: 'Sign Up',
      alreadyHaveAccount: 'Already have an account?',
      gotoLoginBtn: 'Sign In',
      submitSignupCustBtn: '✨ Complete Visitor Sign Up',
      submitSignupMercBtn: '🏪 Complete Merchant Sign Up',
      custNameLabel: 'Visitor Nickname',
      custNamePlaceholder: 'Enter your nickname',
      custLoginHint: '💡 Signing in as a Visitor hides merchant management menus and lets you enjoy the Guest BTS Quiz & market guide.',
      startAsCustomerBtn: '🛍️ Sign In as Visitor',
      mSubExisting: 'Existing Stall Login',
      mSubRegister: '+ Register New Stall',
      selectMyStoreLabel: 'Select Your Stall',
      regStoreNameLabel: 'Stall Name (Required, max 20 chars)',
      regMarketLabel: 'Market (Required)',
      regMenusLabel: 'Signature Menus (Required, up to 3 comma-separated)',
      regIntroLabel: 'One-line Intro (Max 40 chars)',
      regEmojiLabel: 'Stall Icon',
      merchantCodeLabel: 'Merchant Verification Code',
      autoFillCodeBtn: 'Auto-fill Demo Code (IEUM-2026)',
      mercLoginHint: '💡 Sign in as a Merchant to register your stall, take the 9-question Merchant BTS Quiz, and manage visibility.',
      startAsMerchantBtn: '🏪 Sign In as Merchant',
      registerAndStartBtn: '🏪 Register Stall & Sign In',
      roleBadgeCustomerFmt: (name) => `🛍️ Guest (${name}) · Switch`,
      roleBadgeMerchantFmt: (store) => `🏪 Owner (${store}) · Switch`,
      drawerLogoutBtn: '🚪 Sign Out · Switch Role (Guest ↔ Merchant)',
      merchantDashBadge: '🏪 Merchant Owner Dashboard',
      merchantDashTitleFmt: (storeName) => `${storeName} · Owner Home`,
      merchantDashDesc: 'Complete the 9-question Merchant BTS Quiz so your stall is automatically matched with compatible visitors.',
      btnMerchantTakeTest: '✨ Start Merchant BTS Quiz (9 Qs)',
      btnMerchantRetakeTest: '🔄 Retake Merchant BTS Quiz (9 Qs)',
      btnMerchantEditProfile: '📝 Stall Profile & Visibility',
      btnMerchantAddNewStore: '➕ Register New Stall',
      merchantGuideBanner: 'Please choose your shop operating style (Merchant 9 Qs)',
      customerGuideBanner: 'Pick the option that best matches your market style (Guest 9 Qs)',
      prevBtn: '← Back',
      closeBtn: 'Close ✕',
      axisBarTitle: '3-Axis Personality Breakdown',
      matchedMerchantsTitle: '🤝 Top 3 Matched Market Merchants',
      perfectMatchBadge: '💖 Soulmate Match',
      matchRateLabel: 'Match',
      routeBtn: 'Directions',
      viewStoreBtn: 'View Stall',
      retryBtn: 'Retake',
      shareBtn: 'Share Result',
      emptyMerchantsMsg: 'No merchants available to recommend yet',
      gotoMapBtn: 'View Market Map',
      networkErrorMsg: 'Could not load recommended merchants',
      retryLoadBtn: 'Retry',
      whyMatchedTitle: '💡 Why Was This Merchant Recommended?',
      bothSameFmt: (trait) => `Both prefer ${trait} style ✓`,
      diffStyleFmt: (cTrait, mTrait) => `You: ${cTrait} · Owner: ${mTrait}`,
      menusLabel: 'Signature Menu',
      storeIntroLabel: 'Owner’s Intro',
      merchantHomeTitle: '🏪 Merchant Mode · Personality & Stall Profile',
      selectStoreLabel: 'Select Your Stall',
      notTestedMsg: '⚠️ You haven’t taken the merchant quiz yet! Complete it to be recommended to visitors.',
      testedStatusFmt: (typeName, code, date) => `✅ Merchant Type: ${typeName} (${code}) · Tested: ${date}`,
      startMerchantTestBtn: 'Start Merchant Test (9 Qs)',
      retakeMerchantTestBtn: 'Retake Test',
      merchantRecommendNotice: '✨ Your stall will be recommended to guests with matching personalities!',
      profileSectionTitle: '📝 Stall Profile Shown on Recommendation Cards',
      storeNameLabel: 'Stall Name (Required, max 20 chars)',
      marketSelectLabel: 'Market (Required)',
      menusInputLabel: 'Signature Menus (Required, up to 3 comma-separated)',
      introInputLabel: 'One-line Intro (Optional, max 40 chars)',
      visibilityLabel: 'Recommendation Visibility (Turn off when closed)',
      visibilityOn: 'ON (Visible in guest recommendations)',
      visibilityOff: 'OFF (Hidden from recommendations)',
      saveProfileBtn: 'Save Profile & Visibility',
      savedToast: 'Saved stall profile and visibility settings!',
      invalidCodeToast: 'Invalid merchant code (Demo code: IEUM-2026)',
      registeredToastFmt: (name) => `🎉 Registered '${name}'! Now take the Merchant BTS Quiz.`,
    },
    ja: {
      loginTitle: 'イウム (IEUM)',
      loginSub: '人と伝統市場をつなぐ<br/>利用者または商人の役割を選んでログインしてください。',
      roleCustomerTitle: '一般利用者 (お客様)',
      roleCustomerDesc: '市場探索 · BTSマッチング · スタンプ帳',
      roleMerchantTitle: '伝統市場の商人',
      roleMerchantDesc: '店舗登録 · 商人テスト · プロフィール管理',
      custNameLabel: 'ニックネーム',
      custNamePlaceholder: 'ニックネームを入力',
      custLoginHint: '💡 一般利用者としてログインすると商人専用メニューは非表示になり、お客様用BTSテストと市場ガイドを利用できます。',
      startAsCustomerBtn: '🛍️ 利用者としてログイン',
      mSubExisting: '既存店舗ログイン',
      mSubRegister: '+ 新規商人・店舗登録',
      selectMyStoreLabel: '自分のお店を選択',
      regStoreNameLabel: 'お店の名前 (必須・最大20文字)',
      regMarketLabel: '所属市場 (必須)',
      regMenusLabel: '看板メニュー (必須・カンマ区切り最大3つ)',
      regIntroLabel: '一言紹介 (最大40文字)',
      regEmojiLabel: 'お店のアイコン',
      merchantCodeLabel: '管理者発行の商人コード',
      autoFillCodeBtn: 'デモコード自動入力 (IEUM-2026)',
      mercLoginHint: '💡 商人としてログインすると商人用BTSテスト(9問)や店舗登録、おすすめ露出設定ができます。',
      startAsMerchantBtn: '🏪 商人としてログイン',
      registerAndStartBtn: '🏪 新規登録してログイン',
      roleBadgeCustomerFmt: (name) => `🛍️ 利用者 (${name}) · 切替`,
      roleBadgeMerchantFmt: (store) => `🏪 商人 (${store}) · 切替`,
      drawerLogoutBtn: '🚪 ログアウト · 役割切替 (利用者 ↔ 商人)',
      merchantDashBadge: '🏪 店主専用の商人モード',
      merchantDashTitleFmt: (storeName) => `${storeName} 店主管理ホーム`,
      merchantDashDesc: '商人用BTSテスト(9問)を完了すると、相性の良いお客様にあなたのお店が自動推薦されます。',
      btnMerchantTakeTest: '✨ 商人用BTS性向テスト開始 (9問)',
      btnMerchantRetakeTest: '🔄 商人用BTSテストを再受験 (9問)',
      btnMerchantEditProfile: '📝 店舗プロフィール・露出設定',
      btnMerchantAddNewStore: '➕ 新規店舗を追加登録',
      merchantGuideBanner: '店主さんのお店運営スタイルを選んでください (9問)',
      customerGuideBanner: '市場でのあなたの好みに近い方を選んでください (9問)',
      prevBtn: '← 前へ',
      closeBtn: '閉じる ✕',
      axisBarTitle: '3つの性向軸分析',
      matchedMerchantsTitle: '🤝 私と相性ぴったりの商人 TOP 3',
      perfectMatchBadge: '💖 最高の相性',
      matchRateLabel: '一致度',
      routeBtn: 'ルート案内',
      viewStoreBtn: 'お店を見る',
      retryBtn: 'もう一度',
      shareBtn: '結果を共有',
      emptyMerchantsMsg: 'まだおすすめできる店主さんがいません',
      gotoMapBtn: '伝統市場マップを見る',
      networkErrorMsg: 'おすすめ商人を読み込めませんでした',
      retryLoadBtn: '再試行',
      whyMatchedTitle: '💡 なぜこのお店がおすすめされたの？',
      bothSameFmt: (trait) => `どちらも「${trait}」スタイル ✓`,
      diffStyleFmt: (cTrait, mTrait) => `お客様は${cTrait}、店主は${mTrait}`,
      menusLabel: '看板メニュー',
      storeIntroLabel: '店主の一言紹介',
      merchantHomeTitle: '🏪 商人モード · 性向診断＆プロフィール管理',
      selectStoreLabel: '自分のお店を選択',
      notTestedMsg: '⚠️ まだ性向テストを受けていません！テストを受けるとお客様におすすめされます。',
      testedStatusFmt: (typeName, code, date) => `✅ 店主タイプ: ${typeName} (${code}) · 診断日: ${date}`,
      startMerchantTestBtn: '商人用テストを始める (9問)',
      retakeMerchantTestBtn: '再テストする',
      merchantRecommendNotice: '✨ この性向を持つお客様にあなたのお店が優先的におすすめされます！',
      profileSectionTitle: '📝 おすすめカードに表示されるプロフィール',
      storeNameLabel: 'お店の名前 (必須・最大20文字)',
      marketSelectLabel: '所属市場 (必須)',
      menusInputLabel: '看板メニュー (必須・カンマ区切り最大3つ)',
      introInputLabel: '一言紹介 (任意・最大40文字)',
      visibilityLabel: 'おすすめ露出 ON / OFF (休業時はOFF)',
      visibilityOn: 'ON (お客様への推薦リストに表示中)',
      visibilityOff: 'OFF (推薦リストから非表示)',
      saveProfileBtn: 'プロフィール・露出設定を保存',
      savedToast: 'お店のプロフィールを保存しました！',
      invalidCodeToast: '正しい商人コードを入力してください (IEUM-2026)',
      registeredToastFmt: (name) => `🎉 「${name}」を新規登録しました！続けて商人テストを受けてみましょう。`,
    },
    zh: {
      loginTitle: '连心 (IEUM)',
      loginSub: '连接人与传统市场<br/>请选择顾客或商人身份登录。',
      roleCustomerTitle: '普通用户 (顾客)',
      roleCustomerDesc: '探索市场 · BTS匹配 · 集章手账',
      roleMerchantTitle: '传统市场商人',
      roleMerchantDesc: '登记店铺 · 商人测试 · 店铺管理',
      custNameLabel: '用户昵称',
      custNamePlaceholder: '请输入昵称',
      custLoginHint: '💡 以普通用户登录时将隐藏商人管理菜单，可体验顾客版 BTS 测试与市场导览。',
      startAsCustomerBtn: '🛍️ 以普通用户登录',
      mSubExisting: '已有店铺登录',
      mSubRegister: '+ 新商人·新店铺登记',
      selectMyStoreLabel: '选择我的店铺',
      regStoreNameLabel: '店铺名称 (必填，最多20字)',
      regMarketLabel: '所属市场 (必填)',
      regMenusLabel: '招牌菜单 (必填，逗号分隔最多3个)',
      regIntroLabel: '一句话介绍 (最多40字)',
      regEmojiLabel: '店铺代表图标',
      merchantCodeLabel: '管理员发放的商人代码',
      autoFillCodeBtn: '自动填入演示代码 (IEUM-2026)',
      mercLoginHint: '💡 以商人身份登录后，可进行商人版 BTS 性格测试(9题)、登记店铺并管理推荐展示。',
      startAsMerchantBtn: '🏪 以商人身份登录',
      registerAndStartBtn: '🏪 登记新店铺并登录',
      roleBadgeCustomerFmt: (name) => `🛍️ 用户 (${name}) · 切换`,
      roleBadgeMerchantFmt: (store) => `🏪 商人 (${store}) · 切换`,
      drawerLogoutBtn: '🚪 退出登录 · 切换身份 (用户 ↔ 商人)',
      merchantDashBadge: '🏪 摊主专属商人模式',
      merchantDashTitleFmt: (storeName) => `${storeName} · 店铺管理首页`,
      merchantDashDesc: '完成商人版 BTS 测试(9题)后，系统会自动将您的店铺推荐给性格合拍的顾客。',
      btnMerchantTakeTest: '✨ 开始商人版 BTS 测试 (9题)',
      btnMerchantRetakeTest: '🔄 重新进行商人版 BTS 测试 (9题)',
      btnMerchantEditProfile: '📝 店铺档案与推荐展示设置',
      btnMerchantAddNewStore: '➕ 新增登记其他店铺',
      merchantGuideBanner: '请选择您的店铺经营风格 (商人版9题)',
      customerGuideBanner: '请选择最符合您逛市场偏好的选项 (顾客版9题)',
      prevBtn: '← 上一题',
      closeBtn: '关闭 ✕',
      axisBarTitle: '三大性格维度分析',
      matchedMerchantsTitle: '🤝 与我最合拍的市场商人 TOP 3',
      perfectMatchBadge: '💖 天作之合',
      matchRateLabel: '匹配度',
      routeBtn: '路线导航',
      viewStoreBtn: '查看店铺',
      retryBtn: '重新测试',
      shareBtn: '分享结果',
      emptyMerchantsMsg: '暂时还没有可推荐的摊主',
      gotoMapBtn: '查看传统市场地图',
      networkErrorMsg: '未能加载推荐商人列表',
      retryLoadBtn: '重试',
      whyMatchedTitle: '💡 为什么为您推荐这位摊主？',
      bothSameFmt: (trait) => `双方都是【${trait}】风格 ✓`,
      diffStyleFmt: (cTrait, mTrait) => `顾客偏好${cTrait}，老板偏好${mTrait}`,
      menusLabel: '招牌菜品',
      storeIntroLabel: '老板一句话介绍',
      merchantHomeTitle: '🏪 商人模式 · 店铺性格与档案管理',
      selectStoreLabel: '选择我的店铺',
      notTestedMsg: '⚠️ 您还没有进行性格测试，完成测试后才会被推荐给顾客哦。',
      testedStatusFmt: (typeName, code, date) => `✅ 我的类型: ${typeName} (${code}) · 最近测试: ${date}`,
      startMerchantTestBtn: '开始商人版测试 (9题)',
      retakeMerchantTestBtn: '重新测试',
      merchantRecommendNotice: '✨ 您的店铺将优先推荐给性格合拍的顾客！',
      profileSectionTitle: '📝 展示在推荐卡片上的店铺档案',
      storeNameLabel: '店铺名称 (必填，最多20字)',
      marketSelectLabel: '所属市场 (必填)',
      menusInputLabel: '招牌菜单 (必填，逗号分隔最多3个)',
      introInputLabel: '一句话介绍 (选填，最多40字)',
      visibilityLabel: '推荐展示开关 (休息停业时可关闭)',
      visibilityOn: '开启 (正在向顾客推荐展示)',
      visibilityOff: '关闭 (已从推荐列表中隐藏)',
      saveProfileBtn: '保存档案与展示设置',
      savedToast: '店铺档案与展示设置已保存！',
      invalidCodeToast: '请输入正确的商人代码 (IEUM-2026)',
      registeredToastFmt: (name) => `🎉 “${name}”登记成功！现在开始进行商人性格测试吧。`,
    },
  };
  BTS_UI_I18N.fr = { ...BTS_UI_I18N.en };
  BTS_UI_I18N.es = { ...BTS_UI_I18N.en };

  const getLang = () => document.documentElement.lang || localStorage.getItem('ieum.lang') || 'ko';
  const t = () => BTS_UI_I18N[getLang()] || BTS_UI_I18N.ko;

  /* ---------- 2. 로그인 세션 상태 관리 & 기기 간 서버 DB 실시간 동기화 ---------- */
  const AUTH_KEY = 'ieum.auth_session';
  const SYNC_KEYS = [
    'ieum.likes',
    'ieum.stamps',
    'ieum.records',
    'ieum.expenses',
    'ieum.diaries',
    'ieum.crew',
    'ieum.last_bts',
    'ieum.last_bts_v2',
  ];

  let authState = {
    loggedIn: false,
    role: 'customer',     // 'customer' | 'merchant'
    userId: '',
    userName: '시장탐방러',
    storeId: 1,
    storeName: '순자네 원조 맷돌빈대떡',
  };

  try {
    const savedAuth = JSON.parse(localStorage.getItem(AUTH_KEY));
    if (savedAuth && savedAuth.role) {
      authState = { ...authState, ...savedAuth };
    }
  } catch {}

  const origSetItem = localStorage.setItem.bind(localStorage);
  let syncTimer = null;

  function collectLocalUserData() {
    const bundle = {};
    SYNC_KEYS.forEach((k) => {
      const v = localStorage.getItem(k);
      if (v !== null) bundle[k] = v;
    });
    return bundle;
  }

  function applyRemoteUserDataToLocal(userData) {
    if (!userData || typeof userData !== 'object') return false;
    let changed = false;
    SYNC_KEYS.forEach((k) => {
      if (userData[k] !== undefined && userData[k] !== null) {
        if (localStorage.getItem(k) !== String(userData[k])) {
          origSetItem(k, String(userData[k]));
          changed = true;
        }
      }
    });
    return changed;
  }

  function scheduleSyncToServerDB() {
    if (!authState.loggedIn || !authState.userId) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      fetch('/api/user/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          loginId: authState.userId,
          userData: collectLocalUserData(),
        }),
      }).catch(() => {});
    }, 150);
  }

  // 앱 내 어떤 기능이든(도장깨기, 가계부, 일기장, 먹거리 기록, 찜, BTS 결과) localStorage에 저장할 때
  // 로그인된 계정의 서버 DB(member.user_data_json)로 자동 동기화합니다.
  localStorage.setItem = function (key, value) {
    origSetItem(key, value);
    if (SYNC_KEYS.includes(key)) {
      scheduleSyncToServerDB();
    }
  };

  /* ---------- 3. 점수 계산(3-4) & 일치도 계산(5-2) 클라이언트 보조 함수 ---------- */
  const AXES_BY_ORDER = ['A', 'A', 'A', 'B', 'B', 'B', 'C', 'C', 'C'];

  function calculatePersonalityJS(answers) {
    const scores = { A: 0, B: 0, C: 0 };
    answers.forEach((ans, idx) => {
      const axis = AXES_BY_ORDER[idx];
      scores[axis] += (ans === 'A' ? 1 : -1);
    });
    const code =
      (scores.A > 0 ? 'T' : 'Q') +
      (scores.B > 0 ? 'C' : 'N') +
      (scores.C > 0 ? 'V' : 'P');
    return { typeCode: code, scores };
  }

  function calculateMatchPercentJS(cScores, mScores) {
    const cCode = (cScores.A > 0 ? 'T' : 'Q') + (cScores.B > 0 ? 'C' : 'N') + (cScores.C > 0 ? 'V' : 'P');
    const mCode = (mScores.A > 0 ? 'T' : 'Q') + (mScores.B > 0 ? 'C' : 'N') + (mScores.C > 0 ? 'V' : 'P');
    let sameAxis = 0;
    for (let i = 0; i < 3; i++) {
      if (cCode[i] === mCode[i]) sameAxis += 1;
    }
    const diff = Math.abs(cScores.A - mScores.A) + Math.abs(cScores.B - mScores.B) + Math.abs(cScores.C - mScores.C);
    const raw = 40 + sameAxis * 15 + ((18 - diff) / 18) * 15;
    return {
      matchPercent: Math.round(raw),
      perfectMatch: cCode === mCode,
      sameAxis,
      diff,
    };
  }

  /* ---------- 4. 축별 막대 그래프 HTML 생성 ---------- */
  function renderAxisBarsHTML(scores, axesMeta) {
    const axisKeys = ['A', 'B', 'C'];
    return `
      <div class="bts-axis-box">
        <div class="bts-axis-title">${t().axisBarTitle}</div>
        ${axisKeys.map((ax) => {
          const val = Number(scores[ax]) || 1;
          const meta = axesMeta[ax];
          const isLeft = val > 0;
          const leftBlocks = val === 3 ? 4 : val === 1 ? 3 : val === -1 ? 1 : 0;
          const blocksStr = '■'.repeat(leftBlocks) + '□'.repeat(4 - leftBlocks);
          const pctLeft = val === 3 ? 88 : val === 1 ? 65 : val === -1 ? 35 : 12;
          return `
            <div class="bts-axis-row">
              <div class="bts-axis-labels">
                <span class="${isLeft ? 'win' : ''}">${meta.leftLabel}</span>
                <small>${meta.name} (${blocksStr})</small>
                <span class="${!isLeft ? 'win' : ''}">${meta.rightLabel}</span>
              </div>
              <div class="bts-axis-track">
                <div class="bts-axis-fill" style="width:${pctLeft}%"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  /* ---------- 5. 모달 및 토스트 헬퍼 ---------- */
  const modalDim = $('#modalDim');
  const modalCard = $('#modalCard');
  const toastEl = $('#toast');

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function openBtsModal(html) {
    modalCard.innerHTML = html;
    modalDim.hidden = false;
  }

  function closeBtsModal() {
    modalDim.hidden = true;
    modalCard.innerHTML = '';
  }

  /* ---------- 6. 상인 가게 목록 & 문항 데이터 로드 ---------- */
  let cachedMetaByLang = {};
  let localStoresFallback = [
    { storeId: 1, storeName: '스카프 아저씨 (한양사)', marketId: 'namdaemun', marketName: '남대문시장', menus: ['6장 1만원 스카프', '손수건', '잡화'], intro: '돈 쓰지마. 기운만 받고 가. 반대로 가는 입담으로 SNS 대박 난 한양사 사장님', emoji: '🧣', avatarBg: '#D88C7A', typeCode: 'TNV', scores: { A: 3, B: -1, C: 1 }, isVisible: true, testedAt: '2026-11-27 10:00' },
    { storeId: 2, storeName: '순희네 빈대떡 · 육회자매집', marketId: 'gwangjang', marketName: '광장시장', menus: ['녹두빈대떡', '고기완자', '한우육회'], intro: '순희네 녹두빈대떡·고기완자와 40년 전통 육회자매집, 찹쌀꽈배기', emoji: '🥞', avatarBg: '#D9A465', typeCode: 'TCV', scores: { A: 3, B: 3, C: 1 }, isVisible: true, testedAt: '2026-11-27 10:15' },
    { storeId: 3, storeName: '이가네떡볶이 · 꾸이꾸이', marketId: 'bupyeong', marketName: '부평깡통시장', menus: ['무육수떡볶이', '문어통족직화구이', '유부주머니'], intro: '물을 넣지 않고 무를 우린 육수로 끓인 이가네떡볶이와 직화 건어물', emoji: '🍢', avatarBg: '#B88467', typeCode: 'TNV', scores: { A: 3, B: -1, C: 3 }, isVisible: true, testedAt: '2026-11-27 10:30' },
    { storeId: 4, storeName: '원조 신포닭강정 · 산동만두', marketId: 'sinpo', marketName: '신포국제시장', menus: ['신포닭강정', '공갈빵', '산동만두'], intro: '대자 하나로 4명이 먹는 원조 신포닭강정과 40년 전통 산동만두·공갈빵', emoji: '🍗', avatarBg: '#C97A63', typeCode: 'QCV', scores: { A: -1, B: 3, C: 3 }, isVisible: true, testedAt: '2026-11-27 11:00' },
    { storeId: 5, storeName: '만석닭강정 · 황부자젓갈', marketId: 'sokcho', marketName: '속초관광수산시장', menus: ['만석닭강정', '가자미식해·젓갈', '오징어순대'], intro: '식어도 바삭하고 부드러운 40년 만석닭강정과 시식 인심 넘치는 젓갈 골목', emoji: '🦑', avatarBg: '#C8786C', typeCode: 'QNV', scores: { A: -3, B: -1, C: 1 }, isVisible: true, testedAt: '2026-11-27 11:20' },
    { storeId: 6, storeName: '배니닭강정 · 영미네부침', marketId: 'gangneung', marketName: '강릉중앙시장', menus: ['닭강정·새우강정', '강릉감자전', '메밀전병'], intro: '50년 전통 배니닭강정(금성닭집)과 강릉 대표음식 10선 부침개 골목 감자전', emoji: '🥔', avatarBg: '#D29B68', typeCode: 'TNV', scores: { A: 1, B: -1, C: 3 }, isVisible: true, testedAt: '2026-11-27 11:40' },
    { storeId: 7, storeName: '진아·오복떡집 · 성창수산', marketId: 'dongmun', marketName: '동문재래시장', menus: ['수제오메기떡', '제주옥돔·갈치', '감귤·한라봉'], intro: '팥·흑임자·감귤 오메기떡 명소(진아·오복·시루원)와 제주 옥돔·갈치 성창수산', emoji: '🍊', avatarBg: '#DE9560', typeCode: 'TCP', scores: { A: 1, B: 3, C: -1 }, isVisible: true, testedAt: '2026-11-27 12:00' },
    { storeId: 8, storeName: '매향통닭 (팔달문 통닭골목)', marketId: 'paldalmun', marketName: '수원팔달문시장', menus: ['가마솥통닭', '닭똥집튀김', '전통순대'], intro: '1971년 개업, 튀김옷 없이 닭을 통째로 가마솥 기름에 바삭하게 튀기는 매향통닭', emoji: '🍗', avatarBg: '#D49B58', typeCode: 'QCP', scores: { A: -1, B: 3, C: -1 }, isVisible: true, testedAt: '2026-11-27 12:10' },
    { storeId: 9, storeName: '단양마늘만두 · 단빵제빵소', marketId: 'danyang', marketName: '단양구경시장', menus: ['마늘만두', '단양마늘빵', '흑마늘누룽지닭강정'], intro: '직접 달인 마늘기름 반죽 단양마늘만두와 줄 서는 단빵제빵소·흑마늘닭강정', emoji: '🥟', avatarBg: '#C9A66B', typeCode: 'TNP', scores: { A: 1, B: -3, C: -1 }, isVisible: true, testedAt: '2026-11-27 12:20' },
    { storeId: 10, storeName: '홍두깨칼국수 · 현대식당', marketId: 'onyang', marketName: '온양온천시장', menus: ['손칼국수(6,000원)', '소머리국밥', '칼제비·잔치국수'], intro: '멸치 육수 홍두깨손칼국수(6,000원)와 국밥골목 노포 현대식당 소머리국밥', emoji: '🍜', avatarBg: '#B58969', typeCode: 'QCV', scores: { A: -1, B: 3, C: 3 }, isVisible: true, testedAt: '2026-11-27 12:30' },
    { storeId: 11, storeName: '삼형제횟집 · 죽도회대게타운', marketId: 'jukdo', marketName: '포항죽도시장', menus: ['포항물회', '대게·회풀코스', '과메기·매운탕'], intro: '횟집 200여 곳이 모인 동해안 최대 어시장의 24시간 대게·물회 풀코스', emoji: '🦀', avatarBg: '#7E8F9C', typeCode: 'QNP', scores: { A: -1, B: -1, C: -3 }, isVisible: true, testedAt: '2026-11-27 12:40' },
    { storeId: 12, storeName: '명신손칼국수', marketId: 'seomun', marketName: '대구서문시장', menus: ['손칼제비', '손칼국수', '납작만두'], intro: '서문시장 칼국수 명물골목 대표 점포 명신손칼국수의 손칼국수와 칼제비', emoji: '🍜', avatarBg: '#A67A5B', typeCode: 'TCV', scores: { A: 3, B: 1, C: 3 }, isVisible: true, testedAt: '2026-11-27 12:50' },
    { storeId: 13, storeName: '조점례 남문피순대 · 옛날피순대', marketId: 'jeonju_nambu', marketName: '전주남부시장', menus: ['전주피순대', '순대국밥', '콩나물국밥'], intro: '순대집 8곳이 밀집한 남부시장 순대촌 대표 조점례 남문피순대와 1984년 옛날피순대', emoji: '🍲', avatarBg: '#C48A93', typeCode: 'TCP', scores: { A: 3, B: 3, C: -1 }, isVisible: true, testedAt: '2026-11-27 13:00' },
    { storeId: 14, storeName: '1969양동통닭 · 수일통닭', marketId: 'yangdong', marketName: '광주양동시장', menus: ['1969양동통닭', '수일통닭', '남도홍어'], intro: '전국 5만 번째 착한가게로 등록된 1969양동통닭과 호남 최대 홍어·생닭 거리', emoji: '🐓', avatarBg: '#C98B5B', typeCode: 'TCV', scores: { A: 3, B: 3, C: 3 }, isVisible: true, testedAt: '2026-11-27 13:10' },
    { storeId: 15, storeName: '산들횟집 (여수수산시장)', marketId: 'yeosu_susan', marketName: '여수수산시장', menus: ['제철활어·선어회', '여수붕장어', '초장집매운탕'], intro: '1층에서 고른 싱싱한 광어·참돔·붕장어를 2층 초장집 매운탕과 즐기는 산들횟집', emoji: '🐟', avatarBg: '#6B92A8', typeCode: 'QCP', scores: { A: -1, B: 3, C: -3 }, isVisible: true, testedAt: '2026-11-27 13:20' },
  ];

  async function fetchAllStores() {
    try {
      const res = await fetch('/api/stores');
      if (res.ok) {
        const data = await res.json();
        if (data.stores?.length) {
          localStoresFallback = data.stores;
          syncCustomMerchantsToMainList(data.stores);
          return data.stores;
        }
      }
    } catch {}
    syncCustomMerchantsToMainList(localStoresFallback);
    return localStoresFallback;
  }

  // 새로 등록된 상인 가게를 하단 대표 상인 소개 목록(window.IEUM_MERCHANTS)에도 실시간 동기화
  function syncCustomMerchantsToMainList(stores) {
    if (!window.IEUM_MERCHANTS) return;
    stores.forEach((st) => {
      if (st.storeId > 8) {
        const customId = `mer_custom_${st.storeId}`;
        const existing = window.IEUM_MERCHANTS.find((m) => m.id === customId);
        const cardObj = {
          id: customId,
          marketId: st.marketId || 'gwangjang',
          marketName: st.marketName || '광장시장',
          name: `${st.storeName} 사장님`,
          nickname: st.storeName,
          storeName: st.storeName,
          career: st.typeCode ? `성향 ${st.typeCode}` : '신규 등록 상인',
          specialty: (st.menus || []).join(' · '),
          emoji: st.emoji || '🏪',
          avatarBg: st.avatarBg || '#F4D1AE',
          quote: `“${st.intro || '전통시장의 따뜻한 정과 맛으로 맞이합니다!'}”`,
          story: `${st.marketName}에서 ${(st.menus || []).join(', ')} 메뉴로 손님들을 맞이하고 있는 등록 상인입니다.`,
          tags: [`#${st.marketName}`, ...(st.menus || []).map((x) => `#${x.replace(/\s+/g, '')}`)],
        };
        if (existing) {
          Object.assign(existing, cardObj);
        } else {
          window.IEUM_MERCHANTS.unshift(cardObj);
        }
      }
    });
  }

  async function fetchQuestionsAndTypes(audience) {
    const lang = getLang();
    try {
      const [qRes, tRes] = await Promise.all([
        fetch(`/api/test/questions?audience=${audience}&lang=${lang}`),
        fetch(`/api/types?lang=${lang}`),
      ]);
      if (qRes.ok && tRes.ok) {
        const qJson = await qRes.json();
        const tJson = await tRes.json();
        cachedMetaByLang[lang] = tJson;
        return { questions: qJson.questions, types: tJson.types, axes: tJson.axes };
      }
    } catch {}
    const fbRes = await fetch('bts_matching/questions_i18n.json').catch(() => null);
    if (fbRes && fbRes.ok) {
      const raw = await fbRes.json();
      const questions = raw.questions[audience].map((it) => {
        const tr = it[lang] || it.ko;
        return { qOrder: it.qOrder, axis: it.axis, question: tr.q, optionA: tr.a, optionB: tr.b };
      });
      const types = {};
      Object.entries(raw.types).forEach(([code, mp]) => {
        const tr = mp[lang] || mp.ko;
        types[code] = { typeCode: code, customerName: tr.customerName, merchantName: tr.merchantName, description: tr.desc };
      });
      const axes = {};
      Object.entries(raw.axes).forEach(([ax, mp]) => {
        const tr = mp[lang] || mp.ko;
        axes[ax] = { leftCode: mp.leftCode, rightCode: mp.rightCode, name: tr.name, leftLabel: tr.left, rightLabel: tr.right };
      });
      cachedMetaByLang[lang] = { types, axes };
      return { questions, types, axes };
    }
    throw new Error('Failed to load questions');
  }

  /* ==========================================================
     7. 로그인 · 회원가입 & 역할(이용자 / 상인) 선택 화면 제어
     - 팀 백엔드/OAuth 연동용 훅(window.IEUM_AUTH_API)을 제공합니다.
     ========================================================== */
  let selectedLoginRole = 'customer'; // 'customer' | 'merchant'
  let selectedAuthMode = 'login';     // 'login' | 'signup'

  /**
   * [팀 백엔드 연동 위치]
   * 카카오·구글 OAuth 및 자체 로그인/회원가입 API를 연결할 때
   * 아래 window.IEUM_AUTH_API의 함수를 수정하거나 덮어쓰면 됩니다.
   */
  window.IEUM_AUTH_API = {
    // 1) 카카오 로그인 버튼 클릭 시 호출됨 (role: 'customer' | 'merchant')
    onKakaoLogin(role) {
      // TODO: 팀 백엔드 카카오 OAuth 인가 주소로 이동시키세요.
      // 예: location.href = `/api/auth/kakao?role=${role}`;
      showToast(`💛 카카오 로그인 버튼 클릭됨 (선택 역할: ${role === 'merchant' ? '상인' : '이용자'} · 백엔드 API 연동 준비 완료)`);
    },

    // 2) 구글 로그인 버튼 클릭 시 호출됨 (role: 'customer' | 'merchant')
    onGoogleLogin(role) {
      // TODO: 팀 백엔드 구글 OAuth 인가 주소로 이동시키세요.
      // 예: location.href = `/api/auth/google?role=${role}`;
      showToast(`🌐 Google 로그인 버튼 클릭됨 (선택 역할: ${role === 'merchant' ? '상인' : '이용자'} · 백엔드 API 연동 준비 완료)`);
    },
  };

  function updateLoginScreenTexts() {
    const d = { ...BTS_UI_I18N.ko, ...t() };
    const isMerc = selectedLoginRole === 'merchant';

    if ($('#i18nLoginTitle')) $('#i18nLoginTitle').textContent = d.loginTitle;
    if ($('#i18nLoginSub')) $('#i18nLoginSub').innerHTML = d.loginSub;
    if ($('#i18nRoleCustomerTitle')) $('#i18nRoleCustomerTitle').textContent = d.roleCustomerTitle;
    if ($('#i18nRoleCustomerDesc')) $('#i18nRoleCustomerDesc').textContent = d.roleCustomerDesc;
    if ($('#i18nRoleMerchantTitle')) $('#i18nRoleMerchantTitle').textContent = d.roleMerchantTitle;
    if ($('#i18nRoleMerchantDesc')) $('#i18nRoleMerchantDesc').textContent = d.roleMerchantDesc;

    if ($('#tabAuthLogin')) $('#tabAuthLogin').textContent = d.tabAuthLogin;
    if ($('#tabAuthSignup')) $('#tabAuthSignup').textContent = d.tabAuthSignup;

    if ($('#i18nLoginIdLabel')) $('#i18nLoginIdLabel').textContent = d.loginIdLabel;
    if ($('#loginIdInput')) $('#loginIdInput').placeholder = d.loginIdPlaceholder;
    if ($('#i18nLoginPwLabel')) $('#i18nLoginPwLabel').textContent = d.loginPwLabel;
    if ($('#loginPwInput')) $('#loginPwInput').placeholder = d.loginPwPlaceholder;
    if ($('#i18nSelectMyStoreLabel')) $('#i18nSelectMyStoreLabel').textContent = d.selectMyStoreLabel;
    if ($('#i18nAuthRoleHint')) {
      $('#i18nAuthRoleHint').textContent = isMerc ? d.mercLoginHint : d.custLoginHint;
    }
    if ($('#btnSubmitLogin')) {
      $('#btnSubmitLogin').textContent = isMerc ? d.startAsMerchantBtn : d.startAsCustomerBtn;
    }

    if ($('#i18nSocialDivider')) $('#i18nSocialDivider').textContent = d.socialDivider;
    if ($('#i18nKakaoLoginBtn')) $('#i18nKakaoLoginBtn').textContent = d.kakaoLoginBtn;
    if ($('#i18nGoogleLoginBtn')) $('#i18nGoogleLoginBtn').textContent = d.googleLoginBtn;
    if ($('#i18nNoAccountYet')) $('#i18nNoAccountYet').textContent = d.noAccountYet;
    if ($('#btnGotoSignup')) $('#btnGotoSignup').textContent = d.gotoSignupBtn;
    if ($('#i18nAlreadyHaveAccount')) $('#i18nAlreadyHaveAccount').textContent = d.alreadyHaveAccount;
    if ($('#btnGotoLogin')) $('#btnGotoLogin').textContent = d.gotoLoginBtn;

    if ($('#i18nSignupIdLabel')) $('#i18nSignupIdLabel').textContent = d.signupIdLabel;
    if ($('#signupIdInput')) $('#signupIdInput').placeholder = d.signupIdPlaceholder;
    if ($('#i18nSignupPwLabel')) $('#i18nSignupPwLabel').textContent = d.signupPwLabel;
    if ($('#signupPwInput')) $('#signupPwInput').placeholder = d.signupPwPlaceholder;
    if ($('#i18nSignupPwConfirmLabel')) $('#i18nSignupPwConfirmLabel').textContent = d.signupPwConfirmLabel;
    if ($('#signupPwConfirmInput')) $('#signupPwConfirmInput').placeholder = d.signupPwConfirmPlaceholder;
    if ($('#i18nSignupNameLabel')) $('#i18nSignupNameLabel').textContent = d.signupNameLabel;
    if ($('#signupNameInput')) $('#signupNameInput').placeholder = d.signupNamePlaceholder;

    if ($('#i18nMerchantRegDivider')) $('#i18nMerchantRegDivider').textContent = d.merchantRegDivider;
    if ($('#i18nRegStoreNameLabel')) $('#i18nRegStoreNameLabel').textContent = d.regStoreNameLabel;
    if ($('#i18nRegMarketLabel')) $('#i18nRegMarketLabel').textContent = d.regMarketLabel;
    if ($('#i18nRegMenusLabel')) $('#i18nRegMenusLabel').textContent = d.regMenusLabel;
    if ($('#i18nRegIntroLabel')) $('#i18nRegIntroLabel').textContent = d.regIntroLabel;
    if ($('#i18nRegEmojiLabel')) $('#i18nRegEmojiLabel').textContent = d.regEmojiLabel;
    if ($('#i18nMerchantCodeLabel')) $('#i18nMerchantCodeLabel').textContent = d.merchantCodeLabel;
    if ($('#btnAutoFillCode')) $('#btnAutoFillCode').textContent = d.autoFillCodeBtn;
    if ($('#btnSubmitSignup')) {
      $('#btnSubmitSignup').textContent = isMerc ? d.submitSignupMercBtn : d.submitSignupCustBtn;
    }
  }

  async function populateLoginSelects() {
    const stores = await fetchAllStores();
    const storeSel = $('#loginMerchantStoreSelect');
    if (storeSel) {
      storeSel.innerHTML = stores.map((s) => `
        <option value="${s.storeId}" ${Number(s.storeId) === Number(authState.storeId) ? 'selected' : ''}>
          [${s.marketName}] ${s.storeName} ${s.typeCode ? `(${s.typeCode})` : '(미응시)'}
        </option>
      `).join('');
    }

    const marketSel = $('#regMarketSelect');
    if (marketSel && !marketSel.options.length) {
      const markets = (window.MARKETS || []).slice(0, 50);
      marketSel.innerHTML = markets.map((m) => `
        <option value="${m.id}" data-mname="${m.name}">[${m.sido}] ${m.name}</option>
      `).join('');
    }

    const langRow = $('#loginLangRow');
    if (langRow) {
      const LANGS = [
        ['ko', '한국어'], ['en', 'EN'], ['ja', '日本語'],
        ['zh', '中文'], ['fr', 'FR'], ['es', 'ES'],
      ];
      const curLang = getLang();
      langRow.innerHTML = LANGS.map(([code, label]) => `
        <button type="button" class="login-lang-chip ${code === curLang ? 'active' : ''}" data-login-lang="${code}">${label}</button>
      `).join('');
    }
  }

  function showLoginOverlay(defaultRole = null, defaultMode = 'login') {
    const overlay = $('#loginOverlay');
    if (!overlay) return;
    if (defaultRole) selectedLoginRole = defaultRole;
    selectedAuthMode = defaultMode;
    syncAuthRoleAndModeUI();
    populateLoginSelects();
    updateLoginScreenTexts();
    overlay.hidden = false;
  }

  function hideLoginOverlay() {
    const overlay = $('#loginOverlay');
    if (overlay) overlay.hidden = true;
  }

  function syncAuthRoleAndModeUI() {
    const isMerc = selectedLoginRole === 'merchant';
    const isSignup = selectedAuthMode === 'signup';

    $$('.role-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.loginRole === selectedLoginRole);
    });
    $$('.auth-mode-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.authMode === selectedAuthMode);
    });

    const loginPanel = $('#authPanelLogin');
    const signupPanel = $('#authPanelSignup');
    if (loginPanel) loginPanel.hidden = isSignup;
    if (signupPanel) signupPanel.hidden = !isSignup;

    // 상인 역할일 때만 로그인 내 가게 선택창 / 회원가입 가게 등록창 표시
    const mercStoreField = $('#loginMerchantStoreField');
    if (mercStoreField) mercStoreField.hidden = !isMerc;

    const mercSignupBox = $('#signupMerchantFieldsBox');
    if (mercSignupBox) mercSignupBox.hidden = !isMerc;

    updateLoginScreenTexts();
  }

  function switchLoginRoleTab(role) {
    selectedLoginRole = role;
    syncAuthRoleAndModeUI();
  }

  function switchAuthModeTab(mode) {
    selectedAuthMode = mode;
    syncAuthRoleAndModeUI();
  }

  /* ---------- 8. 역할별 UI 적용 (이용자는 상인모드 숨김 / 상인은 상인 대시보드 표시) ---------- */
  async function applyRoleUI() {
    const isMerchant = authState.role === 'merchant';
    const custHero = $('#customerBtsHero');
    const mercDash = $('#merchantOnlyDashboard');
    const roleBadge = $('#roleBadgeBtn');

    // 혹시 이전에 동적으로 추가된 상인모드 버튼이 있다면 제거 (이용자에게 절대 안 보이게!)
    const legacyBtn = $('#openMerchantModeBtn');
    if (legacyBtn) legacyBtn.parentElement?.remove();

    if (isMerchant) {
      // [상인 로그인 상태] 손님용 BTS 배너는 숨기고 사장님 전용 대시보드만 표시
      if (custHero) custHero.hidden = true;
      if (mercDash) mercDash.hidden = false;
      await refreshMerchantDashboardCard();
    } else {
      // [일반 이용자 로그인 상태] 상인 대시보드를 완전히 숨기고 손님용 BTS 배너만 표시
      if (custHero) custHero.hidden = false;
      if (mercDash) mercDash.hidden = true;
    }

    if (roleBadge) {
      roleBadge.textContent = isMerchant
        ? t().roleBadgeMerchantFmt(authState.storeName || '상인')
        : t().roleBadgeCustomerFmt(authState.userName || '이용자');
      roleBadge.classList.toggle('is-merchant', isMerchant);
    }

    // 사이드바 메뉴에 로그아웃/역할전환 항목이 없으면 추가
    const drawerMenu = $('#drawerMenu');
    if (drawerMenu && !$('#drawerLogoutItem')) {
      const li = document.createElement('li');
      li.id = 'drawerLogoutItem';
      li.innerHTML = `<button type="button" id="btnDrawerLogout" style="color:var(--color-primary); font-weight:700;">${t().drawerLogoutBtn}</button>`;
      drawerMenu.appendChild(li);
      $('#btnDrawerLogout').addEventListener('click', () => {
        $('#drawerDim')?.click();
        showLoginOverlay(authState.role);
      });
    } else if ($('#btnDrawerLogout')) {
      $('#btnDrawerLogout').textContent = t().drawerLogoutBtn;
    }
  }

  async function refreshMerchantDashboardCard() {
    const lang = getLang();
    if (!cachedMetaByLang[lang]) {
      await fetchQuestionsAndTypes('merchant');
    }
    const { types, axes } = cachedMetaByLang[lang];
    const storeData = await fetchMerchantStoreData(authState.storeId);
    authState.storeName = storeData.storeName;

    const d = t();
    if ($('#merchantDashBadge')) $('#merchantDashBadge').textContent = d.merchantDashBadge;
    if ($('#merchantDashTitle')) $('#merchantDashTitle').textContent = d.merchantDashTitleFmt(storeData.storeName);
    if ($('#merchantDashDesc')) $('#merchantDashDesc').textContent = d.merchantDashDesc;
    if ($('#btnMerchantEditProfile')) $('#btnMerchantEditProfile').textContent = d.btnMerchantEditProfile;
    if ($('#btnMerchantAddNewStore')) $('#btnMerchantAddNewStore').textContent = d.btnMerchantAddNewStore;

    const takeBtn = $('#btnMerchantTakeTest');
    const statusBox = $('#merchantDashStatusBox');
    const hasTest = storeData.hasPersonality && storeData.typeCode;

    if (takeBtn) {
      takeBtn.textContent = hasTest ? d.btnMerchantRetakeTest : d.btnMerchantTakeTest;
    }

    if (statusBox) {
      if (hasTest) {
        const tInfo = types[storeData.typeCode] || {};
        statusBox.innerHTML = `
          <div class="m-dash-box tested">
            <div class="m-dash-top">
              <span class="merchant-avatar" style="width:44px;height:44px;font-size:22px;background:${storeData.avatarBg || '#F4D1AE'}">${storeData.emoji || '🏪'}</span>
              <div style="text-align:left; flex:1;">
                <span class="match-pct-pill">${storeData.typeCode} · ${tInfo.merchantName || storeData.typeCode}</span>
                <span class="perfect-match-pill">${storeData.isVisible ? '🟢 노출 ON' : '⚪ 노출 OFF'}</span>
                <p style="font-size:12px; margin-top:4px; color:#5a4234;">📍 ${storeData.marketName} · ${(storeData.menus || []).join(', ')}</p>
              </div>
            </div>
            ${storeData.scores ? renderAxisBarsHTML(storeData.scores, axes) : ''}
          </div>
        `;
      } else {
        statusBox.innerHTML = `
          <div class="m-dash-box untested">
            <p style="font-size:13px; font-weight:700; color:#8a3b3b;">${d.notTestedMsg}</p>
            <small style="display:block; margin-top:4px; color:#6c5142;">📍 ${storeData.marketName} · ${storeData.storeName} (${(storeData.menus || []).join(', ')})</small>
          </div>
        `;
      }
    }
  }

  /* ---------- 9. 신규 상인·가게 등록 처리 ---------- */
  async function registerNewMerchantStore({ storeName, marketId, marketName, menus, intro, emoji, merchantCode }) {
    // 1) 서버 API 호출 (POST /api/merchant/register)
    try {
      const res = await fetch('/api/merchant/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storeName, marketId, marketName, menus, intro, emoji, merchantCode }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(`⚠️ ${data.error || t().invalidCodeToast}`);
        return null;
      }
      await fetchAllStores();
      return data;
    } catch {
      // 2) 오프라인(file://) 폴백
      if (!['IEUM-2026', 'IEUM2026', '1234'].includes(String(merchantCode).trim().toUpperCase())) {
        showToast(`⚠️ ${t().invalidCodeToast}`);
        return null;
      }
      const newId = Math.max(8, ...localStoresFallback.map((s) => s.storeId)) + 1;
      const newStore = {
        storeId: newId,
        storeName,
        marketId,
        marketName,
        menus,
        intro,
        emoji: emoji || '🏪',
        avatarBg: '#F4D1AE',
        typeCode: null,
        scores: null,
        isVisible: true,
        testedAt: null,
      };
      localStoresFallback.unshift(newStore);
      syncCustomMerchantsToMainList(localStoresFallback);
      return newStore;
    }
  }

  // 상인 로그인 상태에서 [+ 신규 상인 추가 등록] 모달 열기
  function openNewStoreRegistrationModal() {
    const markets = (window.MARKETS || []).slice(0, 50);
    const marketOpts = markets.map((m) => `<option value="${m.id}" data-mname="${m.name}">[${m.sido}] ${m.name}</option>`).join('');
    const d = t();

    openBtsModal(`
      <div class="modal-head">
        <h3>${d.mSubRegister}</h3>
        <button type="button" class="btn-sm" data-close-modal>${d.closeBtn}</button>
      </div>
      <div class="form-field">
        <label>${d.regStoreNameLabel}</label>
        <input type="text" id="modalRegStoreName" placeholder="예: 성우네 명물 씨앗호떡" maxlength="20" />
      </div>
      <div class="form-field">
        <label>${d.regMarketLabel}</label>
        <select id="modalRegMarket">${marketOpts}</select>
      </div>
      <div class="form-field">
        <label>${d.regMenusLabel}</label>
        <input type="text" id="modalRegMenus" placeholder="예: 꿀씨앗호떡, 흑임자호떡, 식혜" />
      </div>
      <div class="form-field">
        <label>${d.regIntroLabel}</label>
        <input type="text" id="modalRegIntro" placeholder="예: 25년째 직접 반죽해 굽는 겉바속촉 호떡" maxlength="40" />
      </div>
      <div class="form-field">
        <label>${d.regEmojiLabel}</label>
        <select id="modalRegEmoji">
          <option value="🥞">🥞 전 · 빈대떡 · 호떡</option>
          <option value="🍢">🍢 어묵 · 분식 · 꼬치</option>
          <option value="🍜">🍜 칼국수 · 국밥 · 면류</option>
          <option value="🍗">🍗 닭강정 · 튀김 · 정육</option>
          <option value="🍊">🍊 과일 · 떡 · 한과</option>
          <option value="🦀">🦀 수산물 · 건어물 · 횟집</option>
          <option value="🧣">🧣 의류 · 침구 · 잡화</option>
          <option value="🍹">🍹 청년몰 카페 · 디저트</option>
        </select>
      </div>
      <button type="button" class="btn-primary" id="btnSubmitModalNewStore">${d.registerAndStartBtn}</button>
    `);

    modalCard.querySelector('#btnSubmitModalNewStore')?.addEventListener('click', async () => {
      const storeName = modalCard.querySelector('#modalRegStoreName').value.trim();
      const mSel = modalCard.querySelector('#modalRegMarket');
      const marketId = mSel.value;
      const marketName = mSel.selectedOptions[0]?.dataset.mname || '광장시장';
      const menus = modalCard.querySelector('#modalRegMenus').value.split(',').map((x) => x.trim()).filter(Boolean).slice(0, 3);
      const intro = modalCard.querySelector('#modalRegIntro').value.trim();
      const emoji = modalCard.querySelector('#modalRegEmoji').value;

      if (!storeName || !menus.length) {
        showToast('⚠️ 가게 이름과 대표 메뉴는 필수입니다!');
        return;
      }

      const created = await registerNewMerchantStore({
        storeName, marketId, marketName, menus, intro, emoji, merchantCode: 'IEUM-2026',
      });
      if (!created) return;

      authState.storeId = created.storeId;
      authState.storeName = created.storeName;
      localStorage.setItem(AUTH_KEY, JSON.stringify(authState));
      closeBtsModal();
      await applyRoleUI();
      // 하단 상인 카드 목록 갱신
      document.querySelector('#merchantFilter .chip-btn.active')?.click();
      showToast(d.registeredToastFmt(created.storeName));
      // 등록 직후 바로 상인 성향 테스트(9문항) 시작!
      setTimeout(() => startUnifiedQuiz('merchant', created.storeId), 400);
    });
  }

  /* ---------- 10. [4-2 공통] 9문항 테스트 진행 화면 ---------- */
  let currentQuiz = {
    audience: 'customer',
    storeId: 1,
    step: 0,
    answers: [],
    questions: [],
    types: {},
    axes: {},
  };

  async function startUnifiedQuiz(audience = 'customer', storeId = 1) {
    // [보안/권한 체크] 일반 이용자는 상인 테스트를 열 수 없음
    if (audience === 'merchant' && authState.role !== 'merchant') {
      showLoginOverlay('merchant');
      return;
    }
    const data = await fetchQuestionsAndTypes(audience);
    currentQuiz = {
      audience,
      storeId,
      step: 0,
      answers: [],
      questions: data.questions,
      types: data.types,
      axes: data.axes,
    };
    renderQuizStepModal();
  }

  function renderQuizStepModal() {
    const { audience, step, questions, answers } = currentQuiz;
    const q = questions[step];
    const total = questions.length;
    const pct = Math.round(((step + 1) / total) * 100);
    const prevChoice = answers[step] || null;
    const guideText = audience === 'merchant' ? t().merchantGuideBanner : t().customerGuideBanner;

    openBtsModal(`
      <div class="modal-head">
        <div style="display:flex; align-items:center; gap:8px;">
          ${step > 0 ? `<button type="button" class="btn-sm" id="btsUnifiedPrevBtn">${t().prevBtn}</button>` : ''}
          <h3>BTS TEST (${step + 1} / ${total})</h3>
        </div>
        <button type="button" class="btn-sm" data-close-modal>${t().closeBtn}</button>
      </div>
      <div class="bts-guide-banner ${audience}">${guideText}</div>
      <div class="progress-bar"><span style="width:${pct}%"></span></div>
      <p class="quiz-q">Q${q.qOrder}. ${q.question}</p>
      <div class="quiz-opts">
        <button type="button" class="quiz-opt big-ab ${prevChoice === 'A' ? 'selected' : ''}" data-choice="A">
          <span class="ab-badge">A</span>
          <span>${q.optionA}</span>
        </button>
        <button type="button" class="quiz-opt big-ab ${prevChoice === 'B' ? 'selected' : ''}" data-choice="B">
          <span class="ab-badge">B</span>
          <span>${q.optionB}</span>
        </button>
      </div>
    `);

    modalCard.querySelectorAll('[data-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = btn.dataset.choice;
        currentQuiz.answers[step] = choice;
        if (step + 1 < total) {
          currentQuiz.step += 1;
          renderQuizStepModal();
        } else {
          finishUnifiedQuiz();
        }
      });
    });

    modalCard.querySelector('#btsUnifiedPrevBtn')?.addEventListener('click', () => {
      currentQuiz.step -= 1;
      renderQuizStepModal();
    });
  }

  async function finishUnifiedQuiz() {
    const { audience, storeId, answers } = currentQuiz;
    if (audience === 'merchant') {
      try {
        const res = await fetch('/api/merchant/personality', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ storeId, authStoreId: storeId, answers }),
        });
        if (res.ok) {
          await fetchAllStores();
          await refreshMerchantDashboardCard();
          document.querySelector('#merchantFilter .chip-btn.active')?.click();
          await openMerchantResultAndProfileModal(storeId);
          return;
        }
      } catch {}
      const calc = calculatePersonalityJS(answers);
      const st = localStoresFallback.find((s) => s.storeId === Number(storeId));
      if (st) {
        st.typeCode = calc.typeCode;
        st.scores = calc.scores;
        st.testedAt = new Date().toISOString().slice(0, 16).replace('T', ' ');
      }
      syncCustomMerchantsToMainList(localStoresFallback);
      await refreshMerchantDashboardCard();
      document.querySelector('#merchantFilter .chip-btn.active')?.click();
      await openMerchantResultAndProfileModal(storeId);
    } else {
      const calc = calculatePersonalityJS(answers);
      localStorage.setItem('ieum.last_bts_v2', JSON.stringify(calc));
      const prevBtn = $('#prevBtsBtn');
      if (prevBtn) prevBtn.hidden = false;
      await openCustomerResultModal(calc.scores, answers);
    }
  }

  /* ---------- 11. [4-4 손님] 손님 결과 화면 + 추천 상인 최대 3명 ---------- */
  async function openCustomerResultModal(scores, answers = null) {
    const lang = getLang();
    if (!cachedMetaByLang[lang]) {
      await fetchQuestionsAndTypes('customer');
    }
    const { types, axes } = cachedMetaByLang[lang];
    const customerType =
      (scores.A > 0 ? 'T' : 'Q') +
      (scores.B > 0 ? 'C' : 'N') +
      (scores.C > 0 ? 'V' : 'P');
    const cTypeInfo = types[customerType] || { customerName: customerType, description: '' };

    let matchedMerchants = [];
    let networkError = false;

    try {
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(answers ? { answers, lang } : { scores, lang }),
      });
      if (res.ok) {
        const data = await res.json();
        matchedMerchants = data.merchants || [];
      } else {
        throw new Error('API Error');
      }
    } catch {
      try {
        matchedMerchants = localStoresFallback
          .filter((m) => m.isVisible && m.typeCode && m.storeName && m.menus?.length)
          .map((m) => {
            const mr = calculateMatchPercentJS(scores, m.scores);
            return {
              ...m,
              typeName: types[m.typeCode]?.merchantName || m.typeCode,
              matchPercent: mr.matchPercent,
              perfectMatch: mr.perfectMatch,
            };
          })
          .sort((a, b) => b.matchPercent - a.matchPercent)
          .slice(0, 3);
      } catch {
        networkError = true;
      }
    }

    const axisBarsHTML = renderAxisBarsHTML(scores, axes);

    let merchantsSectionHTML = '';
    if (networkError) {
      merchantsSectionHTML = `
        <div class="bts-empty-box">
          <p>${t().networkErrorMsg}</p>
          <button type="button" class="btn-outline" id="btsRetryMatchLoadBtn">${t().retryLoadBtn}</button>
        </div>
      `;
    } else if (matchedMerchants.length === 0) {
      merchantsSectionHTML = `
        <div class="bts-empty-box">
          <p>${t().emptyMerchantsMsg}</p>
          <button type="button" class="btn-primary" id="btsGotoMapEmptyBtn">${t().gotoMapBtn}</button>
        </div>
      `;
    } else {
      merchantsSectionHTML = `
        <div class="bts-match-list">
          ${matchedMerchants.map((m, idx) => `
            <article class="bts-match-card">
              <div class="bts-match-top">
                <div class="merchant-avatar" style="background:${m.avatarBg || '#F3D6CE'}">${m.emoji || '🏪'}</div>
                <div class="bts-match-info">
                  <div class="bts-badge-row">
                    <span class="match-pct-pill">${t().matchRateLabel} ${m.matchPercent}%</span>
                    ${m.perfectMatch ? `<span class="perfect-match-pill">${t().perfectMatchBadge}</span>` : ''}
                  </div>
                  <h4>${m.storeName}</h4>
                  <small>📍 ${m.marketName} · ${m.typeName} (${m.typeCode})</small>
                </div>
              </div>
              ${m.intro ? `<p class="bts-match-intro">“${m.intro}”</p>` : ''}
              <div class="merchant-tags">
                ${(m.menus || []).map((menu) => `<span>🍽️ ${menu}</span>`).join('')}
              </div>
              <div class="merchant-actions">
                <button type="button" class="btn-outline" data-bts-route="${m.marketId}">${t().routeBtn}</button>
                <button type="button" class="btn-primary" style="margin-top:0; height:40px; font-size:13px;" data-bts-detail="${idx}">${t().viewStoreBtn}</button>
              </div>
            </article>
          `).join('')}
        </div>
      `;
    }

    openBtsModal(`
      <div class="modal-head">
        <h3>🎉 BTS TEST (${customerType})</h3>
        <button type="button" class="btn-sm" data-close-modal>${t().closeBtn}</button>
      </div>
      <div class="bts-result-hero">
        <span class="bts-hero-badge">${customerType}</span>
        <h2>${cTypeInfo.customerName}</h2>
        <p>${cTypeInfo.description}</p>
      </div>
      ${axisBarsHTML}
      <div class="bts-match-section">
        <h4 class="bts-sec-subtitle">${t().matchedMerchantsTitle}</h4>
        ${merchantsSectionHTML}
      </div>
      <div class="sheet-subactions" style="margin-top:14px;">
        <button type="button" class="btn-outline" id="btsCustRetryBtn">${t().retryBtn}</button>
        <button type="button" class="btn-outline" id="btsCustShareBtn">${t().shareBtn}</button>
      </div>
    `);

    modalCard.querySelector('#btsCustRetryBtn')?.addEventListener('click', () => startUnifiedQuiz('customer'));
    modalCard.querySelector('#btsRetryMatchLoadBtn')?.addEventListener('click', () => openCustomerResultModal(scores));
    modalCard.querySelector('#btsGotoMapEmptyBtn')?.addEventListener('click', () => {
      closeBtsModal();
      document.querySelector('.tabbar .tab[data-tab="home"]')?.click();
    });
    modalCard.querySelector('#btsCustShareBtn')?.addEventListener('click', async () => {
      const topM = matchedMerchants[0];
      const text = `[IEUM BTS TEST] ${cTypeInfo.customerName} (${customerType})` +
        (topM ? ` — ${topM.storeName} (${topM.matchPercent}%)` : '');
      if (navigator.share) {
        try { await navigator.share({ title: 'IEUM BTS TEST', text, url: location.href }); return; } catch {}
      }
      navigator.clipboard?.writeText(text);
      showToast('📋 Copied!');
    });

    modalCard.querySelectorAll('[data-bts-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mId = btn.dataset.btsRoute;
        const m = (window.MARKETS || []).find((x) => x.id === mId);
        const q = m ? `${m.region} ${m.name}` : mId;
        window.open(`https://map.naver.com/p/search/${encodeURIComponent(q)}`, '_blank', 'noopener');
      });
    });

    modalCard.querySelectorAll('[data-bts-detail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = matchedMerchants[Number(btn.dataset.btsDetail)];
        if (m) openMerchantMatchDetailModal(scores, customerType, m, axes);
      });
    });
  }

  /* ---------- 12. [4-5 손님] 추천 상인 상세 ("왜 추천됐을까?") ---------- */
  function openMerchantMatchDetailModal(customerScores, customerType, merchant, axes) {
    const mScores = merchant.scores || { A: 1, B: 1, C: 1 };
    const axisList = ['A', 'B', 'C'];

    const compareRowsHTML = axisList.map((ax) => {
      const meta = axes[ax];
      const cLeft = customerScores[ax] > 0;
      const mLeft = mScores[ax] > 0;
      const same = cLeft === mLeft;
      const cTrait = cLeft ? meta.leftLabel : meta.rightLabel;
      const mTrait = mLeft ? meta.leftLabel : meta.rightLabel;
      const cLetter = cLeft ? meta.leftCode : meta.rightCode;
      const mLetter = mLeft ? meta.leftCode : meta.rightCode;

      return `
        <div class="why-row ${same ? 'same' : 'diff'}">
          <div class="why-letters">
            <span class="letter-box">${cLetter}</span>
            <span class="vs-dot">${same ? '✓' : '↔'}</span>
            <span class="letter-box">${mLetter}</span>
          </div>
          <div class="why-text">
            <b>${meta.name}</b>
            <p>${same ? t().bothSameFmt(cTrait) : t().diffStyleFmt(cTrait, mTrait)}</p>
          </div>
        </div>
      `;
    }).join('');

    openBtsModal(`
      <div class="modal-head">
        <div style="display:flex; align-items:center; gap:8px;">
          <button type="button" class="btn-sm" id="backToCustResBtn">${t().prevBtn}</button>
          <h3>${merchant.storeName}</h3>
        </div>
        <button type="button" class="btn-sm" data-close-modal>${t().closeBtn}</button>
      </div>
      <div class="merchant-card">
        <div class="merchant-top">
          <div class="merchant-avatar" style="background:${merchant.avatarBg || '#F3D6CE'}">${merchant.emoji || '🏪'}</div>
          <div class="merchant-meta">
            <div class="bts-badge-row">
              <span class="match-pct-pill">${t().matchRateLabel} ${merchant.matchPercent}%</span>
              ${merchant.perfectMatch ? `<span class="perfect-match-pill">${t().perfectMatchBadge}</span>` : ''}
            </div>
            <h4>${merchant.storeName}</h4>
            <small>📍 ${merchant.marketName} · ${merchant.typeName} (${merchant.typeCode})</small>
          </div>
        </div>
        ${merchant.intro ? `<div class="merchant-quote">“${merchant.intro}”</div>` : ''}
        <div style="margin-top:10px;">
          <small style="font-weight:700; color:var(--color-primary);">${t().menusLabel}</small>
          <div class="merchant-tags" style="margin-top:4px;">
            ${(merchant.menus || []).map((menu) => `<span>🍽️ ${menu}</span>`).join('')}
          </div>
        </div>
      </div>

      <div class="why-matched-box">
        <h4>${t().whyMatchedTitle}</h4>
        ${compareRowsHTML}
      </div>

      <div class="sheet-subactions" style="margin-top:12px;">
        <button type="button" class="btn-outline" id="detailGotoMapBtn">${t().gotoMapBtn}</button>
        <button type="button" class="btn-primary" id="detailRouteBtn" style="margin-top:0; height:40px; font-size:13.5px;">${t().routeBtn}</button>
      </div>
    `);

    modalCard.querySelector('#backToCustResBtn')?.addEventListener('click', () => {
      openCustomerResultModal(customerScores);
    });
    modalCard.querySelector('#detailGotoMapBtn')?.addEventListener('click', () => {
      closeBtsModal();
      const mapPin = document.querySelector(`.pin[data-id="${merchant.marketId}"]`);
      if (mapPin) mapPin.click();
    });
    modalCard.querySelector('#detailRouteBtn')?.addEventListener('click', () => {
      const m = (window.MARKETS || []).find((x) => x.id === merchant.marketId);
      const q = m ? `${m.region} ${m.name} ${merchant.storeName}` : merchant.storeName;
      window.open(`https://map.naver.com/p/search/${encodeURIComponent(q)}`, '_blank', 'noopener');
    });
  }

  /* ---------- 13. [4-1 & 4-3 상인] 상인 결과 + 프로필 설정 모달 ---------- */
  async function fetchMerchantStoreData(storeId) {
    try {
      const res = await fetch(`/api/merchant/personality?storeId=${storeId}`);
      if (res.ok) return await res.json();
    } catch {}
    const st = localStoresFallback.find((s) => s.storeId === Number(storeId)) || localStoresFallback[0];
    return {
      ...st,
      hasPersonality: Boolean(st.typeCode),
      stores: localStoresFallback.map((x) => ({
        store_id: x.storeId,
        store_name: x.storeName,
        market_name: x.marketName,
        type_code: x.typeCode,
      })),
    };
  }

  async function openMerchantResultAndProfileModal(storeId = authState.storeId) {
    if (authState.role !== 'merchant') {
      showLoginOverlay('merchant');
      return;
    }
    authState.storeId = Number(storeId) || 1;
    const lang = getLang();
    if (!cachedMetaByLang[lang]) {
      await fetchQuestionsAndTypes('merchant');
    }
    const { types, axes } = cachedMetaByLang[lang];
    const storeData = await fetchMerchantStoreData(authState.storeId);
    authState.storeName = storeData.storeName;
    localStorage.setItem(AUTH_KEY, JSON.stringify(authState));

    const hasTest = storeData.hasPersonality && storeData.typeCode;
    const typeInfo = hasTest ? (types[storeData.typeCode] || {}) : null;

    const storeOptionsHTML = (storeData.stores || []).map((s) => `
      <option value="${s.store_id}" ${Number(s.store_id) === authState.storeId ? 'selected' : ''}>
        [${s.market_name}] ${s.store_name} ${s.type_code ? `(${s.type_code})` : '(미응시)'}
      </option>
    `).join('');

    const marketOptionsHTML = (window.MARKETS || []).slice(0, 50).map((m) => `
      <option value="${m.id}" data-mname="${m.name}" ${m.id === storeData.marketId ? 'selected' : ''}>
        [${m.sido}] ${m.name}
      </option>
    `).join('');

    openBtsModal(`
      <div class="modal-head">
        <h3>${t().merchantHomeTitle}</h3>
        <button type="button" class="btn-sm" data-close-modal>${t().closeBtn}</button>
      </div>

      <div class="form-field">
        <label>${t().selectStoreLabel}</label>
        <select id="merchantStoreSelect">${storeOptionsHTML}</select>
      </div>

      <div class="merchant-status-card ${hasTest ? 'tested' : 'untested'}">
        ${hasTest ? `
          <span class="bts-hero-badge">${storeData.typeCode}</span>
          <h4 style="font-size:18px; margin-top:6px;">${typeInfo.merchantName || storeData.typeCode}</h4>
          <p style="font-size:12.5px; color:#5a4234; margin-top:4px;">${typeInfo.description || ''}</p>
          <small style="display:block; margin-top:6px; color:var(--color-primary);">
            ${t().testedStatusFmt(typeInfo.merchantName || storeData.typeCode, storeData.typeCode, (storeData.testedAt || '').slice(0, 16))}
          </small>
          <div class="merchant-rec-notice">${t().merchantRecommendNotice}</div>
          <button type="button" class="btn-outline" id="runMerchantQuizBtn" style="width:100%; margin-top:8px;">
            ${t().retakeMerchantTestBtn}
          </button>
        ` : `
          <p style="font-size:13.5px; font-weight:700;">${t().notTestedMsg}</p>
          <button type="button" class="btn-primary" id="runMerchantQuizBtn" style="margin-top:10px;">
            ${t().startMerchantTestBtn}
          </button>
        `}
      </div>

      ${hasTest && storeData.scores ? renderAxisBarsHTML(storeData.scores, axes) : ''}

      <div class="merchant-profile-form">
        <h4 class="bts-sec-subtitle">${t().profileSectionTitle}</h4>
        <div class="form-field">
          <label>${t().storeNameLabel}</label>
          <input type="text" id="pfStoreName" maxlength="20" value="${storeData.storeName || ''}" />
        </div>
        <div class="form-field">
          <label>${t().marketSelectLabel}</label>
          <select id="pfMarketSelect">${marketOptionsHTML}</select>
        </div>
        <div class="form-field">
          <label>${t().menusInputLabel}</label>
          <input type="text" id="pfMenus" value="${(storeData.menus || []).join(', ')}" placeholder="예: 녹두빈대떡, 고기완자, 마약김밥" />
        </div>
        <div class="form-field">
          <label>${t().introInputLabel}</label>
          <input type="text" id="pfIntro" maxlength="40" value="${storeData.intro || ''}" placeholder="예: 30년째 같은 자리에서 떡을 빚어요" />
        </div>
        <div class="form-field">
          <label>${t().visibilityLabel}</label>
          <button type="button" class="vis-toggle-btn ${storeData.isVisible ? 'on' : 'off'}" id="pfVisToggleBtn" data-vis="${storeData.isVisible ? '1' : '0'}">
            ${storeData.isVisible ? `🟢 ${t().visibilityOn}` : `⚪ ${t().visibilityOff}`}
          </button>
        </div>
        <button type="button" class="btn-primary" id="saveMerchantProfileBtn">${t().saveProfileBtn}</button>
      </div>
    `);

    modalCard.querySelector('#merchantStoreSelect')?.addEventListener('change', async (e) => {
      authState.storeId = Number(e.target.value);
      await openMerchantResultAndProfileModal(authState.storeId);
      await applyRoleUI();
    });

    modalCard.querySelector('#runMerchantQuizBtn')?.addEventListener('click', () => {
      startUnifiedQuiz('merchant', authState.storeId);
    });

    const visBtn = modalCard.querySelector('#pfVisToggleBtn');
    visBtn?.addEventListener('click', async () => {
      const nextVis = visBtn.dataset.vis !== '1';
      visBtn.dataset.vis = nextVis ? '1' : '0';
      visBtn.className = `vis-toggle-btn ${nextVis ? 'on' : 'off'}`;
      visBtn.textContent = nextVis ? `🟢 ${t().visibilityOn}` : `⚪ ${t().visibilityOff}`;
      try {
        await fetch('/api/merchant/personality/visibility', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ storeId: authState.storeId, authStoreId: authState.storeId, isVisible: nextVis }),
        });
      } catch {}
      const fb = localStoresFallback.find((s) => s.storeId === authState.storeId);
      if (fb) fb.isVisible = nextVis;
      await refreshMerchantDashboardCard();
    });

    modalCard.querySelector('#saveMerchantProfileBtn')?.addEventListener('click', async () => {
      const storeName = modalCard.querySelector('#pfStoreName').value.trim().slice(0, 20);
      const marketSel = modalCard.querySelector('#pfMarketSelect');
      const marketId = marketSel.value;
      const marketName = marketSel.selectedOptions[0]?.dataset.mname || '광장시장';
      const menus = modalCard.querySelector('#pfMenus').value.split(',').map((x) => x.trim()).filter(Boolean).slice(0, 3);
      const intro = modalCard.querySelector('#pfIntro').value.trim().slice(0, 40);
      const isVisible = modalCard.querySelector('#pfVisToggleBtn').dataset.vis === '1';

      if (!storeName || !menus.length) {
        showToast('⚠️ 가게 이름과 대표 메뉴는 필수입니다!');
        return;
      }

      try {
        await fetch('/api/merchant/personality', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            storeId: authState.storeId,
            authStoreId: authState.storeId,
            profile: { storeName, marketId, marketName, menus, intro, isVisible },
          }),
        });
      } catch {}

      const fb = localStoresFallback.find((s) => s.storeId === authState.storeId);
      if (fb) {
        Object.assign(fb, { storeName, marketId, marketName, menus, intro, isVisible });
      }
      authState.storeName = storeName;
      localStorage.setItem(AUTH_KEY, JSON.stringify(authState));
      await fetchAllStores();
      await applyRoleUI();
      document.querySelector('#merchantFilter .chip-btn.active')?.click();
      showToast(`✅ ${t().savedToast}`);
    });
  }

  /* ---------- 14. 이벤트 바인딩 및 초기화 ---------- */
  function initLoginAndBtsSystem() {
    // 1) 로그인 역할 탭 전환 (일반 이용자 vs 전통시장 상인)
    $$('.role-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchLoginRoleTab(btn.dataset.loginRole));
    });

    // 2) 로그인 / 회원가입 모드 탭 전환
    $$('.auth-mode-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchAuthModeTab(btn.dataset.authMode));
    });
    $('#btnGotoSignup')?.addEventListener('click', () => switchAuthModeTab('signup'));
    $('#btnGotoLogin')?.addEventListener('click', () => switchAuthModeTab('login'));

    // 3) 시연용 상인 코드 자동입력 버튼
    $('#btnAutoFillCode')?.addEventListener('click', () => {
      const inp = $('#loginMerchantCodeInput');
      if (inp) inp.value = 'IEUM-2026';
    });

    // 4) 로그인 화면 내 언어 전환 버튼
    $('#loginLangRow')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-login-lang]');
      if (!b) return;
      const code = b.dataset.loginLang;
      const drawerLangBtn = document.querySelector(`#langList button[data-lang="${code}"]`);
      if (drawerLangBtn) drawerLangBtn.click();
      populateLoginSelects();
      updateLoginScreenTexts();
    });

    // 5) 카카오 / 구글 소셜 로그인 버튼 (백엔드 OAuth 연동용 훅 호출)
    $('#btnKakaoLogin')?.addEventListener('click', () => {
      window.IEUM_AUTH_API.onKakaoLogin(selectedLoginRole);
    });
    $('#btnGoogleLogin')?.addEventListener('click', () => {
      window.IEUM_AUTH_API.onGoogleLogin(selectedLoginRole);
    });

    // 6) [로그인] 제출 (서버 DB /api/auth/login 연동 및 기기 간 저장 데이터 복원)
    $('#btnSubmitLogin')?.addEventListener('click', async () => {
      const loginId = ($('#loginIdInput')?.value || '').trim();
      const loginPw = ($('#loginPwInput')?.value || '').trim();

      if (!loginId || !loginPw) {
        showToast('⚠️ 아이디와 비밀번호를 입력해 주세요.');
        return;
      }

      const storeSel = $('#loginMerchantStoreSelect');
      const selectedStoreId = selectedLoginRole === 'merchant' ? (Number(storeSel?.value) || 1) : null;

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            loginId,
            password: loginPw,
            role: selectedLoginRole,
            storeId: selectedStoreId,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          showToast(`⚠️ ${data.error || '로그인에 실패했습니다.'}`);
          return;
        }

        // 서버 DB에 저장된 회원 활동 데이터(도장깨기, 가계부, 일기장, 기록장, 찜, BTS 결과)를 현재 기기에 복원
        const hadRemoteData = applyRemoteUserDataToLocal(data.userData);

        authState = {
          loggedIn: true,
          role: data.role || selectedLoginRole,
          userId: data.loginId,
          userName: data.nickname || data.loginId,
          storeId: data.storeId || selectedStoreId || 1,
          storeName: data.storeName || '내 가게',
        };
        origSetItem(AUTH_KEY, JSON.stringify(authState));
        hideLoginOverlay();
        await fetchAllStores();
        await applyRoleUI();
        showToast(
          authState.role === 'merchant'
            ? `🏪 ${authState.storeName} 사장님(${authState.userId})으로 로그인되었습니다!`
            : `🛍️ ${authState.userName}(${authState.userId})님, 환영합니다!`
        );
        // 다른 기종에서 저장했던 데이터가 복원된 경우 메모리 상태 동기화를 위해 화면 즉시 갱신
        if (hadRemoteData) {
          setTimeout(() => location.reload(), 350);
        } else if (authState.role === 'merchant') {
          document.querySelector('.tabbar .tab[data-tab="merchant"]')?.click();
        }
        return;
      } catch {}

      // 오프라인(file://) 폴백
      if (selectedLoginRole === 'merchant') {
        const st = localStoresFallback.find((x) => Number(x.storeId) === selectedStoreId) || localStoresFallback[0];
        authState = {
          loggedIn: true,
          role: 'merchant',
          userId: loginId,
          userName: `${st.storeName} 사장님`,
          storeId: st.storeId,
          storeName: st.storeName,
        };
      } else {
        authState = {
          ...authState,
          loggedIn: true,
          role: 'customer',
          userId: loginId,
          userName: loginId,
        };
      }
      origSetItem(AUTH_KEY, JSON.stringify(authState));
      hideLoginOverlay();
      await applyRoleUI();
    });

    // 7) [회원가입] 제출 (서버 DB /api/auth/signup 영구 저장 + 상인일 경우 가게 DB 등록)
    $('#btnSubmitSignup')?.addEventListener('click', async () => {
      const signupId = ($('#signupIdInput')?.value || '').trim();
      const signupPw = ($('#signupPwInput')?.value || '').trim();
      const signupPwConfirm = ($('#signupPwConfirmInput')?.value || '').trim();
      const signupName = ($('#signupNameInput')?.value || '').trim();

      if (!signupId || !signupPw || !signupName) {
        showToast('⚠️ 아이디, 비밀번호, 닉네임(이름)을 모두 입력해 주세요.');
        return;
      }
      if (signupPw !== signupPwConfirm) {
        showToast('⚠️ 비밀번호와 비밀번호 확인이 일치하지 않습니다.');
        return;
      }

      // 신규 회원가입 시에는 이전 브라우저의 기록을 가져오지 않고 아예 처음(0건)부터 시작하도록 초기화!
      const freshEmptyUserData = {
        'ieum.likes': '[]',
        'ieum.stamps': '[]',
        'ieum.records': '[]',
        'ieum.expenses': '[]',
        'ieum.diaries': '[]',
        'ieum.crew': JSON.stringify({ name: `${signupName}의 시장 기록장`, code: 'IEUM-2026', members: [signupName] }),
      };

      const payload = {
        loginId: signupId,
        password: signupPw,
        nickname: signupName,
        role: selectedLoginRole,
        userData: freshEmptyUserData,
      };

      if (selectedLoginRole === 'merchant') {
        const code = ($('#loginMerchantCodeInput')?.value || '').trim().toUpperCase();
        if (!['IEUM-2026', 'IEUM2026', '1234'].includes(code)) {
          showToast(`⚠️ ${t().invalidCodeToast}`);
          return;
        }
        const storeName = ($('#regStoreNameInput')?.value || '').trim();
        const mSel = $('#regMarketSelect');
        const marketId = mSel?.value || 'gwangjang';
        const marketName = mSel?.selectedOptions[0]?.dataset.mname || '광장시장';
        const menus = ($('#regMenusInput')?.value || '').split(',').map((x) => x.trim()).filter(Boolean).slice(0, 3);
        const intro = ($('#regIntroInput')?.value || '').trim();
        const emoji = $('#regEmojiSelect')?.value || '🏪';

        if (!storeName || !menus.length) {
          showToast('⚠️ 상인 회원가입 시 가게 이름과 대표 메뉴는 필수입니다!');
          return;
        }

        Object.assign(payload, {
          merchantCode: code,
          storeName,
          marketId,
          marketName,
          menus,
          intro,
          emoji,
        });
      }

      try {
        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error('Static host fallback');
        }
        const data = await res.json();
        if (!res.ok) {
          showToast(`⚠️ ${data.error || '회원가입에 실패했습니다.'}`);
          return;
        }

        await fetchAllStores();
        applyRemoteUserDataToLocal(freshEmptyUserData);
        origSetItem('ieum.last_bts', '');
        origSetItem('ieum.last_bts_v2', '');
        authState = {
          loggedIn: true,
          role: data.role,
          userId: data.loginId,
          userName: data.nickname,
          storeId: data.storeId || 1,
          storeName: data.storeName || payload.storeName || '내 가게',
        };
        origSetItem(AUTH_KEY, JSON.stringify(authState));
        hideLoginOverlay();
        await applyRoleUI();

        if (authState.role === 'merchant') {
          document.querySelector('.tabbar .tab[data-tab="merchant"]')?.click();
          showToast(t().registeredToastFmt(authState.storeName));
          setTimeout(() => startUnifiedQuiz('merchant', authState.storeId), 350);
        } else {
          showToast(`🎉 ${authState.userName}(${authState.userId})님 회원가입 완료! 깨끗한 새 기록장으로 시작합니다.`);
          setTimeout(() => location.reload(), 300);
        }
        return;
      } catch (err) {
        // GitHub Pages 등 정적 호스팅 환경 폴백
        applyRemoteUserDataToLocal(freshEmptyUserData);
        origSetItem('ieum.last_bts', '');
        origSetItem('ieum.last_bts_v2', '');
        authState = {
          loggedIn: true,
          role: selectedLoginRole,
          userId: signupId,
          userName: signupName,
          storeId: 1,
          storeName: payload.storeName || '내 가게',
        };
        origSetItem(AUTH_KEY, JSON.stringify(authState));
        hideLoginOverlay();
        await applyRoleUI();
        showToast(`🎉 ${signupName}(${signupId})님 회원가입 완료!`);
        setTimeout(() => location.reload(), 300);
      }
    });

    // 7) 상단 바 역할 뱃지 클릭 -> 로그인/역할 전환 화면 열기
    $('#roleBadgeBtn')?.addEventListener('click', () => {
      showLoginOverlay(authState.role);
    });

    // 8) 손님용 BTS TEST 버튼 연결
    const startBtn = $('#startBtsBtn');
    if (startBtn) {
      const newStart = startBtn.cloneNode(true);
      startBtn.parentNode.replaceChild(newStart, startBtn);
      newStart.addEventListener('click', () => startUnifiedQuiz('customer'));
    }

    const prevBtn = $('#prevBtsBtn');
    if (prevBtn) {
      const newPrev = prevBtn.cloneNode(true);
      prevBtn.parentNode.replaceChild(newPrev, prevBtn);
      const saved = localStorage.getItem('ieum.last_bts_v2');
      newPrev.hidden = !saved;
      newPrev.addEventListener('click', () => {
        try {
          const parsed = JSON.parse(localStorage.getItem('ieum.last_bts_v2'));
          if (parsed && parsed.scores) {
            openCustomerResultModal(parsed.scores);
            return;
          }
        } catch {}
        openCustomerResultModal({ A: 3, B: 1, C: 3 });
      });
    }

    // 9) 상인 전용 대시보드 버튼 3종 연결
    $('#btnMerchantTakeTest')?.addEventListener('click', () => {
      startUnifiedQuiz('merchant', authState.storeId);
    });
    $('#btnMerchantEditProfile')?.addEventListener('click', () => {
      openMerchantResultAndProfileModal(authState.storeId);
    });
    $('#btnMerchantAddNewStore')?.addEventListener('click', () => {
      openNewStoreRegistrationModal();
    });

    // 10) 사이드바 언어 변경 시 로그인/대시보드 문구도 동기화
    $('#langList')?.addEventListener('click', () => {
      setTimeout(() => {
        updateLoginScreenTexts();
        populateLoginSelects();
        applyRoleUI();
      }, 60);
    });

    // URL 해시로 #auth=login 또는 #auth=signup 지정 시 로그인창 오픈,
    // 이미 로그인된 세션이면 서버 DB에서 최신 데이터를 동기화하고 바로 앱 화면 유지!
    const rawHash = decodeURIComponent(location.hash.slice(1));
    if (rawHash.includes('auth=')) {
      const initRole = rawHash.includes('role=merchant') ? 'merchant' : (rawHash.includes('role=customer') ? 'customer' : (authState.role || 'customer'));
      const initMode = rawHash.includes('auth=signup') ? 'signup' : 'login';
      showLoginOverlay(initRole, initMode);
      applyRoleUI();
    } else if (rawHash.includes('role=merchant')) {
      authState.loggedIn = true;
      authState.role = 'merchant';
      hideLoginOverlay();
      applyRoleUI();
    } else if (rawHash.includes('role=customer')) {
      authState.loggedIn = true;
      authState.role = 'customer';
      hideLoginOverlay();
      applyRoleUI();
    } else if (authState.loggedIn && authState.userId) {
      hideLoginOverlay();
      applyRoleUI();
      // 서버 DB에서 이 계정의 최신 활동 데이터 동기화
      fetch(`/api/user/data?loginId=${encodeURIComponent(authState.userId)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && data.userData) {
            applyRemoteUserDataToLocal(data.userData);
          }
        })
        .catch(() => {});
    } else {
      showLoginOverlay(authState.role || 'customer', 'login');
      applyRoleUI();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLoginAndBtsSystem);
  } else {
    initLoginAndBtsSystem();
  }
})();
