// ─── Navigation ─────────────────────────────────────────────────────────────
export const navLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Technology', path: '/technology' },
    { name: 'Support', path: '/support' },
];

// ─── Home: Benefits ──────────────────────────────────────────────────────────
export const benefitCards = [
    {
        iconName: 'Activity',
        title: '정확하고 신속한 측정',
        desc: '특허 받은 엄지 전극 기술로 상체까지 포함한 정밀한 체성분 분석이 가능합니다.',
    },
    {
        iconName: 'Wind',
        title: '전문가용 알고리즘 그대로',
        desc: '병원·헬스장에서 사용하는 전문가용 인바디 알고리즘을 그대로 적용했습니다.',
    },
    {
        iconName: 'Database',
        title: '한눈에 보는 신체 데이터',
        desc: '근육량, 체지방량, 체지방률, 내장지방레벨까지 쉽게 확인할 수 있습니다.',
    },
];

// ─── Home: App Features ───────────────────────────────────────────────────────
export const appFeatures = [
    { title: 'InBody Report', desc: '결과를 한눈에 보고, 이해하기 쉽게 설명해드립니다.' },
    { title: 'Device Linking', desc: '워치 연동 및 데이터 자동 동기화로 언제든지 쉽게 측정하고 기록하세요.' },
];

// ─── Home: Comparison ────────────────────────────────────────────────────────
export const comparisonBadItems = [
    '운동 성과를 판단할 기준이 없음',
    '체중 중심의 제한된 정보',
    '데이터 해석이 어려움',
    '꾸준히 관리하기 어려운 환경',
];

export const comparisonGoodItems = [
    '전문 데이터로 현재 건강·운동 상태를 정확히 확인',
    '체중뿐 아니라 근육과 체지방 변화까지 확인',
    '복잡한 데이터를 쉽게 풀어낸 결과 제공',
    '가정용 기기 + APP기반 관리로 지속적인 활용 가능',
];

// ─── Home: Guide ─────────────────────────────────────────────────────────────
export const guideItems = [
    { name: '체지방 감량 최적화 루트', role: 'Workout Direction', desc: '근력운동 먼저? 유산소 먼저? 체지방 감량 최적화 루트를 알려드립니다.', img: 'images/guide1.png' },
    { name: '인바디다이얼 측정 방법', role: 'Measurement', desc: '인바디다이얼 측정 중 에러가 발생하는 경우 해결 방법을 알려드립니다.', img: 'images/guide2.png' },
    { name: 'InBody User Story', role: 'User Story', desc: '체중이 아닌 몸의 변화를 확인하는 법을 User Story로 알려드립니다.', img: 'images/guide3.png' },
    { name: '근육경련이 일어나는 이유', role: 'Smart Management', desc: 'InBody를 통해 누적 데이터를 통해 꾸준히 관리하는 방법을 안내합니다.', img: 'images/guide4.png' },
];

// ─── Home: Reviews ───────────────────────────────────────────────────────────
export const reviews = [
    { name: '김지현 님', rating: 5, product: 'InBodyDial', avatar: 'https://picsum.photos/seed/user1/100/100', content: '인바디 다이얼 덕분에 집에서도 체성분 변화를 매일 체크할 수 있어 정말 편리해요. 디자인도 깔끔해서 거실에 두기 딱 좋습니다.' },
    { name: '이민수 님', rating: 5, product: 'InBodyDial', avatar: 'https://picsum.photos/seed/user2/100/100', content: '병원에서만 하던 정밀 측정을 집에서 할 수 있다는 게 놀랍습니다. 데이터가 앱으로 자동 전송되니 관리하기 너무 쉬워요.' },
    { name: '박서진 님', rating: 4, product: 'InBodyFit', avatar: 'https://picsum.photos/seed/user3/100/100', content: '운동 시작하면서 구매했는데, 근육량 늘어나는 게 눈에 보이니 동기부여가 확실히 됩니다. 강력 추천해요!' },
    { name: '최유리 님', rating: 5, product: 'InBodyDial', avatar: 'https://picsum.photos/seed/user4/100/100', content: '아이들 성장기 체크하려고 샀는데 온 가족이 다 같이 쓰기 좋아요. 정확도가 높아서 믿음이 갑니다.' },
    { name: '정재후 님', rating: 5, product: 'InBodyDial', avatar: 'https://picsum.photos/seed/user5/100/100', content: '헬스장 갈 시간이 없어서 샀는데, 인바디 앱이랑 연동해서 식단 조절까지 하니까 효과가 배가 되네요.' },
];

// ─── Products ────────────────────────────────────────────────────────────────
export const productList = [
    { name: 'InBodyDial H40NWi', category: 'Home Use', price: '₩459,000', img: './images/pro05.png' },
    { name: 'InBodyFit', category: 'Portable', price: '₩195,000', img: './images/pro06.png' },
    { name: 'InBodyDial H40NWi', category: 'Home Use', price: '₩459,000', img: './images/pro07.png' },
    { name: 'InBodyDial Beige', category: 'Limited Edition', price: '₩459,000', img: './images/pro04.png' },
    { name: 'InBodyDial H30NWi', category: 'Medical', price: '₩450,000', img: './images/pro02.png' },
    { name: 'InBodyDial White', category: 'Wearable', price: '₩239,000', img: './images/pro08.png' },
    { name: 'InBodyDial H20N', category: 'Home Use', price: '₩239,000', img: './images/pro09.png' },
];

