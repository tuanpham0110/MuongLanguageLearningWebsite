/**
 * Words and sentences read from the public preview of a scanned textbook. The scan has errors and
 * names no author, so everything here is stored as `pending`: shown in the dictionary with a
 * warning, never used in lessons, practice, papers or AI answers until an admin confirms it.
 */
export const TEXTBOOK_PACK_ID = 'sources-gt-phu-tho-v1';
export const TEXTBOOK_SOURCE = {
    dialect: 'Phú Thọ, có đối chiếu Mường Bi (Hoà Bình)',
    source: 'Giáo trình tiếng Mường (Ban biên soạn), bản xem trước trên Studocu. Liên kết có trong Cẩm nang.',
};

export const TEXTBOOK_WORDS = [
    {
        id: 'gtpt-ho2',
        word: 'hò',
        meaning: 'tôi',
        topic: 'Đại từ',
    },
    {
        id: 'gtpt-na',
        word: 'nạ',
        meaning: 'nó',
        topic: 'Đại từ',
    },
    {
        id: 'gtpt-da-may',
        word: 'da',
        meaning: 'mày',
        topic: 'Đại từ',
        note: 'Nguồn còn ghi là “dà”.',
    },
    {
        id: 'gtpt-qua',
        word: 'qua',
        meaning: 'chúng tôi',
        topic: 'Đại từ',
        note: 'Nguồn còn ghi là “quà”.',
    },
    {
        id: 'gtpt-eng',
        word: 'èng',
        meaning: 'anh',
        topic: 'Gia đình',
    },
    {
        id: 'gtpt-un2',
        word: 'ụn',
        meaning: 'em',
        topic: 'Gia đình',
    },
    {
        id: 'gtpt-me2',
        word: 'mế',
        meaning: 'bà',
        topic: 'Gia đình',
    },
    {
        id: 'gtpt-thon2',
        word: 'thồn',
        meaning: 'cháu',
        topic: 'Gia đình',
    },
    {
        id: 'gtpt-vo',
        word: 'vớ',
        meaning: 'vợ',
        topic: 'Gia đình',
    },
    {
        id: 'gtpt-woa2',
        word: 'wóa',
        meaning: 'cô',
        topic: 'Gia đình',
    },
    {
        id: 'gtpt-i',
        word: 'ỷ',
        meaning: 'dì',
        topic: 'Gia đình',
    },
    {
        id: 'gtpt-ti',
        word: 'tì',
        meaning: 'đi',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-wue',
        word: 'wuê',
        meaning: 'về',
        topic: 'Hoạt động',
        note: 'Nguồn còn ghi là “wuêl”.',
    },
    {
        id: 'gtpt-chal',
        word: 'chắl',
        meaning: 'chạy',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-dech',
        word: 'déch',
        meaning: 'nhảy',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-diong',
        word: 'diống',
        meaning: 'chơi',
        topic: 'Hoạt động',
        note: 'Nguồn còn ghi là “diỗng”.',
    },
    {
        id: 'gtpt-cuoi',
        word: 'cươi',
        meaning: 'cười',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-nham',
        word: 'nhám',
        meaning: 'khóc',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-chat',
        word: 'chắt',
        meaning: 'giặt',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-mem',
        word: 'mẻm',
        meaning: 'bú',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-tliong',
        word: 'tlióng',
        meaning: 'buộc',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-slong-song',
        word: 'slổng',
        meaning: 'sống',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-an',
        word: 'ản',
        meaning: 'được',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-hao',
        word: 'hảo',
        meaning: 'thích, muốn',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-quen',
        word: 'quèn',
        meaning: 'quen',
        topic: 'Hoạt động',
    },
    {
        id: 'gtpt-to',
        word: 'tò',
        meaning: 'to',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-nho',
        word: 'nhó',
        meaning: 'nhỏ',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-dai',
        word: 'dai',
        meaning: 'dài',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-pan',
        word: 'pặn',
        meaning: 'ngắn',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-niong',
        word: 'niọng',
        meaning: 'nóng',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-leng',
        word: 'léng',
        meaning: 'lạnh',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-cha-ret',
        word: 'chả',
        meaning: 'rét',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-nhenh',
        word: 'nhènh',
        meaning: 'nhanh',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-cham',
        word: 'chấm',
        meaning: 'chậm',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-do',
        word: 'tó',
        meaning: 'đỏ',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-wang',
        word: 'wang',
        meaning: 'vàng',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-xa-xoi',
        word: 'xà xồi',
        meaning: 'xa xôi',
        topic: 'Tính chất',
    },
    {
        id: 'gtpt-tu-nhieu',
        word: 'tư',
        meaning: 'nhiều',
        topic: 'Tính chất',
        note: 'Nguồn còn ghi là “từ”.',
    },
    {
        id: 'gtpt-slong',
        word: 'slồng',
        meaning: 'sông',
        topic: 'Thiên nhiên',
    },
    {
        id: 'gtpt-hol',
        word: 'hỏl',
        meaning: 'suối',
        topic: 'Thiên nhiên',
        note: 'Nguồn còn ghi là “họl”.',
    },
    {
        id: 'gtpt-rac',
        word: 'rác',
        meaning: 'nước',
        topic: 'Thiên nhiên',
        note: 'Nguồn còn ghi là “đác”.',
    },
    {
        id: 'gtpt-cal',
        word: 'cầl',
        meaning: 'cây',
        topic: 'Thiên nhiên',
    },
    {
        id: 'gtpt-woa-hoa',
        word: 'wòa',
        meaning: 'hoa',
        topic: 'Thiên nhiên',
    },
    {
        id: 'gtpt-thol',
        word: 'thổl',
        meaning: 'tối',
        topic: 'Thiên nhiên',
        note: 'Nguồn còn ghi là “thộl”.',
    },
    {
        id: 'gtpt-cho',
        word: 'chỏ',
        meaning: 'chó',
        topic: 'Con vật',
    },
    {
        id: 'gtpt-ro',
        word: 'ro',
        meaning: 'rùa',
        topic: 'Con vật',
        note: 'Nguồn còn ghi là “rò”.',
    },
    {
        id: 'gtpt-ca-ga',
        word: 'ca',
        meaning: 'gà',
        topic: 'Con vật',
        note: 'Nguồn còn ghi là “cà”.',
    },
    {
        id: 'gtpt-tlong',
        word: 'tlợng',
        meaning: 'trứng',
        topic: 'Con vật',
    },
    {
        id: 'gtpt-com',
        word: 'cờm',
        meaning: 'cơm',
        topic: 'Ăn uống',
    },
    {
        id: 'gtpt-cao',
        word: 'cảo',
        meaning: 'gạo',
        topic: 'Ăn uống',
        note: 'Nguồn còn ghi là “cạo”.',
    },
    {
        id: 'gtpt-nhuc',
        word: 'nhúc',
        meaning: 'thịt',
        topic: 'Ăn uống',
    },
    {
        id: 'gtpt-tlok',
        word: 'tlốk',
        meaning: 'đầu',
        topic: 'Cơ thể',
        note: 'Nguồn còn ghi là “tliốc”.',
    },
    {
        id: 'gtpt-kel',
        word: 'kel',
        meaning: 'cổ',
        topic: 'Cơ thể',
        note: 'Nguồn còn ghi là “kèl”.',
    },
    {
        id: 'gtpt-lom',
        word: 'lom',
        meaning: 'gan',
        topic: 'Cơ thể',
        note: 'Nguồn còn ghi là “lòm”.',
    },
    {
        id: 'gtpt-ta',
        word: 'ta',
        meaning: 'da',
        topic: 'Cơ thể',
        note: 'Nguồn còn ghi là “tà”.',
    },
    {
        id: 'gtpt-nha',
        word: 'nha',
        meaning: 'nhà',
        topic: 'Đời sống',
    },
    {
        id: 'gtpt-sec',
        word: 'séc',
        meaning: 'sách',
        topic: 'Đời sống',
    },
    {
        id: 'gtpt-pac',
        word: 'pạc',
        meaning: 'bạc',
        topic: 'Đời sống',
    },
    {
        id: 'gtpt-tleng',
        word: 'tlêng',
        meaning: 'trên',
        topic: 'Đời sống',
    },
    {
        id: 'gtpt-slom-nay',
        word: 'slợm này',
        meaning: 'sáng nay',
        topic: 'Đời sống',
    },
    {
        id: 'gtpt-sluong-dao',
        word: 'sluống dào',
        meaning: 'chiều mai',
        topic: 'Đời sống',
    },
];

