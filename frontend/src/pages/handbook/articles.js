import { QUICK_READS } from './quickReads.js';

export const fold = (text) =>
    String(text ?? '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/đ/g, 'd');

export const sectionId = (heading) => `muc-${fold(heading).replace(/[^a-z0-9]+/g, '-')}`;

const TOPIC_OF = {
    'Kiến thức tiếng Mường': 'Tiếng Mường',
    'Nguồn học liệu': 'Tiếng Mường',
    'Học từ nguồn công khai': 'Phương pháp',
    'Câu mẫu': 'Giao tiếp',
    'Văn hoá': 'Văn hóa',
};

export const topicOf = (article) => TOPIC_OF[article.category] ?? article.category;

/** Wide illustration at the top of a culture article. */
const BANNERS = {
    'tieng-muong': { src: '/assets/handbook/cover-tieng-muong.svg' },
    'am-dac-trung': { src: '/assets/handbook/cover-am-dac-trung.svg' },
    'xung-ho': { src: '/assets/handbook/cover-xung-ho.svg' },
    'bo-chu': { src: '/assets/handbook/cover-bo-chu.svg' },
    shadowing: { src: '/assets/handbook/cover-shadowing.svg' },
    'thanh-dieu': { src: '/assets/journey-landscape.webp', at: '100% 60%' },
    'nhieu-cach-ghi': { src: '/assets/handbook/cn-nhieu-cach-ghi.svg' },
    'tho-ngu': { src: '/assets/handbook/cn-tho-ngu.svg' },
    'tu-vung': { src: '/assets/handbook/cn-tu-vung.svg' },
    'khac-nghia': { src: '/assets/handbook/cn-khac-nghia.svg' },
    'tham-nha': { src: '/assets/handbook/cn-tham-nha.svg' },
    'ngat-quang': { src: '/assets/handbook/cn-ngat-quang.svg' },
    'nha-san': { src: '/assets/handbook/cn-nha-san.svg' },
    'cap-vay': { src: '/assets/handbook/cn-cap-vay.svg' },
    'cong-chieng': { src: '/assets/handbook/cn-cong-chieng.svg' },
    'co-la': { src: '/assets/handbook/cn-co-la.svg' },
    'khai-ha': { src: '/assets/handbook/cn-khai-ha.svg' },
    'mo-muong': { src: '/assets/handbook/cn-mo-muong.svg' },
};

const TOPIC_BANNER = {
    'Tiếng Mường': 'tieng-muong',
    'Phương pháp': 'shadowing',
    'Phát âm': 'am-dac-trung',
    'Từ vựng': 'tu-vung',
    'Giao tiếp': 'xung-ho',
    'Văn hóa': 'nha-san',
};

export const bannerOf = (article) => BANNERS[article.cover] ?? BANNERS[TOPIC_BANNER[topicOf(article)] ?? 'tieng-muong'];

const READ_KEY = 'muonglab.read';

export function readingPlaces() {
    try {
        const places = JSON.parse(localStorage.getItem(READ_KEY));
        return places && typeof places === 'object' ? places : {};
    } catch {
        return {};
    }
}

export function savePlace(articleId, place) {
    try {
        localStorage.setItem(READ_KEY, JSON.stringify({ ...readingPlaces(), [articleId]: place }));
    } catch {
        /* reading places are a convenience only */
    }
}

export const searchText = (article) =>
    [
        article.title,
        QUICK_READS[article.id]?.title,
        article.excerpt,
        article.category,
        ...(QUICK_READS[article.id]?.steps.flat() ?? []),
        ...(article.body ?? []).flatMap((item) => [
            item.p,
            item.h,
            item.note,
            ...(item.list ?? []),
            ...(item.table ? [item.table.caption, ...item.table.rows.flat()] : []),
        ]),
    ]
        .filter(Boolean)
        .join(' ');

export const TOPICS = ['Tiếng Mường', 'Phương pháp', 'Phát âm', 'Từ vựng', 'Giao tiếp', 'Văn hóa'];

export const FEATURED_ID = 'vi-sao-nhieu-cach-ghi';

const FEATURED = [
    'tieng-muong-la-gi',
    'am-dac-trung-tieng-muong',
    'xung-ho-gia-dinh-muong',
    'bo-chu-muong',
    'shadowing-la-gi',
    'tu-giong-tieng-viet-khac-nghia',
    'nha-san-nguoi-muong',
    'hoa-van-cap-vay-muong',
    'cong-chieng-muong',
];

export const featuredRank = (article) => (FEATURED.includes(article.id) ? FEATURED.indexOf(article.id) : FEATURED.length);

/** Thumbnail for articles without their own artwork. */
const THUMBS = {
    'tieng-muong': { src: '/assets/hero-scene.webp', at: '50% 62%' },
    'am-dac-trung': { src: '/assets/mascot-cheer.webp', figure: 'sun' },
    'xung-ho': { src: '/assets/lesson-greeting.webp', at: '50% 45%' },
    'bo-chu': { src: '/assets/mascot-book.webp', figure: 'leaf' },
    shadowing: { src: '/assets/mascot-point.webp', figure: 'sky' },
    'thanh-dieu': { src: '/assets/journey-landscape.webp', at: '100% 60%' },
    'nhieu-cach-ghi': { src: '/assets/handbook/cn-nhieu-cach-ghi.svg' },
    'tho-ngu': { src: '/assets/handbook/cn-tho-ngu.svg' },
    'tu-vung': { src: '/assets/handbook/cn-tu-vung.svg', at: '6% 50%' },
    'khac-nghia': { src: '/assets/handbook/cn-khac-nghia.svg' },
    'tham-nha': { src: '/assets/handbook/cn-tham-nha.svg' },
    'ngat-quang': { src: '/assets/handbook/cn-ngat-quang.svg' },
    'nha-san': { src: '/assets/handbook/cn-nha-san.svg' },
    'cap-vay': { src: '/assets/handbook/cn-cap-vay.svg' },
    'cong-chieng': { src: '/assets/handbook/cn-cong-chieng.svg' },
    'co-la': { src: '/assets/handbook/cn-co-la.svg' },
    'khai-ha': { src: '/assets/handbook/cn-khai-ha.svg' },
    'mo-muong': { src: '/assets/handbook/cn-mo-muong.svg' },
};

const TOPIC_THUMB = {
    'Tiếng Mường': 'bo-chu',
    'Phương pháp': 'shadowing',
    'Phát âm': 'am-dac-trung',
    'Từ vựng': 'tu-vung',
    'Giao tiếp': 'xung-ho',
    'Văn hóa': 'nha-san',
};

export const topicCover = (topic) => THUMBS[TOPIC_THUMB[topic] ?? 'tieng-muong'];

export const coverOf = (article) => THUMBS[article.cover] ?? topicCover(topicOf(article));

export const displayTitle = (article) => QUICK_READS[article.id]?.title ?? article.title;

export const readingMinutes = (article) => (QUICK_READS[article.id] ? 1 : article.minutes);

export const ARTWORK = {
    'Tiếng Mường là gì?': '/assets/handbook/tieng-muong-la-gi.webp',
    'Những âm đặc trưng': '/assets/handbook/am-dac-trung.webp',
    'Xưng hô trong gia đình': '/assets/handbook/xung-ho.webp',
    'Bộ chữ Mường': '/assets/handbook/bo-chu.webp',
    'Luyện nói với shadowing': '/assets/handbook/shadowing.webp',
    'Chữ giống nhau, nghĩa khác nhau': '/assets/handbook/khac-nghia.webp',
    'Nhà sàn người Mường': '/assets/handbook/nha-san.webp',
    'Hoa văn trên cạp váy Mường': '/assets/handbook/cap-vay.webp',
    'Cồng chiêng trong đời sống Mường': '/assets/handbook/cong-chieng.webp',
    'Một từ, nhiều cách ghi': '/assets/handbook/nhieu-cach-ghi.webp',
    'Giọng Mường giữa các vùng': '/assets/handbook/tho-ngu.webp',
    'Thanh điệu tiếng Mường': '/assets/handbook/thanh-dieu.webp',
    'Từ vựng quanh ta': '/assets/handbook/tu-vung.webp',
    'Đến thăm nhà sàn': '/assets/handbook/tham-nha.webp',
    'Ôn từ để nhớ lâu': '/assets/handbook/ngat-quang.webp',
    'Khám phá bếp Mường': '/assets/handbook/co-la.webp',
    'Lễ hội đầu xuân của người Mường': '/assets/handbook/khai-ha.webp',
    'Mo Mường là gì?': '/assets/handbook/mo-muong.webp',
};

/** Pictures on the topic buttons. */
export const TOPIC_ART = {
    'Tiếng Mường': ARTWORK['Tiếng Mường là gì?'],
    'Phương pháp': ARTWORK['Ôn từ để nhớ lâu'],
    'Phát âm': ARTWORK['Những âm đặc trưng'],
    'Từ vựng': ARTWORK['Chữ giống nhau, nghĩa khác nhau'],
    'Giao tiếp': ARTWORK['Xưng hô trong gia đình'],
    'Văn hóa': ARTWORK['Nhà sàn người Mường'],
};

/** Three articles to read next: the same topic first, then the ones that follow in the list. */
export function relatedArticles(article, articles) {
    const at = articles.indexOf(article);
    const others = [...articles.slice(at + 1), ...articles.slice(0, at)];
    const sameTopic = others.filter((item) => topicOf(item) === topicOf(article));
    return [...sameTopic, ...others.filter((item) => !sameTopic.includes(item))].slice(0, 3);
}

/** Only https links are ever rendered. */
export const safeUrl = (value) => {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' ? url.href : null;
    } catch {
        return null;
    }
};

export const SOURCES_LABEL = 'Nguồn tham khảo';