// ─── Technology ──────────────────────────────────────────────────────────────
export const techCards = [
    { iconName: 'Cpu', title: 'DSM-BIA', desc: 'Direct Segmental Multi-frequency Bioelectrical Impedance Analysis. 인바디만의 특허 기술로 몸을 5개의 원통형(오른팔, 왼팔, 몸통, 오른다리, 왼다리)으로 구분하여 각각의 임피던스를 독립적으로 측정합니다.' },
    { iconName: 'Zap', title: 'Multi-Frequency', desc: '1kHz부터 3MHz까지의 광범위한 다주파수를 사용하여 세포막을 투과합니다. 세포내수분(ICW)과 세포외수분(ECW)을 정확히 구분하여 부종 지수 및 정밀한 체수분 균형 상태를 파악할 수 있습니다.' },
    { iconName: 'Shield', title: '8-Point Tactile', desc: '세계 최초로 개발된 8점 터치식 전극법은 양 손바닥과 엄지, 양 발뒤꿈치와 발바닥을 통해 전류를 보냅니다. 측정 시마다 항상 동일한 지점에서 측정이 시작되도록 설계되어 재현성과 정확도를 극대화합니다.' },
    { iconName: 'BarChart3', title: 'No Empirical Estimations', desc: '인바디는 연령이나 성별과 같은 경험적 변수를 결과 산출에 사용하지 않습니다. 오직 측정된 임피던스 값만을 기반으로 체성분을 분석하므로, 모든 사용자에게 객관적인 데이터를 제공합니다.' },
    { iconName: 'Microscope', title: 'Phase Angle', desc: '세포막의 건강 상태와 영양 상태를 나타내는 위상각(Phase Angle) 지표를 제공합니다. 재활, 노화 방지, 만성 질환 관리의 핵심 지표로 활용됩니다.' },
    { iconName: 'Globe2', title: 'Global Validation', desc: '전 세계 3,000편 이상의 SCI급 논문을 통해 그 정확성과 유효성이 입증되었습니다. DEXA, MRI 등 골드 스탠다드 장비와의 높은 상관관계를 유지하며 전 세계 의료 및 연구 현장에서 표준 장비로 사용됩니다.' },
];

// ─── Support ─────────────────────────────────────────────────────────────────
export const supportChannels = [
    { iconName: 'MessageSquare', title: 'Live Chat', desc: '전문 상담원과 실시간으로 대화하여 즉각적인 도움을 받아보세요', action: 'Start Chat' },
    { iconName: 'Phone', title: 'Call Center', desc: '상담원과 직접 전화하여 상세한 안내를 받으실 수 있습니다.', action: '02-501-3939' },
    { iconName: 'Mail', title: 'Email Support', desc: "상세한 문의 내용을 남겨주시면 24시간 이내에 답변해 드립니다.", action: 'Send Email' },
    { iconName: 'FileText', title: 'User Manuals', desc: '디지털 가이드와 매뉴얼을 다운로드하실 수 있습니다.', action: 'Download' },
];

export const faqItems = [
    { q: '인바디 측정 시 주의사항은 무엇인가요?', a: '정확한 측정을 위해 공복 상태에서 측정하는 것이 좋으며, 측정 전 과도한 운동이나 사우나는 피해주시기 바랍니다.' },
    { q: '앱 연동이 되지 않을 때는 어떻게 하나요?', a: '블루투스 설정이 켜져 있는지 확인하고, 인바디 앱의 최신 버전 업데이트 여부를 체크해 주세요.' },
    { q: 'A/S 접수 방법이 궁금합니다.', a: '홈페이지의 A/S 접수 메뉴를 이용하시거나 고객센터(02-501-3939)로 전화 주시면 친절히 안내해 드립니다.' },
    { q: '해외에서도 사용이 가능한가요?', a: '인바디 제품은 전 세계 어디서나 사용 가능하며, 앱을 통해 다국어 지원을 제공하고 있습니다.' },
];

// ─── About: Stats ────────────────────────────────────────────────────────────
export const aboutStats = [
    { label: 'Global Offices', value: '12+', iconName: 'Globe' },
    { label: 'Countries', value: '110+', iconName: 'Users' },
    { label: 'Patents', value: '150+', iconName: 'ShieldCheck' },
    { label: 'Years of Innovation', value: '28+', iconName: 'TrendingUp' },
];

export const aboutTimeline = [
    { year: '1996', title: 'InBody Co., Ltd. 설립', desc: '세계 최초의 상용 체성분 분석기 개발 시작' },
    { year: '2000', title: 'Global Expansion', desc: '미국, 일본 현지 법인 설립 및 글로벌 시장 진출' },
    { year: '2015', title: 'InBody Watch 출시', desc: '웨어러블 시장 진출 및 모바일 헬스케어 생태계 확장' },
    { year: '2024', title: 'Next Generation AI', desc: '빅데이터와 AI를 결합한 개인 맞춤형 웰니스 솔루션 도입' },
];
