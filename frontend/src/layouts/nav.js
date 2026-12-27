export const NAV_ITEMS = [
    { to: '/tong-quan', publicTo: '/', label: 'Trang chủ', icon: 'home', group: 'learn', tab: true },
    { to: '/bai-hoc', label: 'Bài học', icon: 'book', group: 'learn', tab: true },
    { to: '/on-tap', label: 'Ôn tập', icon: 'target', group: 'learn', tab: true },
    { to: '/on-luyen', label: 'Luyện đề', icon: 'clipboard', group: 'learn', tab: true },
    { to: '/so-tay', label: 'Sổ tay', icon: 'notebook', group: 'ref', tab: true },
    { to: '/cam-nang', label: 'Cẩm nang', icon: 'guide', group: 'ref', tab: true },
    { to: '/ho-tro', label: 'Hỗ trợ', icon: 'mail', group: 'community', badge: 'support', appOnly: true },
];

export const NAV_GROUPS = [
    { key: 'learn', label: 'Học tập' },
    { key: 'ref', label: 'Tài nguyên' },
    { key: 'community', label: 'Trợ giúp' },
];