export const TEXTBOOK_SENTENCES = [
    {
        id: 'gtpt-di-choi',
        text: 'Hò tì diống.',
        meaning: 'Tôi đi chơi.',
        topic: 'Câu trong giáo trình',
    },
    {
        id: 'gtpt-di-lam',
        text: 'Nạ tì la wiếc.',
        meaning: 'Nó đi làm việc.',
        topic: 'Câu trong giáo trình',
        note: 'Vế đầu của một câu ghép trong nguồn.',
    },
];

/** Draft article: also the receipt that this pack was imported. */
export const TEXTBOOK_ARTICLE = {
    id: 'sources-gt-phu-tho-v1',
    category: 'Kiến thức tiếng Mường',
    title: 'Đọc giáo trình tiếng Mường Phú Thọ: vài điều cần biết',
    draft: true,
    minutes: 4,
    excerpt: 'Người Mường, chữ viết và âm đặc trưng, tóm tắt từ phần xem trước của một giáo trình.',
    body: [
        {
            p: 'Giáo trình này dạy tiếng Mường theo tiếng nói ở Phú Thọ và có đối chiếu với Mường Bi, Hoà Bình. Vì vậy cách viết có chỗ khác các bài học trên MUONGLAB, chẳng hạn “tôi” được ghi là “hò” thay vì “ho”. Đó là khác biệt vùng và cách ghi, không phải một bên sai.',
        },
        {
            h: 'Người Mường',
        },
        {
            p: 'Tài liệu giới thiệu người Mường có hơn một triệu người, sống chủ yếu ở Hoà Bình, Thanh Hoá, Phú Thọ và Ninh Bình, hay chọn thung lũng dưới chân núi đá vôi để ở. Tên tự gọi khác nhau theo vùng, như “mol” hay “món”. Tiếng Mường thuộc nhóm Việt - Mường, nên người nói tiếng Việt nhận ra khá nhiều từ gần giống.',
        },
        {
            h: 'Âm dễ nhận ra',
        },
        {
            list: [
                'Cụm phụ âm đầu tl và sl, trong “tlốk” (đầu) và “slồng” (sông).',
                'Âm cuối l, trong “chắl” (chạy) và “hỏl” (suối).',
                'Âm đầu w, trong “wang” (vàng) và “wòa” (hoa).',
                'Âm p đứng đầu từ, trong “pặn” (ngắn) và “pạc” (bạc).',
            ],
        },
        {
            h: 'Trật tự từ',
        },
        {
            p: 'Câu đơn thường đi theo thứ tự người làm, hành động, đối tượng, gần với tiếng Việt: “Hò tì diống” là “Tôi đi chơi”. Khi muốn nhấn mạnh, phần nêu hành động hoặc tính chất có thể đưa lên trước. Từ chỉ tính chất đứng sau danh từ, như “nha dắl” (nhà cao).',
        },
        {
            h: 'Dùng tài liệu này thế nào',
        },
        {
            p: 'MUONGLAB chỉ đọc được phần xem trước, và bản quét có lỗi chữ. Các từ lấy từ đây có trong Sổ tay với nhãn “Cần đối chiếu”, chưa đưa vào bài học hay đề thi. Nếu bạn là người Mường hoặc biết chắc cách nói ở vùng mình, hãy nhắn qua mục Hỗ trợ để đội ngũ xác nhận.',
        },
        {
            references: [
                {
                    title: 'Giáo trình tiếng Mường - Tài liệu học tập và nghiên cứu (Ban biên soạn)',
                    url: 'https://www.studocu.vn/vn/document/truong-trung-hoc-pho-thong-chuyen-le-hong-phong/hoa-hoc-12/giao-trinh-tieng-muong-tai-lieu-hoc-tap-va-nghien-cuu/148449029',
                    locator: 'Bản xem trước trên Studocu: Lời mở đầu, Phần I, Phần II và phần từ vựng - ngữ pháp',
                    dialect: 'Phú Thọ, có đối chiếu Mường Bi (Hoà Bình)',
                    note: 'Bản do người dùng tải lên, chữ quét có lỗi, không ghi tên tác giả và năm xuất bản. Đọc ngày 25/12/2026. Cần người bản ngữ đối chiếu trước khi dùng để dạy.',
                },
            ],
        },
    ],
};
