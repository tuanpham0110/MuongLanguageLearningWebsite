/** Handbook articles and reading list maintained with the code. Each article names its sources in `references`. */
export const PUBLIC_RESOURCES = [
    {
        id: 'tu-dien-muong-viet-2002',
        type: 'Sách',
        title: 'Từ điển Mường - Việt',
        provider: 'Nguyễn Văn Khang (chủ biên), Bùi Chỉ, Hoàng Văn Hành · NXB Văn hóa Dân tộc, 2002',
        url: 'https://catalog.hathitrust.org/Record/003819665',
        description: 'Cuốn từ điển tiếng Mường in thành sách được nhắc đến nhiều nhất, do Viện Ngôn ngữ học thực hiện, kèm dự thảo phương án chữ Mường.',
        dialect: 'Chủ yếu Mường Bi, Hòa Bình',
        access: 'Trang thư mục của thư viện, không phải toàn văn.',
    },
    {
        id: 'ngu-am-phuong-ngon',
        type: 'Sách',
        title: 'Ngữ âm tiếng Mường qua các phương ngôn',
        provider: 'Nguyễn Văn Tài · NXB Từ điển Bách khoa, 2005',
        url: 'https://vjol.info.vn/tapchiviendantochoc/article/download/128757/105619/',
        description: 'Khảo sát ngữ âm tiếng Mường ở nhiều địa phương và chia thành ba vùng phương ngôn Bắc, Trung, Nam.',
        dialect: 'Nhiều thổ ngữ, từ Tây Bắc đến Quảng Bình',
        access: 'Liên kết mở bài điểm sách của Tạ Thu An, không phải toàn văn cuốn sách.',
    },
    {
        id: 'giao-trinh-phu-tho',
        type: 'Giáo trình',
        title: 'Giáo trình tiếng Mường - Tài liệu học tập và nghiên cứu (Ban biên soạn)',
        provider: 'Ban biên soạn · Studocu',
        url: 'https://www.studocu.vn/vn/document/truong-trung-hoc-pho-thong-chuyen-le-hong-phong/hoa-hoc-12/giao-trinh-tieng-muong-tai-lieu-hoc-tap-va-nghien-cuu/148449029',
        description: 'Tài liệu về ngữ âm, học vần, từ vựng và ngữ pháp, soạn theo tiếng Mường Phú Thọ.',
        dialect: 'Phú Thọ, có đối chiếu Mường Bi (Hoà Bình)',
        access: 'Xem trước một phần, bản đầy đủ cần tài khoản Studocu.',
        note: 'Bản do người dùng tải lên, chữ quét có lỗi, không ghi tên tác giả và năm xuất bản. Đọc ngày 25/12/2026. Cần người bản ngữ đối chiếu trước khi dùng để dạy.',
    },
    {
        id: 'xung-ho-2014',
        type: 'Bài nghiên cứu',
        title: 'Tìm hiểu một số cách thức xưng hô trong giao tiếp tiếng Mường',
        provider: 'Vũ Tiến Dũng · Tạp chí Khoa học ĐHSP Hà Nội, 2014',
        url: 'https://timtailieu.vn/tai-lieu/tim-hieu-mot-so-cach-thuc-xung-ho-trong-giao-tiep-tieng-muong-70301/',
        description: 'Đại từ, cách gọi người trong họ và phạm vi dùng của từng cách gọi.',
        dialect: 'Tác giả không ghi riêng vùng cho từng ví dụ',
        access: 'Đọc trên trang lưu trữ tài liệu.',
    },
    {
        id: 'nghien-cuu-thanh-dieu',
        type: 'Bài nghiên cứu',
        title: 'Thanh điệu và ngữ điệu: nghiên cứu ở Kim Thượng',
        provider: 'Minh-Châu Nguyên · LACITO-CNRS, 2021',
        url: 'https://lacito.cnrs.fr/enseignement/theses-soutenues/',
        description: 'Tóm tắt luận án về thanh điệu, ngữ điệu và hiện tượng thanh hầu hóa trong tiếng Mường Kim Thượng.',
        dialect: 'Mường Kim Thượng, Phú Thọ',
        access: 'Tóm tắt bằng tiếng Pháp.',
        note: 'Tìm “Kim Thuong” hoặc ngày 14/12/2021 trên trang danh sách luận án.',
    },
    {
        id: 'nha-o-muong-2022',
        type: 'Bài nghiên cứu',
        title: 'Đặc điểm tổ chức không gian kiến trúc nhà ở truyền thống dân tộc Mường vùng Tây Bắc',
        provider: 'Nguyễn Ngọc Hương · Kiến trúc Việt Nam, số 241, 2022',
        url: 'https://vjol.info.vn/VIENKIENTRUCVN/en/article/download/73592/62462/179217',
        description: 'Bản, khuôn viên và bố cục nhà sàn, kèm nhận xét về những thay đổi trong nhà ở ngày nay.',
        dialect: 'Vùng Mường Tây Bắc',
        access: 'Đọc toàn văn trên Tạp chí Khoa học Việt Nam Trực tuyến.',
    },
    {
        id: 'lich-su-viet-muong',
        type: 'Bài nghiên cứu',
        title: 'Giai đoạn Việt - Mường chung',
        provider: 'ngonngu.net',
        url: 'https://ngonngu.net/lstv_vm_chung/301',
        description: 'Thời kỳ tiếng Việt và tiếng Mường còn là một ngôn ngữ, cùng những thay đổi về âm và từ dẫn tới sự tách ra.',
        dialect: 'Lịch sử chung của nhóm Việt - Mường',
        access: 'Đọc toàn văn trên trang. Trang không ghi tên tác giả.',
    },
    {
        id: 'video-giao-tiep',
        type: 'Video',
        title: 'Giới thiệu bản thân và giao tiếp cơ bản',
        provider: 'Hội người Mường · Trai Xứ Mường',
        url: 'https://www.youtube.com/watch?v=n3YKEsajKSU',
        description: 'Video về những câu giới thiệu và chào hỏi trong giao tiếp hằng ngày.',
        dialect: 'Kênh chưa nêu rõ thổ ngữ trong mô tả',
        access: 'Xem trên YouTube.',
    },
    {
        id: 'video-gia-dinh',
        type: 'Video',
        title: 'Xưng hô trong gia đình: nhân xưng Ho - Da',
        provider: 'Hội người Mường · Trai Xứ Mường',
        url: 'https://www.youtube.com/watch?v=Fbxdv2okdFo',
        description: 'Video giải thích cách xưng hô trong gia đình. Tên bài giữ cách viết của tác giả.',
        dialect: 'Kênh chưa nêu rõ thổ ngữ trong mô tả',
        access: 'Xem trên YouTube.',
    },
    {
        id: 'video-phuong-huong',
        type: 'Video',
        title: 'Phương hướng và vị trí',
        provider: 'Hội người Mường · Trai Xứ Mường',
        url: 'https://www.youtube.com/watch?v=bFTI42HhVUo',
        description: 'Video về các từ chỉ phương hướng và vị trí.',
        dialect: 'Kênh chưa nêu rõ thổ ngữ trong mô tả',
        access: 'Xem trên YouTube.',
    },
    {
        id: 'ghi-am-kim-thuong',
        type: 'Bản ghi âm',
        title: 'Tư liệu ngữ âm Mường Kim Thượng',
        provider: 'Minh-Châu Nguyễn · ICPhS 2019',
        url: 'https://github.com/MinhChauNGUYEN/ICPhS-2019',
        description: 'Bản ghi giọng người Mường kèm một bài nghiên cứu, có những bộ từ chỉ khác nhau ở thanh điệu.',
        dialect: 'Mường Kim Thượng, Phú Thọ',
        access: 'Kho công khai trên GitHub, giấy phép MIT.',
        note: 'Tệp _AUD.wav là tiếng nói. Tệp _EGG.wav là tín hiệu đo hoạt động dây thanh.',
    },
    {
        id: 'bo-chu-hoa-binh-2016',
        type: 'Tài liệu tra cứu',
        title: 'Bộ chữ dân tộc Mường tỉnh Hòa Bình',
        provider: 'Ủy ban nhân dân tỉnh Hòa Bình · Quyết định 2295/QĐ-UBND, 2016',
        url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2295-QD-UBND-phe-chuan-Bo-chu-dan-toc-Muong-Hoa-Binh-2016-345030.aspx',
        description: 'Bảng chữ cái, phụ âm, nguyên âm, thanh điệu và vần, kèm ví dụ cho từng âm.',
        dialect: 'Phương ngữ Hòa Bình, có ghi biến thể theo vùng',
        access: 'Đọc trên trang văn bản pháp luật.',
        note: 'Bản trên web ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường.',
    },
    {
        id: 'tu-vung-30-tho-ngu',
        type: 'Tài liệu tra cứu',
        title: 'Từ vựng tiếng Mường: đối chiếu theo thổ ngữ',
        provider: 'Nguyễn Văn Tài · Digitizing Việt Nam',
        url: 'https://www.digitizingvietnam.com/vi/our-collections/du-lieu-ngu-am-tieng-muong/tu-vung-tieng-muong',
        description: 'Bảng đối chiếu gần 1.000 mục từ ở 30 thổ ngữ, tìm được theo từ tiếng Việt.',
        dialect: 'Nhiều thổ ngữ',
        access: 'Dành cho giáo dục và nghiên cứu, cấm sử dụng thương mại.',
        note: 'Bảng dùng ký hiệu phiên âm nghiên cứu, không phải chữ viết thông thường.',
    },
    {
        id: 'muong-wiki',
        type: 'Tài liệu tra cứu',
        title: 'Từ điển Việt - Mường cộng đồng',
        provider: 'muong.wiki',
        url: 'https://muong.wiki/tu-dien.html',
        description: 'Trang tra từ do cộng đồng đóng góp, ghi cách nói theo từng vùng.',
        dialect: 'Hòa Bình, Thanh Hóa, Phú Thọ, Ninh Bình',
        access: 'Tra miễn phí. Nội dung do người dùng gửi và được duyệt trước khi hiển thị.',
    },
];

export const PUBLIC_KNOWLEDGE_ARTICLES = [
    {
        id: 'vi-sao-nhieu-cach-ghi',
        category: 'Tiếng Mường',
        cover: 'nhieu-cach-ghi',
        title: 'Vì sao có nhiều cách ghi cùng một từ tiếng Mường?',
        excerpt: 'Từ “đầu” có nơi ghi tlôốc, nơi ghi klôốc, nơi lại ghi tlốk. Không bên nào sai: mỗi cách ghi kể một câu chuyện về vùng nói và người ghi.',
        body: [
            {
                p: 'Mở hai tài liệu về tiếng Mường, bạn dễ gặp cùng một từ nhưng viết khác nhau. Người mới tìm hiểu thường nghĩ một trong hai tài liệu in sai. Thật ra, phần lớn khác biệt đến từ ba nguyên nhân: mỗi vùng nói một khác, chữ viết thống nhất ra đời rất muộn, và mỗi tác giả ghi âm theo một quy ước riêng.',
            },
            {
                h: 'Cùng một từ, ba cách ghi',
            },
            {
                p: 'Bảng dưới đây đặt cạnh nhau hai nguồn: bộ chữ Mường do tỉnh Hòa Bình phê chuẩn năm 2016 và một giáo trình dạy theo tiếng Mường Phú Thọ. Cách viết được giữ đúng như trong từng nguồn.',
            },
            {
                table: {
                    caption: 'Một số từ được ghi khác nhau',
                    head: ['Nghĩa', 'Bộ chữ Hòa Bình 2016', 'Giáo trình Phú Thọ'],
                    mtq: [1, 2],
                    rows: [
                        ['đầu', 'tlôốc, klôốc', 'tlốk'],
                        ['nước', 'đác', 'rác'],
                        ['gà', 'ka', 'ca'],
                        ['thịt', 'nhuúc', 'nhúc'],
                        ['trứng', 'klớng', 'tlợng'],
                        ['mày', 'za', 'da'],
                    ],
                },
            },
            {
                h: 'Mỗi vùng nói một khác',
            },
            {
                p: 'Tiếng Mường không phải một khối đồng nhất. Ngay trong tỉnh Hòa Bình cũ, vùng Mường Bi dùng âm tl trong khi vùng Mường Khến dùng âm kl. Vì vậy người Mường Bi nói tlôốc (đầu), tlắng (trắng), tlu (trâu), còn người Mường Khến nói klôốc, klắng, klu.',
            },
            {
                p: 'Văn bản phê chuẩn bộ chữ năm 2016 không chọn một bên làm chuẩn rồi loại bên kia. Văn bản chấp nhận các cặp âm biến thể theo vùng, gồm b và p, đ và t, g và k, v và w, kl và tl, hr và r. Nói cách khác, chính văn bản chính thức coi sự khác nhau này là bình thường.',
            },
            {
                h: 'Chữ viết thống nhất còn mới',
            },
            {
                p: 'Bộ chữ Mường của tỉnh Hòa Bình được phê chuẩn ngày 08/09/2016. Trước đó, người ghi chép tiếng Mường thường mượn chữ quốc ngữ và tự quyết định cách ghi những âm mà tiếng Việt không có. Từ điển, bản sưu tầm mo hay giáo trình soạn ở những thời điểm khác nhau vì thế không giống nhau.',
            },
            {
                p: 'Bộ chữ 2016 cũng có quy tắc riêng khiến mặt chữ khác thói quen tiếng Việt. Âm đầu luôn viết bằng k, còn c chỉ đứng cuối âm tiết, nên “gà” được ghi là ka chứ không phải ca. Một số nguyên âm được viết gấp đôi trước âm cuối như c và ng để người đọc không phát âm theo kiểu tiếng Việt, ví dụ nhuúc (thịt).',
            },
            {
                h: 'Mục đích của người ghi',
            },
            {
                p: 'Nhà nghiên cứu ngữ âm cần ghi thật sát âm thanh nên thường dùng ký hiệu phiên âm. Bộ dữ liệu của Nguyễn Văn Tài, chẳng hạn, đối chiếu 30 thổ ngữ bằng phiên âm chứ không bằng chữ thông thường. Người soạn sách học lại ưu tiên mặt chữ dễ đọc với người đã biết chữ quốc ngữ.',
            },
            {
                h: 'Đọc các cách ghi thế nào?',
            },
            {
                list: [
                    'Xem tài liệu ghi tiếng nói của vùng nào. Đây là thông tin quan trọng nhất đi kèm một từ tiếng Mường.',
                    'Xem tài liệu soạn trước hay sau năm 2016, và có theo bộ chữ chính thức không.',
                    'Khi hai cách ghi chỉ khác nhau ở những cặp âm quen thuộc như tl và kl, nhiều khả năng đó là cùng một từ ở hai vùng.',
                    'Khi tài liệu không nêu vùng, nên giữ nguyên cách ghi và coi vùng nói là chưa rõ, thay vì tự sửa cho giống nguồn khác.',
                ],
            },
            {
                p: 'Hiểu được điều này, sự khác nhau giữa các tài liệu không còn là trở ngại. Nó trở thành manh mối cho biết từ ấy được nói ở đâu và được ghi lại bởi ai.',
            },
            {
                references: [
                    {
                        title: 'Quyết định 2295/QĐ-UBND: Bộ chữ dân tộc Mường tỉnh Hòa Bình (2016)',
                        url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2295-QD-UBND-phe-chuan-Bo-chu-dan-toc-Muong-Hoa-Binh-2016-345030.aspx',
                        locator: 'Ủy ban nhân dân tỉnh Hòa Bình, ngày 08/09/2016',
                        note: 'Bản đăng trên web ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường.',
                    },
                    {
                        title: 'Giáo trình tiếng Mường - Tài liệu học tập và nghiên cứu (Ban biên soạn)',
                        url: 'https://www.studocu.vn/vn/document/truong-trung-hoc-pho-thong-chuyen-le-hong-phong/hoa-hoc-12/giao-trinh-tieng-muong-tai-lieu-hoc-tap-va-nghien-cuu/148449029',
                        locator: 'Bản xem trước trên Studocu: Lời mở đầu, Phần I, Phần II và phần từ vựng - ngữ pháp',
                        dialect: 'Phú Thọ, có đối chiếu Mường Bi (Hoà Bình)',
                        note: 'Bản do người dùng tải lên, chữ quét có lỗi, không ghi tên tác giả và năm xuất bản. Đọc ngày 25/12/2026. Cần người bản ngữ đối chiếu trước khi dùng để dạy.',
                    },
                    {
                        title: 'Nguyễn Văn Tài: Từ vựng tiếng Mường, bảng đối chiếu 30 thổ ngữ',
                        url: 'https://www.digitizingvietnam.com/vi/our-collections/du-lieu-ngu-am-tieng-muong/tu-vung-tieng-muong',
                        locator: 'Digitizing Việt Nam',
                        note: 'Dành cho giáo dục và nghiên cứu, cấm sử dụng thương mại.',
                    },
                ],
            },
        ],
        minutes: 3,
        draft: false,
    },
    {
        id: 'tieng-muong-la-gi',
        category: 'Tiếng Mường',
        cover: 'tieng-muong',
        title: 'Tiếng Mường là gì? Nguồn gốc và đặc điểm',
        excerpt: 'Tiếng Mường và tiếng Việt từng là một ngôn ngữ chung. Bài viết kể lại chặng đường tách ra và những nét khiến tiếng Mường vừa quen vừa lạ.',
        body: [
            {
                p: 'Tiếng Mường là tiếng nói của người Mường, cộng đồng sống chủ yếu ở vùng trung du và miền núi phía Bắc cùng Bắc Trung Bộ. Các tỉnh thường được nhắc tới là Hòa Bình (nay thuộc Phú Thọ), Thanh Hóa, Phú Thọ và Sơn La. Theo số liệu tổng điều tra năm 1999, có khoảng 1,1 triệu người nói tiếng Mường. Nhiều nơi, người Mường tự gọi mình là Mol, nghĩa là “người”.',
            },
            {
                h: 'Họ hàng gần nhất của tiếng Việt',
            },
            {
                p: 'Các nhà ngôn ngữ học xếp tiếng Mường và tiếng Việt vào cùng nhóm Việt - Mường, thuộc nhánh Mon - Khmer của họ Nam Á. Nhóm này còn có những ngôn ngữ ít người biết hơn, như tiếng Cuối ở Nghệ An.',
            },
            {
                p: 'Quan hệ gần đến mức việc nghiên cứu lịch sử tiếng Việt khó tách khỏi tiếng Mường. Khi muốn biết một từ hay một thanh điệu tiếng Việt ngày xưa ra sao, nhà nghiên cứu thường đối chiếu với các ngôn ngữ cùng nhóm.',
            },
            {
                h: 'Từ một ngôn ngữ chung',
            },
            {
                p: 'Tài liệu về lịch sử tiếng Việt gọi thời kỳ hai ngôn ngữ còn thống nhất là giai đoạn Việt - Mường chung, kéo dài từ khoảng thế kỷ 9 hoặc 10 đến thế kỷ 14.',
            },
            {
                p: 'Vì sao một ngôn ngữ lại tách làm hai? Một cách giải thích là do mức độ tiếp xúc với tiếng Hán. Ở đô thị và vùng lân cận, từ gốc Hán đi vào lời nói rất mạnh. Ở vùng xa, ảnh hưởng ấy nhạt hơn. Khác biệt tích lũy dần, một bộ phận trở thành tiếng Việt, bộ phận khác trở thành tiếng Mường ngày nay.',
            },
            {
                h: 'Những nét người nói tiếng Việt dễ nhận ra',
            },
            {
                p: 'Nhiều từ tiếng Mường nghe gần với tiếng Việt, chỉ lệch nhau ở âm đầu hoặc dấu thanh. Một số tương ứng xuất hiện khá đều.',
            },
            {
                table: {
                    caption: 'Vài cặp từ gần nhau, ghi theo bộ chữ Hòa Bình 2016',
                    head: ['Tiếng Mường', 'Tiếng Việt', 'Điểm khác'],
                    mtq: [0],
                    rows: [
                        ['pa', 'ba', 'p đối với b'],
                        ['tẻ', 'đẻ', 't đối với đ'],
                        ['ka', 'gà', 'k đối với g'],
                        ['klời', 'trời', 'kl đối với tr'],
                        ['tlắng', 'trắng', 'tl đối với tr'],
                        ['khaw', 'sao', 'kh đối với s'],
                    ],
                },
            },
            {
                p: 'Ba dòng đầu gắn với một quy luật lịch sử gọi là vô thanh hóa: các âm tắc vốn rung dây thanh mất đi độ rung, và tiếng Mường giữ trạng thái đó. Hai dòng kl và tl cho thấy tiếng Mường còn tổ hợp hai phụ âm đứng đầu, điều tiếng Việt hiện nay không có.',
            },
            {
                h: 'Gần nhau nhưng không phải một',
            },
            {
                p: 'Sự giống nhau đôi khi gây nhầm. Trong một nghiên cứu về xưng hô, con cái nghĩa là con gái, còn con cháu nghĩa là con rể. Người nói tiếng Việt đọc lướt rất dễ hiểu sai cả câu. Vì thế tiếng Mường nên được nhìn như một ngôn ngữ riêng, có hệ thống âm, từ vựng và cách dùng của mình, chứ không phải một giọng địa phương của tiếng Việt.',
            },
            {
                references: [
                    {
                        title: 'Giai đoạn Việt - Mường chung',
                        url: 'https://ngonngu.net/lstv_vm_chung/301',
                        locator: 'ngonngu.net, phần lịch sử tiếng Việt',
                    },
                    {
                        title: 'Giai đoạn tiền Việt - Mường',
                        url: 'https://ngonngu.net/lstv_tien_vm/294',
                        locator: 'ngonngu.net, phần lịch sử tiếng Việt',
                    },
                    {
                        title: 'Quyết định 2295/QĐ-UBND: Bộ chữ dân tộc Mường tỉnh Hòa Bình (2016)',
                        url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2295-QD-UBND-phe-chuan-Bo-chu-dan-toc-Muong-Hoa-Binh-2016-345030.aspx',
                        locator: 'Ủy ban nhân dân tỉnh Hòa Bình, ngày 08/09/2016',
                        note: 'Bản đăng trên web ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường.',
                    },
                    {
                        title: 'Hòa Bình bảo tồn và phát huy chữ dân tộc Mường',
                        url: 'https://baophapluat.vn/hoa-binh-bao-ton-va-phat-huy-chu-dan-toc-muong-niem-tu-hao-cua-dong-bao-mol-post414067.html',
                        locator: 'Bùi Lan, Báo Pháp luật Việt Nam, 23/09/2021',
                    },
                    {
                        title: 'Vũ Tiến Dũng (2014), Tìm hiểu một số cách thức xưng hô trong giao tiếp tiếng Mường',
                        url: 'https://timtailieu.vn/tai-lieu/tim-hieu-mot-so-cach-thuc-xung-ho-trong-giao-tiep-tieng-muong-70301/',
                        locator: 'JOURNAL OF SCIENCE OF HNUE, 59(3), mục 2.2.2, tr. 111-113',
                        dialect: 'Tiếng Mường; bài nghiên cứu không tách riêng thổ ngữ cho từng ví dụ',
                    },
                    {
                        title: 'Mường language',
                        url: 'https://en.wikipedia.org/wiki/M%C6%B0%E1%BB%9Dng_language',
                        locator: 'Wikipedia tiếng Anh',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
    {
        id: 'muong-tho-ngu-va-nguon-hoc',
        category: 'Tiếng Mường',
        cover: 'tho-ngu',
        title: 'Sự khác biệt giữa các thổ ngữ Mường',
        excerpt: 'Ba vùng phương ngôn, bốn xứ mường lớn và hàng chục thổ ngữ. Phụ âm đầu là nơi các vùng khác nhau rõ nhất.',
        body: [
            {
                p: 'Người Mường sống trải dài từ Tây Bắc xuống Bắc Trung Bộ, trong những thung lũng ngăn cách nhau bằng núi đá vôi. Sống tách biệt như vậy, tiếng nói mỗi nơi dần có nét riêng.',
            },
            {
                h: 'Ba vùng phương ngôn',
            },
            {
                p: 'Công trình khảo sát rộng nhất về vấn đề này là của Nguyễn Văn Tài, bảo vệ thành luận án năm 1983 và in thành sách năm 2005. Ông chia tiếng Mường thành ba vùng phương ngôn.',
            },
            {
                table: {
                    caption: 'Phân vùng theo Nguyễn Văn Tài',
                    head: ['Vùng', 'Địa bàn'],
                    rows: [
                        ['Bắc', 'Sơn La, Hà Giang, Tuyên Quang, Lào Cai, Yên Bái'],
                        ['Trung', 'Quanh Hòa Bình, là khối lớn nhất'],
                        ['Nam', 'Nghệ An, Hà Tĩnh, Quảng Bình'],
                    ],
                },
            },
            {
                p: 'Tên tỉnh trong bảng là tên dùng khi công trình được thực hiện. Ông chọn thổ ngữ Mường Bi, một trung tâm văn hóa lâu đời ở Hòa Bình, để mô tả chi tiết trước khi so sánh với các nơi khác.',
            },
            {
                h: 'Bi, Vang, Thàng, Động',
            },
            {
                p: 'Nói đến đất Mường Hòa Bình, người ta thường kể bốn mường lớn: Bi ở Tân Lạc, Vang ở Lạc Sơn, Thàng ở Cao Phong và Động ở Kim Bôi. Đây là tên các vùng cư trú và văn hóa, đồng thời là mốc quen thuộc để nói một từ được dùng ở đâu.',
            },
            {
                h: 'Khác nhau rõ nhất ở phụ âm đầu',
            },
            {
                p: 'Theo bài điểm sách về công trình trên, hệ thống phụ âm là yếu tố chính tạo nên sự đa dạng giữa các thổ ngữ. Số hệ thống phụ âm khác nhau gần bằng số thổ ngữ được khảo sát.',
            },
            {
                p: 'Bộ chữ Mường Hòa Bình năm 2016 cho thấy điều đó qua các cặp biến thể được chấp nhận.',
            },
            {
                list: [
                    'tl và kl: Mường Bi nói tlu (trâu), Mường Khến nói klu.',
                    'b và p, đ và t, g và k: cùng một từ, nơi rung dây thanh, nơi không.',
                    'v và w, hr và r: hai cặp còn lại được văn bản chấp nhận.',
                ],
            },
            {
                h: 'Thanh điệu cũng không hoàn toàn giống nhau',
            },
            {
                p: 'Bộ chữ Hòa Bình quy các biến thể trong tỉnh về năm thanh. Ở Kim Thượng, Phú Thọ, một luận án năm 2021 lại mô tả năm thanh ở những âm tiết không kết thúc bằng phụ âm tắc và hai thanh ở những âm tiết kết thúc bằng phụ âm tắc. Hai con số được đếm theo hai cách, nên không thể lấy kết quả của một vùng làm kết luận cho mọi nơi.',
            },
            {
                h: 'Vì sao nên ghi rõ vùng?',
            },
            {
                p: 'Một từ tiếng Mường không kèm tên vùng giống như một địa chỉ thiếu tên phố. Người đọc biết nghĩa nhưng không biết sẽ nghe thấy nó ở đâu. Bảng đối chiếu của Nguyễn Văn Tài trên Digitizing Việt Nam đặt 30 thổ ngữ cạnh nhau, và đó là cách trực quan để thấy cùng một khái niệm thay đổi ra sao từ vùng này sang vùng khác.',
            },
            {
                references: [
                    {
                        title: 'Điểm sách: Ngữ âm tiếng Mường qua các phương ngôn (Nguyễn Văn Tài, 2005)',
                        url: 'https://vjol.info.vn/tapchiviendantochoc/article/download/128757/105619/',
                        locator: 'Tạ Thu An, trang 70',
                    },
                    {
                        title: 'Nguyễn Văn Tài: Từ vựng tiếng Mường, bảng đối chiếu 30 thổ ngữ',
                        url: 'https://www.digitizingvietnam.com/vi/our-collections/du-lieu-ngu-am-tieng-muong/tu-vung-tieng-muong',
                        locator: 'Digitizing Việt Nam',
                        note: 'Dành cho giáo dục và nghiên cứu, cấm sử dụng thương mại.',
                    },
                    {
                        title: 'Quyết định 2295/QĐ-UBND: Bộ chữ dân tộc Mường tỉnh Hòa Bình (2016)',
                        url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2295-QD-UBND-phe-chuan-Bo-chu-dan-toc-Muong-Hoa-Binh-2016-345030.aspx',
                        locator: 'Ủy ban nhân dân tỉnh Hòa Bình, ngày 08/09/2016',
                        note: 'Bản đăng trên web ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường.',
                    },
                    {
                        title: 'Tóm tắt luận án của Minh-Châu Nguyên về tiếng Mường Kim Thượng (2021)',
                        url: 'https://lacito.cnrs.fr/enseignement/theses-soutenues/',
                        locator: 'LACITO-CNRS, mục ngày 14/12/2021, tiếng Pháp',
                    },
                    {
                        title: 'Lễ hội Khai hạ dân tộc Mường tỉnh Hòa Bình năm 2024',
                        url: 'https://thanhtra.com.vn/le-hoi-CC6498A33/le-hoi-khai-ha-dan-toc-muong-tinh-hoa-binh-nam-2024-9A7AF064.html',
                        locator: 'Hồng Bài, Báo Thanh tra, 17/02/2024',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
    {
        id: 'bo-chu-muong',
        category: 'Tiếng Mường',
        cover: 'bo-chu',
        title: 'Bộ chữ Mường hình thành như thế nào?',
        excerpt: 'Một ngôn ngữ có từ rất lâu nhưng bộ chữ chính thức đầu tiên mới được phê chuẩn năm 2016. 28 chữ cái ấy được chọn ra sao?',
        body: [
            {
                p: 'Trong nhiều thế kỷ, tiếng Mường được giữ bằng trí nhớ. Những áng mo dài hàng chục nghìn câu truyền từ thầy sang trò bằng lời. Khi cần ghi lại, người sưu tầm mượn chữ quốc ngữ, mỗi người một cách. Đến ngày 08/09/2016, Ủy ban nhân dân tỉnh Hòa Bình phê chuẩn bộ chữ dân tộc Mường của tỉnh, chấm dứt thời kỳ chưa có quy ước chung ở địa phương này.',
            },
            {
                h: 'Dựa trên chữ quốc ngữ',
            },
            {
                p: 'Bộ chữ được xây dựng trên nền chữ quốc ngữ. Người đã đọc được tiếng Việt vì thế không phải học lại từ đầu. Cái khó là giữ được những âm riêng của tiếng Mường mà không ép chúng vào khuôn tiếng Việt.',
            },
            {
                h: '28 chữ cái',
            },
            {
                p: 'Bảng chữ gồm a, ă, â, b, c, d, đ, e, ê, g, h, i, k, l, m, n, o, ô, ơ, p, r, t, u, ư, v, w, x, z. So với bảng chữ tiếng Việt, bảng này có thêm w và z, và không dùng q, s, y. Các chữ q, s, y, f, j chỉ xuất hiện khi ghi từ vay mượn.',
            },
            {
                h: 'Mỗi chữ một nhiệm vụ rõ ràng',
            },
            {
                list: [
                    'k đứng đầu âm tiết, c đứng cuối âm tiết: ka (gà), tlôốc (đầu).',
                    'w ghi cả âm đầu lẫn âm đệm: woi (voi), kwa (chúng tôi). Tiếng Việt phải dùng o hoặc u cho âm đệm.',
                    'z ghi âm đầu mà tiếng Việt thường viết bằng d hoặc gi: za (mày), zu (dâu).',
                    'Hai chữ đứng liền nhau có thể là một âm, như ch, nh, ng, kh, ph, th, hoặc là tổ hợp hai phụ âm, như kl, tl, hr.',
                ],
            },
            {
                h: 'Nguyên âm viết đôi',
            },
            {
                p: 'Điểm lạ mắt nhất là những nguyên âm viết hai lần, như trong tlôốc (đầu) hay moóng (móng). Cách viết này xuất hiện trước các âm cuối ch, nh, ng và c. Mục đích là nhắc người đọc đừng phát âm theo thói quen tiếng Việt, vì ở vị trí ấy hai ngôn ngữ đọc khác nhau.',
            },
            {
                h: 'Một bộ chữ, nhiều giọng nói',
            },
            {
                p: 'Văn bản lấy phương ngữ Hòa Bình làm cơ sở và quy các biến thể về một hệ thống, nhưng không xóa bỏ giọng địa phương. Người Mường Bi vẫn có thể viết tlắng, người Mường Khến vẫn có thể viết klắng cho cùng nghĩa “trắng”.',
            },
            {
                p: 'Bộ chữ này áp dụng cho tỉnh Hòa Bình cũ. Tỉnh Thanh Hóa cũng xây dựng bộ chữ Mường của tỉnh mình, với văn bản phê chuẩn đăng trên cổng thông tin của tỉnh vào tháng 8/2026.',
            },
            {
                h: 'Chữ viết đi vào đời sống',
            },
            {
                p: 'Sau khi có bộ chữ, Hòa Bình triển khai đề án dạy và học tiếng nói, chữ viết dân tộc Mường giai đoạn 2018 - 2025. Một khảo sát năm 2019 ghi nhận hơn 16.300 cán bộ, công chức, viên chức không phải người dân tộc thiểu số cần được bồi dưỡng tiếng Mường. Các câu lạc bộ bảo tồn bản sắc Mường cũng lần lượt ra đời ở Tân Lạc.',
            },
            {
                references: [
                    {
                        title: 'Quyết định 2295/QĐ-UBND: Bộ chữ dân tộc Mường tỉnh Hòa Bình (2016)',
                        url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2295-QD-UBND-phe-chuan-Bo-chu-dan-toc-Muong-Hoa-Binh-2016-345030.aspx',
                        locator: 'Ủy ban nhân dân tỉnh Hòa Bình, ngày 08/09/2016',
                        note: 'Bản đăng trên web ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường.',
                    },
                    {
                        title: 'Hòa Bình bảo tồn và phát huy chữ dân tộc Mường',
                        url: 'https://baophapluat.vn/hoa-binh-bao-ton-va-phat-huy-chu-dan-toc-muong-niem-tu-hao-cua-dong-bao-mol-post414067.html',
                        locator: 'Bùi Lan, Báo Pháp luật Việt Nam, 23/09/2021',
                    },
                    {
                        title: 'Văn bản phê chuẩn Bộ chữ dân tộc Mường tỉnh Thanh Hóa (tháng 8/2026)',
                        url: 'https://qppl.thanhhoa.gov.vn/vbpq_thanhhoa.nsf/str/CB371DE189172F5047258E5E002B9D28/$file/DT-VBDTPT150723174-8-20261787324494944dieptn23.08.2026_20h03p38_tungdt_24-08-2026-08-42-31_signed.pdf',
                        locator: 'Cổng văn bản tỉnh Thanh Hóa',
                        note: 'Bản được đọc chưa điền số và ngày ban hành.',
                    },
                ],
            },
        ],
        minutes: 3,
        draft: false,
    },
    {
        id: 'muong-nghe-thanh-dieu-kim-thuong',
        category: 'Phát âm',
        cover: 'thanh-dieu',
        title: 'Tìm hiểu hệ thống thanh điệu tiếng Mường',
        excerpt: 'Tiếng Việt có sáu thanh. Tiếng Mường có mấy? Câu trả lời tùy vào vùng nói, và cả vào cách đếm.',
        body: [
            {
                p: 'Thanh điệu là sự lên xuống của giọng làm thay đổi nghĩa của từ. Người nói tiếng Việt quen với điều này qua các bộ như ma, má, mà. Tiếng Mường cũng là ngôn ngữ có thanh điệu, nhưng hệ thống thanh không trùng khớp với tiếng Việt.',
            },
            {
                h: 'Năm thanh trong bộ chữ Hòa Bình',
            },
            {
                p: 'Bộ chữ Mường tỉnh Hòa Bình ghi nhận năm thanh: một thanh không đánh dấu và bốn thanh có dấu. Phát âm cụ thể của từng thanh có thể khác giữa các vùng trong tỉnh, nhưng khi viết đều được quy về năm thanh này.',
            },
            {
                p: 'Hai trong bốn dấu trông giống dấu huyền và dấu sắc của tiếng Việt. Tuy vậy, dấu giống nhau không có nghĩa là giọng đọc giống nhau. Bản đăng trên mạng của văn bản còn phải ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường, nên người đọc càng cần thận trọng khi suy ra cách đọc từ mặt chữ.',
            },
            {
                h: 'Khi các nhà nghiên cứu đếm khác đi',
            },
            {
                p: 'Ở Kim Thượng, Phú Thọ, luận án năm 2021 của Minh-Châu Nguyên thu giọng của 20 người nói. Kết quả cho thấy năm thanh ở những âm tiết không kết thúc bằng phụ âm tắc, và hai thanh ở những âm tiết kết thúc bằng phụ âm tắc như p, t, k.',
            },
            {
                p: 'Sở dĩ phải tách ra vì âm tiết có phụ âm tắc ở cuối rất ngắn, giọng không đủ thời gian để lên xuống nhiều. Đây là cách đếm quen thuộc trong ngôn ngữ học. Nếu áp dụng cho tiếng Việt, con số sáu thanh cũng sẽ được trình bày khác.',
            },
            {
                h: 'Không chỉ là cao hay thấp',
            },
            {
                p: 'Nghiên cứu ở Kim Thượng đặc biệt chú ý tới hiện tượng thanh hầu hóa, tức là dây thanh khép lại tạo cảm giác giọng bị nghẹn hoặc kẹt trong một phần của âm tiết. Người Hà Nội quen với cảm giác này ở thanh ngã và thanh nặng. Như vậy, để phân biệt các thanh, người nghe dựa vào cả đường nét cao thấp lẫn chất giọng.',
            },
            {
                h: 'Vì sao thanh điệu hay bị nghe nhầm?',
            },
            {
                list: [
                    'Người nói tiếng Việt có xu hướng xếp mỗi thanh tiếng Mường vào một trong sáu thanh của mình.',
                    'Cùng một từ có thể mang thanh khác nhau ở hai vùng: “dì” được ghi là ý trong một nguồn và ỷ trong nguồn khác.',
                    'Trong câu, thanh điệu còn chồng lên ngữ điệu, tức là giọng lên xuống của cả câu khi hỏi, khi nhấn mạnh.',
                ],
            },
            {
                h: 'Có thể nghe thật ở đâu?',
            },
            {
                p: 'Tác giả nghiên cứu Kim Thượng đã công bố bộ bản ghi đi kèm một bài báo năm 2019. Trong đó có những bộ từ chỉ khác nhau ở thanh điệu, đọc cạnh nhau để nghe ra sự khác biệt. Tệp có đuôi _AUD.wav là tiếng nói, còn tệp _EGG.wav là tín hiệu đo hoạt động của dây thanh, không phải một giọng đọc khác.',
            },
            {
                references: [
                    {
                        title: 'Quyết định 2295/QĐ-UBND: Bộ chữ dân tộc Mường tỉnh Hòa Bình (2016)',
                        url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2295-QD-UBND-phe-chuan-Bo-chu-dan-toc-Muong-Hoa-Binh-2016-345030.aspx',
                        locator: 'Ủy ban nhân dân tỉnh Hòa Bình, ngày 08/09/2016',
                        note: 'Bản đăng trên web ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường.',
                    },
                    {
                        title: 'Tóm tắt luận án của Minh-Châu Nguyên về tiếng Mường Kim Thượng (2021)',
                        url: 'https://lacito.cnrs.fr/enseignement/theses-soutenues/',
                        locator: 'LACITO-CNRS, mục ngày 14/12/2021, tiếng Pháp',
                    },
                    {
                        title: 'Bản ghi âm tiếng Mường Kim Thượng, kèm bài nghiên cứu ICPhS 2019',
                        url: 'https://github.com/MinhChauNGUYEN/ICPhS-2019',
                        locator: 'Minh-Châu Nguyễn',
                    },
                    {
                        title: 'Giai đoạn Việt - Mường chung',
                        url: 'https://ngonngu.net/lstv_vm_chung/301',
                        locator: 'ngonngu.net, phần lịch sử tiếng Việt',
                    },
                    {
                        title: 'Vũ Tiến Dũng (2014), Tìm hiểu một số cách thức xưng hô trong giao tiếp tiếng Mường',
                        url: 'https://timtailieu.vn/tai-lieu/tim-hieu-mot-so-cach-thuc-xung-ho-trong-giao-tiep-tieng-muong-70301/',
                        locator: 'JOURNAL OF SCIENCE OF HNUE, 59(3), mục 2.2.2, tr. 111-113',
                        dialect: 'Tiếng Mường; bài nghiên cứu không tách riêng thổ ngữ cho từng ví dụ',
                    },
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
        minutes: 2,
        draft: false,
    },
    {
        id: 'am-dac-trung-tieng-muong',
        category: 'Phát âm',
        cover: 'am-dac-trung',
        title: 'Những âm đặc trưng của tiếng Mường',
        excerpt: 'Âm đầu tl, kl, hr, âm cuối l và âm w làm nên vẻ riêng của tiếng Mường so với tiếng Việt.',
        body: [
            {
                p: 'Nghe người Mường nói chuyện, người biết tiếng Việt thường nhận ra vài từ quen rồi bất ngờ gặp một âm chưa từng nghe ở đầu hoặc cuối từ. Những âm ấy không ngẫu nhiên. Chúng nằm trong một hệ thống khá chặt, được mô tả trong bộ chữ Mường tỉnh Hòa Bình với 24 phụ âm đầu, 14 nguyên âm và 11 âm cuối.',
            },
            {
                h: 'Hai phụ âm đi liền: tl, kl, hr',
            },
            {
                p: 'Tiếng Việt hiện nay không cho hai phụ âm đứng liền ở đầu từ. Tiếng Mường thì có.',
            },
            {
                table: {
                    caption: 'Ví dụ trong bộ chữ Hòa Bình 2016',
                    head: ['Âm đầu', 'Từ', 'Nghĩa'],
                    mtq: [1],
                    rows: [
                        ['tl', 'tlôốc, tlắng, tlu', 'đầu, trắng, trâu'],
                        ['kl', 'klời, klang, klớng', 'trời, ném, trứng'],
                        ['hr', 'hroóch, hrê, hréch', 'ruột, chuột, rễ'],
                    ],
                },
            },
            {
                p: 'Nhiều từ có tl hoặc kl tương ứng với âm tr của tiếng Việt: tlắng và trắng, klời và trời, tlu và trâu. Tài liệu lịch sử tiếng Việt cũng ghi nhận các tổ hợp như pl, kl, bl trong tiếng Mường, dấu vết của một thời kỳ mà hai ngôn ngữ còn chung.',
            },
            {
                h: 'Âm p, t, k ở chỗ tiếng Việt dùng b, đ, g',
            },
            {
                p: 'Ở một số vùng, những từ tiếng Việt bắt đầu bằng b, đ, g lại có âm đầu không rung dây thanh trong tiếng Mường: pa (ba), păl (bay), tẻ (đẻ), ka (gà). Bộ chữ chấp nhận cả hai cách phát âm theo vùng, nên có nơi vẫn dùng b, đ, g.',
            },
            {
                h: 'Âm l đứng cuối từ',
            },
            {
                p: 'Tiếng Việt có l ở đầu từ nhưng không bao giờ ở cuối. Trong tiếng Mường, l là một âm cuối thường gặp: kel (cổ), mâl (mây), vêl (về), thốl (tối), mọl (người). Tiếng Việt thường có i, y ở vị trí tương ứng, như mây hay tối, còn từ về thì không có âm cuối.',
            },
            {
                h: 'Âm w',
            },
            {
                p: 'Chữ w xuất hiện ở ba vị trí. Ở đầu từ, nó ghi âm đầu như trong woi (voi) và wắl (váy). Ở giữa, nó là âm đệm, như trong kwa (chúng tôi). Ở cuối, nó ghi âm mà tiếng Việt viết bằng o hoặc u, như khaw (sao).',
            },
            {
                h: 'Những âm cuối trông quen mà đọc khác',
            },
            {
                p: 'Từ môộch (một) kết thúc bằng ch, còn moónh (muốn) kết thúc bằng nh. Hai âm cuối này đứng được sau cả những nguyên âm như ô và o, điều chữ quốc ngữ không có. Đó cũng là một lý do khiến bộ chữ phải viết đôi nguyên âm.',
            },
            {
                h: 'Âm nào chỉ có ở vùng nào?',
            },
            {
                p: 'Không phải mọi vùng đều có đủ các âm trên. Mường Bi dùng tl trong khi Mường Khến dùng kl. Giáo trình theo tiếng Mường Phú Thọ còn ghi âm đầu sl, như slồng (sông), không có trong danh sách của Hòa Bình. Bản quét của giáo trình có lỗi chữ, nên ví dụ này cần được người bản ngữ xác nhận.',
            },
            {
                references: [
                    {
                        title: 'Quyết định 2295/QĐ-UBND: Bộ chữ dân tộc Mường tỉnh Hòa Bình (2016)',
                        url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2295-QD-UBND-phe-chuan-Bo-chu-dan-toc-Muong-Hoa-Binh-2016-345030.aspx',
                        locator: 'Ủy ban nhân dân tỉnh Hòa Bình, ngày 08/09/2016',
                        note: 'Bản đăng trên web ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường.',
                    },
                    {
                        title: 'Giai đoạn Việt - Mường chung',
                        url: 'https://ngonngu.net/lstv_vm_chung/301',
                        locator: 'ngonngu.net, phần lịch sử tiếng Việt',
                    },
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
        minutes: 2,
        draft: false,
    },
    {
        id: 'tu-chi-co-the-thien-nhien',
        category: 'Từ vựng',
        cover: 'tu-vung',
        title: 'Từ chỉ cơ thể, thiên nhiên và con vật trong tiếng Mường',
        excerpt: 'Những từ cổ nhất của một ngôn ngữ thường nói về thân thể, trời đất và muông thú. Tiếng Mường cũng vậy.',
        body: [
            {
                p: 'Khi so sánh hai ngôn ngữ họ hàng, các nhà nghiên cứu thường bắt đầu từ lớp từ cơ bản: bộ phận cơ thể, hiện tượng thiên nhiên, con vật quanh nhà. Những từ này được dùng hằng ngày nên ít khi bị thay bằng từ vay mượn. Dưới đây là một số từ như thế, lấy từ các ví dụ trong bộ chữ Mường tỉnh Hòa Bình năm 2016.',
            },
            {
                h: 'Cơ thể',
            },
            {
                table: {
                    caption: 'Từ chỉ bộ phận cơ thể',
                    head: ['Tiếng Mường', 'Nghĩa'],
                    mtq: [0],
                    rows: [
                        ['tlôốc', 'đầu'],
                        ['kel', 'cổ'],
                        ['thăi', 'tay'],
                        ['moóng', 'móng'],
                        ['koóch', 'gót chân'],
                        ['ta', 'da'],
                        ['lom', 'gan'],
                        ['hroóch', 'ruột'],
                    ],
                },
            },
            {
                p: 'Tlôốc khiến nhiều người nhớ tới từ trốc, nghĩa là “đầu”, vẫn được dùng ở một số vùng nói tiếng Việt. Ta (da) và thăi (tay) thì chỉ khác âm đầu so với từ tiếng Việt cùng nghĩa.',
            },
            {
                h: 'Trời đất',
            },
            {
                table: {
                    caption: 'Từ chỉ thiên nhiên',
                    head: ['Tiếng Mường', 'Nghĩa'],
                    mtq: [0],
                    rows: [
                        ['klời', 'trời'],
                        ['khaw', 'ngôi sao'],
                        ['mâl', 'mây'],
                        ['xó', 'gió'],
                        ['đắng', 'nắng'],
                        ['đác', 'nước'],
                        ['bó', 'mó nước'],
                        ['hréch', 'rễ cây'],
                    ],
                },
            },
            {
                p: 'Đác (nước) có lẽ là từ được nhắc tới nhiều nhất khi nói về tiếng Mường. Từ bó chỉ mó nước, tức chỗ nước ngầm chảy ra từ lòng đất hay vách núi, nguồn nước quen thuộc của các bản ở vùng núi đá vôi.',
            },
            {
                h: 'Con vật',
            },
            {
                table: {
                    caption: 'Từ chỉ con vật',
                    head: ['Tiếng Mường', 'Nghĩa'],
                    mtq: [0],
                    rows: [
                        ['ka', 'gà'],
                        ['tlu', 'trâu'],
                        ['woi', 'voi'],
                        ['hrê', 'chuột'],
                        ['bang', 'con hoẵng'],
                        ['moong', 'muông thú'],
                    ],
                },
            },
            {
                p: 'Ở vùng Mường Khến, trâu được gọi là klu thay vì tlu. Con vật gắn bó với ruộng đồng ấy còn có mặt trong phong tục: tại Cao Răm, đêm giao thừa có tục đốt đuốc, gõ mõ đi gọi vía trâu.',
            },
            {
                h: 'Nhận ra quy luật',
            },
            {
                p: 'Đặt các từ cạnh nhau, có thể thấy một số tương ứng lặp lại. Âm t của tiếng Mường đi với d của tiếng Việt trong ta và da. Âm x đi với gi trong xó và gió. Âm kh đi với s trong khaw và sao. Âm cuối l đi với y trong mâl và mây.',
            },
            {
                p: 'Tương ứng kiểu này là bằng chứng họ hàng đáng tin hơn vài từ giống nhau ngẫu nhiên. Dù vậy, chúng chỉ giúp đoán chứ không thay được việc hỏi người bản ngữ, vì không phải từ nào cũng theo quy luật.',
            },
            {
                references: [
                    {
                        title: 'Quyết định 2295/QĐ-UBND: Bộ chữ dân tộc Mường tỉnh Hòa Bình (2016)',
                        url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2295-QD-UBND-phe-chuan-Bo-chu-dan-toc-Muong-Hoa-Binh-2016-345030.aspx',
                        locator: 'Ủy ban nhân dân tỉnh Hòa Bình, ngày 08/09/2016',
                        note: 'Bản đăng trên web ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường.',
                    },
                    {
                        title: 'Giai đoạn Việt - Mường chung',
                        url: 'https://ngonngu.net/lstv_vm_chung/301',
                        locator: 'ngonngu.net, phần lịch sử tiếng Việt',
                    },
                    {
                        title: 'Mường language',
                        url: 'https://en.wikipedia.org/wiki/M%C6%B0%E1%BB%9Dng_language',
                        locator: 'Wikipedia tiếng Anh',
                    },
                    {
                        title: 'Tết của người Mường',
                        url: 'https://vnexpress.net/tet-cua-nguoi-muong-2216542.html',
                        locator: 'VnExpress',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
    {
        id: 'tu-giong-tieng-viet-khac-nghia',
        category: 'Từ vựng',
        cover: 'khac-nghia',
        title: 'Những từ trông giống tiếng Việt nhưng khác nghĩa',
        excerpt: 'Trong tiếng Mường, con cháu có thể là “con rể”, cha là “vườn”, còn ta là “da”. Một danh sách nhỏ những cặp từ dễ gây hiểu lầm.',
        body: [
            {
                p: 'Hai ngôn ngữ càng gần nhau càng dễ có những từ trông giống hệt nhưng nghĩa khác hẳn. Người học tiếng Anh và tiếng Pháp gọi chúng là “những người bạn giả”. Giữa tiếng Mường và tiếng Việt cũng có không ít trường hợp như vậy.',
            },
            {
                h: 'Trong gia đình',
            },
            {
                p: 'Nghiên cứu về cách xưng hô của người Mường, công bố năm 2014, ghi lại một số tổ hợp dễ khiến người nói tiếng Việt hiểu sai.',
            },
            {
                table: {
                    caption: 'Theo Vũ Tiến Dũng (2014)',
                    head: ['Tiếng Mường', 'Nghĩa', 'Dễ hiểu nhầm thành'],
                    mtq: [0],
                    rows: [
                        ['con cái', 'con gái', 'con cái nói chung'],
                        ['con cháu', 'con rể', 'con và cháu'],
                        ['cái', 'chị', 'giống cái'],
                        ['thôn', 'cháu', 'thôn xóm'],
                        ['eeng cháu', 'anh rể', 'một người cháu'],
                    ],
                },
            },
            {
                p: 'Chìa khóa ở đây là hai từ cái và cháu. Trong tư liệu này, cái đi sau để chỉ người nữ, còn cháu đi sau để chỉ người con trai về làm rể. Nắm được hai từ, cả nhóm trở nên dễ hiểu.',
            },
            {
                h: 'Trong đời sống hằng ngày',
            },
            {
                table: {
                    caption: 'Theo bộ chữ Mường Hòa Bình (2016)',
                    head: ['Tiếng Mường', 'Nghĩa', 'Trông giống từ tiếng Việt'],
                    mtq: [0],
                    rows: [
                        ['ta', 'da', 'ta (chúng ta)'],
                        ['là', 'làm', 'là'],
                        ['cha', 'vườn', 'cha (bố)'],
                        ['đắng', 'nắng', 'đắng'],
                        ['bang', 'con hoẵng', 'bang'],
                        ['đo', 'no', 'đo'],
                        ['ráng', 'đỏ', 'ráng (chiều)'],
                        ['lom', 'gan', 'lom khom'],
                    ],
                },
            },
            {
                h: 'Khi cách ghi làm tăng nhầm lẫn',
            },
            {
                p: 'Một phần nhầm lẫn đến từ chữ viết. Từ “mày” trong bộ chữ Hòa Bình là za, nhưng một giáo trình theo tiếng Phú Thọ ghi là da. Người đọc chỉ gặp cách ghi thứ hai rất dễ liên tưởng đến làn da, trong khi “da” theo nghĩa ấy lại là ta.',
            },
            {
                p: 'Dấu thanh cũng vậy. Bộ chữ Mường có năm thanh, và dấu dùng trong đó không nhất thiết đọc như dấu tiếng Việt. Một từ trông y hệt trên giấy có thể nghe rất khác khi người Mường nói ra.',
            },
            {
                h: 'Vì sao có những cặp từ này?',
            },
            {
                list: [
                    'Một số từ vốn chung gốc nhưng nghĩa rẽ theo hai hướng sau khi hai ngôn ngữ tách nhau.',
                    'Một số từ khác gốc, chỉ tình cờ trùng mặt chữ do cùng dùng chữ cái La-tinh.',
                    'Một số do quy luật âm: tiếng Mường có ta ở chỗ tiếng Việt có da, nên ta trùng với một từ tiếng Việt khác.',
                ],
            },
            {
                p: 'Hai bảng trên chỉ xếp theo mặt chữ, không khẳng định từng cặp thuộc trường hợp nào. Muốn biết chắc nguồn gốc một từ, cần tra từ điển từ nguyên hoặc hỏi nhà nghiên cứu.',
            },
            {
                references: [
                    {
                        title: 'Vũ Tiến Dũng (2014), Tìm hiểu một số cách thức xưng hô trong giao tiếp tiếng Mường',
                        url: 'https://timtailieu.vn/tai-lieu/tim-hieu-mot-so-cach-thuc-xung-ho-trong-giao-tiep-tieng-muong-70301/',
                        locator: 'JOURNAL OF SCIENCE OF HNUE, 59(3), mục 2.2.2, tr. 111-113',
                        dialect: 'Tiếng Mường; bài nghiên cứu không tách riêng thổ ngữ cho từng ví dụ',
                    },
                    {
                        title: 'Quyết định 2295/QĐ-UBND: Bộ chữ dân tộc Mường tỉnh Hòa Bình (2016)',
                        url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2295-QD-UBND-phe-chuan-Bo-chu-dan-toc-Muong-Hoa-Binh-2016-345030.aspx',
                        locator: 'Ủy ban nhân dân tỉnh Hòa Bình, ngày 08/09/2016',
                        note: 'Bản đăng trên web ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường.',
                    },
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
        minutes: 2,
        draft: false,
    },
    {
        id: 'xung-ho-gia-dinh-muong',
        category: 'Giao tiếp',
        cover: 'xung-ho',
        title: 'Cách xưng hô trong gia đình người Mường',
        excerpt: 'Chỉ với vài từ chỉ nam, nữ, dâu, rể, hệ thống xưng hô Mường gọi tên được cả một đại gia đình.',
        body: [
            {
                p: 'Trong xã hội người Mường, cũng như người Việt, cách gọi nhau cho biết ngay ai là bề trên, ai là họ nội, ai là họ ngoại. Bài viết này dựa trên nghiên cứu của Vũ Tiến Dũng, Trường Đại học Tây Bắc, đăng năm 2014. Tác giả không ghi riêng vùng cho từng ví dụ, nên các từ dưới đây được giữ nguyên cách viết của ông và có thể khác ở nơi bạn biết.',
            },
            {
                h: 'Ông bà, bố mẹ',
            },
            {
                table: {
                    caption: 'Thế hệ trên',
                    head: ['Cách gọi', 'Nghĩa'],
                    mtq: [0],
                    rows: [
                        ['ông tá', 'ông nội'],
                        ['mệ dạ', 'bà nội'],
                        ['ông mộông', 'ông ngoại'],
                        ['mệ mộông', 'bà ngoại'],
                        ['eeng', 'bố'],
                        ['mạng', 'mẹ'],
                    ],
                },
            },
            {
                p: 'Từ mộông xuất hiện ở cả ông ngoại và bà ngoại, đánh dấu bên ngoại. Bên nội lại dùng hai từ khác nhau, tá cho ông và dạ cho bà.',
            },
            {
                h: 'Cô, dì, chú, bác',
            },
            {
                table: {
                    caption: 'Anh chị em của bố mẹ',
                    head: ['Cách gọi', 'Nghĩa'],
                    mtq: [0],
                    rows: [
                        ['bák', 'bác trai'],
                        ['pá', 'bác gái'],
                        ['chú', 'chú'],
                        ['cậu', 'cậu'],
                        ['woạ', 'cô'],
                        ['ý', 'dì'],
                    ],
                },
            },
            {
                h: 'Bốn từ ghép thành cả một thế hệ',
            },
            {
                p: 'Phần thú vị nhất nằm ở lớp con cháu. Tiếng Mường ghép một từ chỉ thế hệ với một trong bốn từ: tứa chỉ nam, cái chỉ nữ, du chỉ dâu, cháu chỉ rể.',
            },
            {
                table: {
                    caption: 'Con và cháu',
                    head: ['', 'Lớp con', 'Lớp cháu'],
                    mtq: [1, 2],
                    rows: [
                        ['trai', 'con tứa', 'thôn tứa'],
                        ['gái', 'con cái', 'thôn cái'],
                        ['dâu', 'con du', 'thôn du'],
                        ['rể', 'con cháu', 'thôn cháu'],
                    ],
                },
            },
            {
                p: 'Quy tắc ấy cũng xuất hiện ở lớp anh chị: eeng tứa là anh trai, eeng cháu là anh rể, mạng cái là chị gái, mạng du là chị dâu. Riêng khi gọi ngắn gọn, anh là tứa, chị là cái và em là ún.',
            },
            {
                p: 'Để ý một chút sẽ thấy eeng và mạng, vốn nghĩa là bố và mẹ, còn đứng đầu các tổ hợp chỉ anh và chị. Cùng một từ, đứng riêng và đứng trong tổ hợp mang nghĩa khác nhau.',
            },
            {
                h: 'Người nói và người nghe',
            },
            {
                p: 'Nghiên cứu ghi nhận cặp ho và gia, trong đó ho là người nói tự xưng, gia chỉ người nghe. Hai từ này không trung tính như “tôi” và “bạn” trong sách vở. Chúng tùy thuộc vào quan hệ và hoàn cảnh, và không nên mặc định dùng với người lớn tuổi.',
            },
            {
                h: 'Khác vùng, khác cách gọi',
            },
            {
                p: 'Một giáo trình theo tiếng Mường Phú Thọ ghi hò cho “tôi”, èng cho “anh”, ụn cho “em” và wóa cho “cô”. So với bảng trên, có từ chỉ khác dấu thanh, có từ khác hẳn. Khi đến một vùng Mường cụ thể, cách chắc chắn nhất là để ý xem người trong nhà gọi nhau ra sao.',
            },
            {
                references: [
                    {
                        title: 'Vũ Tiến Dũng (2014), Tìm hiểu một số cách thức xưng hô trong giao tiếp tiếng Mường',
                        url: 'https://timtailieu.vn/tai-lieu/tim-hieu-mot-so-cach-thuc-xung-ho-trong-giao-tiep-tieng-muong-70301/',
                        locator: 'JOURNAL OF SCIENCE OF HNUE, 59(3), mục 2.2.2, tr. 111-113',
                        dialect: 'Tiếng Mường; bài nghiên cứu không tách riêng thổ ngữ cho từng ví dụ',
                    },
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
        minutes: 2,
        draft: false,
    },
    {
        id: 'phep-lich-su-nha-san',
        category: 'Giao tiếp',
        cover: 'tham-nha',
        title: 'Phép lịch sự khi đến thăm nhà sàn người Mường',
        excerpt: 'Đi cầu thang nào, ngồi phía nào, vì sao không nên quay lưng vào cửa sổ? Mỗi góc nhà sàn đều có quy ước riêng.',
        body: [
            {
                p: 'Nhà sàn Mường không có nhiều vách ngăn. Người lần đầu bước lên dễ tưởng đâu cũng giống đâu. Thật ra không gian ấy được chia rất rõ bằng những quy ước mà ai trong nhà cũng biết: trong và ngoài, trên và dưới, chỗ của người già và chỗ của người trẻ.',
            },
            {
                h: 'Trước khi lên nhà',
            },
            {
                p: 'Dưới chân cầu thang thường có chỗ đựng nước để rửa chân tay. Ngày trước, nước được dẫn hoặc chứa trong ống bương. Rửa chân rồi mới bước lên sàn là phép tối thiểu, vì sàn là nơi cả nhà ngồi, ăn và ngủ. Ngày nay, khách để giày dép ở cầu thang.',
            },
            {
                h: 'Hai cầu thang',
            },
            {
                p: 'Nhà truyền thống có hai cầu thang ở hai đầu hồi. Cầu thang chính bên phải dành cho khách và đàn ông trong nhà, gần nơi thờ tổ tiên. Cầu thang phụ bên trái dành cho phụ nữ và việc bếp núc, nương rẫy. Khách đến chơi vì thế đi lên bằng cầu thang chính.',
            },
            {
                p: 'Số bậc cầu thang thường là số lẻ, vì số lẻ được coi là may mắn.',
            },
            {
                h: 'Phía cửa sổ là phía trên',
            },
            {
                p: 'Người Mường gọi cửa sổ là cửa voóng. Phía có cửa sổ được coi là phía trên, dành cho người cao tuổi. Người trẻ ngồi phía dưới, lần lượt theo tuổi. Khi ngồi, tránh quay lưng vào cửa sổ, vì đó là phía được tôn trọng.',
            },
            {
                h: 'Bếp và bàn thờ',
            },
            {
                p: 'Bếp lửa không chỉ để nấu ăn. Nó gắn với tín ngưỡng của gia đình và được giữ gìn cẩn thận. Bàn thờ tổ tiên cũng vậy, và không phải nhà nào cũng có: theo tập quán, chỉ con trai trưởng của dòng họ mới lập bàn thờ. Khách không tự ý vào khu bếp và không chạm vào bàn thờ.',
            },
            {
                h: 'Trong bữa ăn',
            },
            {
                p: 'Với mâm cỗ lá, hướng ngọn lá chuối lót mâm có ý nghĩa. Ở đám cưới và dịp vui, ngọn lá hướng ra ngoài. Ở đám tang, ngọn lá hướng vào trong. Người ngồi vào mâm theo thứ tự từ già đến trẻ, bắt đầu từ phía cửa sổ.',
            },
            {
                h: 'Quy ước đang thay đổi',
            },
            {
                p: 'Nhiều gia đình hôm nay sống trong nhà xây, hoặc giữ nhà sàn nhưng bố trí lại bếp và phòng ngủ. Quy ước về cầu thang hay chỗ ngồi vì thế nơi còn nơi mất. Khi chưa rõ, để chủ nhà mời lên, mời ngồi và mời ăn là cách ứng xử hợp lý ở bất cứ bản Mường nào.',
            },
            {
                references: [
                    {
                        title: 'Nhà sàn của người Mường',
                        url: 'https://daidoanket.vn/nha-san-cua-nguoi-muong-10203003.html',
                        locator: 'Khôi Nguyên, Báo Đại Đoàn Kết, 12/09/2021',
                    },
                    {
                        title: 'Đặc điểm tổ chức không gian kiến trúc nhà ở truyền thống dân tộc Mường vùng Tây Bắc',
                        url: 'https://vjol.info.vn/VIENKIENTRUCVN/en/article/download/73592/62462/179217',
                        locator: 'Nguyễn Ngọc Hương, Kiến trúc Việt Nam, số 241 (2022)',
                    },
                    {
                        title: 'Cỗ lá, the food tray that demonstrates Mường ethnic culture in Hòa Bình',
                        url: 'https://vietnamnet.vn/en/co-la-the-food-tray-that-demonstrates-muong-ethnic-culture-in-hoa-binh-2085751.html',
                        locator: 'Việt Nam News, đăng lại trên VietNamNet Global, 29/11/2022',
                    },
                    {
                        title: 'Văn hóa Mường ở Việt Nam: nhà sàn, cồng chiêng và Mo Mường',
                        url: 'https://www.vietnamtourism.com/vi/van-hoa-muong-o-viet-nam-nha-san-cong-chieng-va-mo-muong',
                        locator: 'vietnamtourism.com',
                    },
                    {
                        title: 'Mường Bi, nơi hội tụ bản sắc văn hóa Mường',
                        url: 'https://thanhtra.com.vn/van-hoa-the-thao-BE2162E3A/muong-bi-tan-lac-hoa-binh-noi-hoi-tu-toa-sang-ban-sac-van-hoa-muong-F8513D38.html',
                        locator: 'Báo Thanh tra',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
    {
        id: 'hoc-ngat-quang',
        category: 'Phương pháp',
        cover: 'ngat-quang',
        title: 'Vì sao lặp lại ngắt quãng giúp nhớ từ lâu hơn?',
        excerpt: 'Cùng một lượng thời gian, chia thành nhiều lần cách nhau thường nhớ lâu hơn học dồn. Khoa học về trí nhớ nói gì về điều này?',
        body: [
            {
                p: 'Gần như ai học ngoại ngữ cũng từng trải qua cảm giác này: tối hôm trước thuộc cả danh sách từ, một tuần sau chỉ còn nhớ vài từ. Hiện tượng ấy được nghiên cứu từ thế kỷ 19. Năm 1885, nhà tâm lý học Hermann Ebbinghaus công bố kết quả tự thử trí nhớ của mình với các âm tiết vô nghĩa, và nhận thấy phần lớn sự quên xảy ra rất sớm, sau đó chậm dần.',
            },
            {
                h: 'Hiệu ứng ngắt quãng',
            },
            {
                p: 'Điều đáng chú ý là việc quên có thể làm chậm lại bằng cách sắp xếp thời gian. Nếu gặp lại một từ nhiều lần, mỗi lần cách nhau một khoảng, người học nhớ lâu hơn so với gặp từ ấy cùng số lần nhưng dồn vào một buổi.',
            },
            {
                p: 'Đây là một trong những kết quả vững nhất của tâm lý học về trí nhớ. Năm 2006, Cepeda và cộng sự tổng hợp 317 thí nghiệm từ 184 bài báo về việc ghi nhớ ngôn từ. Kết luận chung là học cách quãng cho kết quả tốt hơn học dồn, và khoảng cách phù hợp dài ra khi người học muốn nhớ trong thời gian lâu hơn.',
            },
            {
                h: 'Vì sao lại như vậy?',
            },
            {
                p: 'Các nhà nghiên cứu đưa ra vài cách giải thích bổ sung cho nhau.',
            },
            {
                list: [
                    'Khi gặp lại một từ đã hơi quên, bộ não phải cố gắng hơn để lấy nó ra. Chính nỗ lực ấy làm dấu vết trí nhớ bền thêm.',
                    'Mỗi lần gặp diễn ra trong một hoàn cảnh khác, nên từ được gắn với nhiều manh mối hơn.',
                    'Gặp lại ngay lập tức tạo cảm giác quen, khiến người học chú ý kém đi.',
                ],
            },
            {
                h: 'Tự nhớ lại khác với đọc lại',
            },
            {
                p: 'Một nghiên cứu khác cũng năm 2006, của Roediger và Karpicke, so sánh hai cách ôn một đoạn văn. Nhóm thứ nhất đọc lại, nhóm thứ hai cố viết ra những gì còn nhớ. Năm phút sau, nhóm đọc lại nhỉnh hơn. Nhưng hai ngày và một tuần sau, nhóm tự nhớ lại mới là nhóm nhớ được nhiều hơn.',
            },
            {
                p: 'Cảm giác “đã thuộc” ngay sau khi đọc lại vì thế không phải thước đo đáng tin. Sự khó khăn nhẹ khi cố nhớ, trái lại, thường là dấu hiệu tốt.',
            },
            {
                h: 'Với một ngôn ngữ ít tài liệu như tiếng Mường',
            },
            {
                p: 'Người học tiếng Anh gặp lại từ vựng khắp nơi, trên phim ảnh, biển hiệu và mạng xã hội. Người tìm hiểu tiếng Mường ít có may mắn đó. Những lần gặp lại không tự đến, nên việc chủ động cách quãng càng có ý nghĩa.',
            },
            {
                p: 'Cũng cần nói rõ, các nghiên cứu trên không thực hiện với tiếng Mường. Chúng mô tả cách trí nhớ con người vận hành nói chung, và chưa có tài liệu nào trong danh sách dưới đây đo riêng cho người học tiếng Mường.',
            },
            {
                references: [
                    {
                        title: 'Cepeda và cộng sự (2006), Distributed Practice in Verbal Recall Tasks: A Review and Quantitative Synthesis',
                        url: 'https://doi.org/10.1037/0033-2909.132.3.354',
                        locator: 'Psychological Bulletin, tập 132, số 3, trang 354-380',
                    },
                    {
                        title: 'Roediger và Karpicke (2006), Test-Enhanced Learning',
                        url: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x',
                        locator: 'Psychological Science, tập 17, số 3, trang 249-255',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
    {
        id: 'shadowing-la-gi',
        category: 'Phương pháp',
        cover: 'shadowing',
        title: 'Shadowing là gì và phù hợp với ai?',
        excerpt: 'Nghe và nhại lại gần như cùng lúc, kỹ thuật này vốn quen thuộc với người học phiên dịch. Nó giúp được gì, và không giúp được gì?',
        body: [
            {
                p: 'Shadowing, dịch sát nghĩa là “đi theo như cái bóng”, là cách tập nghe và nói trong đó người học nhắc lại lời người nói gần như ngay khi nghe thấy, chỉ chậm hơn một nhịp ngắn. Kỹ thuật này được dùng trong đào tạo phiên dịch trước khi phổ biến trong việc học ngoại ngữ, đặc biệt ở Nhật Bản.',
            },
            {
                h: 'Khác gì với nghe rồi nhắc lại?',
            },
            {
                p: 'Với cách nghe rồi nhắc lại thông thường, người học đợi hết câu. Trong khoảng dừng đó, bộ não kịp biến âm thanh thành ý nghĩa rồi nói lại theo thói quen phát âm sẵn có. Shadowing gần như bỏ khoảng dừng ấy, nên người học buộc phải bám vào âm thanh, nhịp và chỗ lên xuống của giọng.',
            },
            {
                h: 'Nghiên cứu cho thấy điều gì?',
            },
            {
                p: 'Nghiên cứu của Hamada công bố năm 2016 với người Nhật học tiếng Anh cho thấy khả năng nhận ra âm vị cải thiện ở cả nhóm trình độ thấp và trung bình. Khả năng nghe hiểu thì chỉ cải thiện rõ ở nhóm trình độ thấp.',
            },
            {
                p: 'Có thể hiểu là shadowing trước hết giúp đôi tai: nghe ra được những âm trước đây trôi qua. Khi tai đã quen, lợi ích thêm cho việc hiểu nội dung giảm đi, và lúc đó vốn từ cùng hiểu biết về chủ đề mới là phần quyết định.',
            },
            {
                h: 'Phù hợp với ai?',
            },
            {
                list: [
                    'Người mới làm quen với một ngôn ngữ và thấy lời nói trôi thành một dải khó tách.',
                    'Người đã biết mặt chữ nhưng nghe không ra, vì quen đọc hơn quen nghe.',
                    'Người học một ngôn ngữ có thanh điệu, nơi đường nét của giọng mang nghĩa.',
                ],
            },
            {
                h: 'Điều kiện quan trọng nhất: giọng mẫu',
            },
            {
                p: 'Shadowing sao chép mọi thứ có trong bản mẫu, kể cả cái sai. Vì vậy giọng mẫu cần là người bản ngữ. Với tiếng Mường, điều này còn kéo theo một câu hỏi nữa: người đó nói giọng vùng nào? Mường Bi và Mường Khến khác nhau ngay ở phụ âm đầu, nên trộn nhiều giọng mẫu trong giai đoạn đầu dễ gây rối.',
            },
            {
                p: 'Giọng đọc do máy tạo ra từ tiếng Việt không thay được người Mường nói tiếng Mường. Máy đọc mặt chữ theo quy tắc tiếng Việt, trong khi thanh điệu và nhiều phụ âm của hai ngôn ngữ không trùng nhau.',
            },
            {
                h: 'Giới hạn của kỹ thuật này',
            },
            {
                p: 'Shadowing không dạy nghĩa của từ, không dạy cách đặt câu và không thay cho trò chuyện. Người ta có thể nhại rất giống một câu mà không hiểu câu ấy nói gì. Nó là một mảnh ghép cho phần âm thanh, đứng cạnh việc đọc, tra nghĩa và nói chuyện với người bản ngữ.',
            },
            {
                references: [
                    {
                        title: 'Hamada (2016), Shadowing: Who benefits and how?',
                        url: 'https://doi.org/10.1177/1362168815597504',
                        locator: 'Language Teaching Research, tập 20, số 1, trang 35-52',
                    },
                    {
                        title: 'Quyết định 2295/QĐ-UBND: Bộ chữ dân tộc Mường tỉnh Hòa Bình (2016)',
                        url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Quyet-dinh-2295-QD-UBND-phe-chuan-Bo-chu-dan-toc-Muong-Hoa-Binh-2016-345030.aspx',
                        locator: 'Ủy ban nhân dân tỉnh Hòa Bình, ngày 08/09/2016',
                        note: 'Bản đăng trên web ghi tạm bằng dấu tiếng Việt vì chưa có bộ gõ chữ Mường.',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
    {
        id: 'nha-san-nguoi-muong',
        category: 'Văn hóa',
        cover: 'nha-san',
        title: 'Những nét đặc trưng của nhà sàn người Mường',
        excerpt: 'Mái như mai rùa, hai cầu thang, một cột thiêng. Ngôi nhà sàn kể câu chuyện về cách người Mường hiểu thế giới quanh mình.',
        body: [
            {
                p: 'Có câu tóm gọn nếp sống xưa của người Mường: cơm đồ, nhà gác, nước vác, lợn thui. “Nhà gác” chính là nhà sàn, nơi che mưa nắng và cũng là nơi chứa đựng niềm tin, phép tắc của cả gia đình.',
            },
            {
                h: 'Con rùa chỉ cách dựng nhà',
            },
            {
                p: 'Truyền thuyết kể rằng Lang Đá Cần bắt được một con rùa. Rùa xin tha mạng và chỉ cho cách làm nhà để tránh thú dữ: cứ nhìn thân rùa mà dựng. Bốn chân là bốn cột cái, mai là mái nhà, xương sống là đòn nóc. Quả thật, mái nhà sàn Mường có bốn mặt dốc, nhìn xa giống mai rùa.',
            },
            {
                h: 'Ba tầng không gian',
            },
            {
                list: [
                    'Trên cùng là gác, nơi cất lương thực và đồ dùng. Gác cao hơn sàn khoảng 1,6 - 1,8 m.',
                    'Giữa là sàn, nơi cả nhà ăn, ngủ, tiếp khách.',
                    'Dưới cùng là gầm sàn, đặt cối giã, nông cụ và từng là chỗ nhốt gia súc, gia cầm.',
                ],
            },
            {
                p: 'Các nguồn ghi độ cao của sàn khác nhau. Một nghiên cứu kiến trúc đo được khoảng 1,5 - 2 m so với mặt đất, trong khi bài báo khác nêu 2,5 - 3 m. Độ cao thật tùy vào vùng, thời kỳ và điều kiện của gia chủ.',
            },
            {
                h: 'Vật liệu của rừng',
            },
            {
                p: 'Nhà được làm từ những gì có sẵn quanh bản. Cột và kèo chính bằng gỗ tốt như lim. Phần còn lại dùng tre, nứa, bương. Mái lợp cỏ gianh, lá gồi hoặc cỏ voi. Dây rừng và lạt giang dùng để buộc. Cột có thể chôn sâu gần một mét, hoặc kê trên đá để tránh mối mọt.',
            },
            {
                h: 'Cột thiêng, bếp lửa và bàn thờ',
            },
            {
                p: 'Khi dựng nhà, cột gốc luôn được dựng đầu tiên vì được coi là cột thiêng. Bàn thờ tổ tiên đặt gần cột này. Theo tập quán, chỉ con trai trưởng của dòng họ mới lập bàn thờ.',
            },
            {
                p: 'Bếp là một khung gỗ đổ đất dày khoảng 20 cm đặt ngay trên sàn. Phía trên có gác bếp để sấy ngô, lúa và thịt.',
            },
            {
                h: 'Hướng nhà và thế đất',
            },
            {
                p: 'Bản Mường truyền thống thường có từ khoảng 20 nóc nhà, gồm bốn đến năm dòng họ. Nhà dựa lưng vào sườn đồi thoải, mặt nhìn ra ruộng. Người Mường hay chọn hướng Đông Nam, Tây Nam hoặc Đông Bắc và tránh hướng Tây Bắc.',
            },
            {
                h: 'Nhà lang và nhà dân',
            },
            {
                p: 'Trước đây, nhà của tầng lớp lang, tức người cai quản mường, khác hẳn nhà dân. Khuôn viên nhà lang có thể rộng tới một hecta, gồm nhà chính năm gian và nhiều nhà phụ để nấu nướng, giã gạo, chứa thóc. Nhà dân thường chỉ có một ngôi nhà chính.',
            },
            {
                h: 'Nhà sàn hôm nay',
            },
            {
                p: 'Nhiều nhà mới dùng bê tông, khung sắt và mái tôn. Có nhà bỏ bếp khỏi sàn chính, có nhà xây hai, ba tầng. Tác giả nghiên cứu kiến trúc đề xuất giữ lại ít nhất bếp và bàn thờ, cùng vách tre và sàn gỗ, vì đó là phần làm nên hồn của ngôi nhà.',
            },
            {
                references: [
                    {
                        title: 'Đặc điểm tổ chức không gian kiến trúc nhà ở truyền thống dân tộc Mường vùng Tây Bắc',
                        url: 'https://vjol.info.vn/VIENKIENTRUCVN/en/article/download/73592/62462/179217',
                        locator: 'Nguyễn Ngọc Hương, Kiến trúc Việt Nam, số 241 (2022)',
                    },
                    {
                        title: 'Nhà sàn của người Mường',
                        url: 'https://daidoanket.vn/nha-san-cua-nguoi-muong-10203003.html',
                        locator: 'Khôi Nguyên, Báo Đại Đoàn Kết, 12/09/2021',
                    },
                    {
                        title: 'Độc đáo ẩm thực xứ Mường',
                        url: 'https://daidoanket.vn/doc-dao-am-thuc-xu-muong-10280796.html',
                        locator: 'Lục Quế Anh, Tinh hoa Việt, Báo Đại Đoàn Kết, 26/05/2024',
                    },
                    {
                        title: 'Mường Bi, nơi hội tụ bản sắc văn hóa Mường',
                        url: 'https://thanhtra.com.vn/van-hoa-the-thao-BE2162E3A/muong-bi-tan-lac-hoa-binh-noi-hoi-tu-toa-sang-ban-sac-van-hoa-muong-F8513D38.html',
                        locator: 'Báo Thanh tra',
                    },
                ],
            },
        ],
        minutes: 3,
        draft: false,
    },
    {
        id: 'hoa-van-cap-vay-muong',
        category: 'Văn hóa',
        cover: 'cap-vay',
        title: 'Ý nghĩa hoa văn trên trang phục phụ nữ Mường',
        excerpt: 'Bộ trang phục chủ yếu là đen và trắng, nhưng mọi sắc màu dồn vào một dải vải: chiếc cạp váy.',
        body: [
            {
                p: 'Nhìn từ xa, trang phục phụ nữ Mường khá giản dị, chủ yếu hai màu đen và trắng. Váy đen dài, mặc cao tới ngực. Khăn đội đầu màu trắng, thường được hiểu là biểu tượng của sự tinh khiết, thanh cao. Đến gần mới thấy điểm sáng nhất: dải hoa văn rực rỡ quấn quanh thân trên của váy, gọi là cạp váy.',
            },
            {
                h: 'Ba phần của cạp váy',
            },
            {
                p: 'Cạp váy gồm ba dải được dệt riêng rồi nối lại. Tính từ trên xuống là rang trên, rang dưới và cao.',
            },
            {
                table: {
                    caption: 'Cấu tạo cạp váy',
                    head: ['Phần', 'Hoa văn'],
                    rows: [
                        ['Rang trên', 'Hình học: các ô chéo lồng vào nhau, thể hiện những dạng khác nhau của mặt trời'],
                        ['Rang dưới', 'Con vật và cây cỏ xen với hình học, là phần quan trọng nhất'],
                        ['Cao', 'Các đường sọc vàng, xanh, đỏ xen kẽ, ít hoa văn'],
                    ],
                },
            },
            {
                h: 'Con vật và cây hoa nói điều gì?',
            },
            {
                p: 'Theo bài viết của Báo Phú Thọ, một số họa tiết được hiểu như sau.',
            },
            {
                list: [
                    'Rồng, phượng: sức mạnh và sự quyền quý. Trước đây thường chỉ người nhà lang dùng. Rồng còn gắn với nước.',
                    'Chim: sự quan tâm và tôn kính.',
                    'Hươu: tình bạn và lòng nhân ái.',
                    'Hoa bông tlăng: tình nghĩa vợ chồng.',
                    'Hoa sim: sự thủy chung.',
                    'Hoa bưởi trắng: sự trong trắng của người con gái.',
                ],
            },
            {
                p: 'Những cách hiểu này được truyền trong cộng đồng và có thể khác nhau giữa các vùng. Nên xem đây là một cách giải thích, không phải bảng mã cố định cho mọi chiếc váy.',
            },
            {
                h: 'Gợi nhớ trống đồng',
            },
            {
                p: 'Theo cán bộ văn hóa ở địa phương, hoa văn cạp váy có mối liên hệ với hoa văn trên trống đồng Đông Sơn. Nhà dân tộc học Từ Chi, người dành nhiều năm nghiên cứu cạp váy Mường, từng ví cạp váy như tượng, như tranh.',
            },
            {
                h: 'Dệt một cạp váy',
            },
            {
                p: 'Công việc có bốn bước: mắc sợi, cuốn vào trục, nhặt hoa văn và dệt hoa văn. Khâu nhặt hoa văn khó nhất, vì mỗi họa tiết cần một bộ que riêng để nâng sợi. Một cạp váy cầu kỳ có thể cần 40 - 50 que như vậy.',
            },
            {
                p: 'Màu nhuộm xưa lấy từ cây cỏ. Màu đỏ nấu từ cây phang, thêm cánh kiến cho đậm và bền. Màu vàng lấy từ nghệ hoặc một số cây rừng.',
            },
            {
                h: 'Nghề truyền từ mẹ sang con',
            },
            {
                p: 'Ngày trước, bé gái học kéo sợi, dệt vải từ năm, sáu tuổi và học tạo hoa văn cạp váy khi lên chín, mười. Nay người biết dệt chủ yếu đã lớn tuổi, và vải công nghiệp thay dần vải dệt tay. Nghệ thuật tạo hoa văn cạp váy đã được đưa vào Danh mục di sản văn hóa phi vật thể quốc gia, và một số hợp tác xã vẫn duy trì khung dệt.',
            },
            {
                references: [
                    {
                        title: 'Độc đáo nghệ thuật tạo hoa văn cạp váy của người Mường',
                        url: 'https://baolaocai.vn/doc-dao-nghe-thuat-tao-hoa-van-cap-vay-cua-nguoi-muong-post649169.html',
                        locator: 'Báo Lào Cai, dẫn Báo Phú Thọ, 19/07/2025',
                    },
                    {
                        title: 'Nét đẹp phụ nữ Mường qua trang phục truyền thống',
                        url: 'https://baovanhoa.vn/dan-toc-ton-giao/net-dep-phu-nu-muong-qua-trang-phuc-truyen-thong-183818.html',
                        locator: 'Báo Văn Hóa',
                    },
                    {
                        title: 'Dưới chân núi Mụ',
                        url: 'https://daidoanket.vn/duoi-chan-nui-mu-10269101.html',
                        locator: 'Tinh hoa Việt, Báo Đại Đoàn Kết',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
    {
        id: 'cong-chieng-muong',
        category: 'Văn hóa',
        cover: 'cong-chieng',
        title: 'Văn hóa cồng chiêng trong đời sống người Mường',
        excerpt: 'Mười hai chiếc chiêng ứng với mười hai tháng, và những phường bùa mang tiếng chiêng đi chúc Tết từng nhà.',
        body: [
            {
                p: 'Với người Mường, chiêng không chỉ là nhạc cụ. Nó là tài sản của gia đình và của bản mường, là vật quý, và là phương tiện để con người nói chuyện với thần linh. Tiếng chiêng có mặt từ ngày Tết, lễ hội đến những nghi lễ quan trọng của đời người.',
            },
            {
                h: 'Một bộ mười hai chiếc',
            },
            {
                p: 'Một bộ chiêng Mường đầy đủ thường có 12 chiếc, được hiểu là tượng trưng cho 12 tháng trong năm. Có nơi dùng bộ từ 10 đến 12 chiếc. Chiêng Mường đều có núm ở giữa, to nhỏ khác nhau nên tiếng cao thấp khác nhau. Dùi làm bằng gỗ cứng, dài ngắn tùy từng chiếc.',
            },
            {
                p: 'Nghệ nhân ở Tân Lạc chia bộ 12 chiếc thành ba nhóm: chiêng dàm, chiêng bồng và chiêng tlé. Ở Thanh Hóa, tên gọi có khác. Chiếc nhỏ nhất là cồng cái, tiếng cao và vang xa, giữ vai trò dẫn dắt. Chiếc lớn nhất là cồng khầm, tiếng trầm sâu, gợi sự no đủ.',
            },
            {
                h: 'Sắc bùa: tiếng chiêng đi chúc Tết',
            },
            {
                p: 'Sắc bùa, có nơi gọi là xéc bùa, nghĩa là “xách cồng”. Vào dịp Tết, những người biết hát và biết đánh chiêng lập thành phường bùa đi từng nhà chúc năm mới. Phường ở Thanh Hóa thường từ 12 người trở lên, ứng với bộ 12 chiếc. Phường ở Hòa Bình có khi 15 đến 30 người.',
            },
            {
                p: 'Đứng đầu là ông trùm, người thuộc các bài chiêng và giỏi hát đối đáp. Cuộc chúc Tết đi theo trình tự.',
            },
            {
                list: [
                    'Trên đường đi, phường đánh bài “Đi đường”.',
                    'Đến sân, phường đánh bài “Bông trắng, bông vàng”.',
                    'Lời hát lần lượt xin mở cổng, chúc mừng rồi xin lên nhà.',
                    'Khi được mời lên, phường đánh bài chúc phúc, còn gọi là “Dâng oản”.',
                    'Chủ nhà mời rượu cần, biếu bánh và gạo để cảm ơn.',
                ],
            },
            {
                p: 'Lời hát dựa trên dân ca Mường nhưng được ứng tác theo từng nhà, nên không buổi nào giống buổi nào.',
            },
            {
                h: 'Từ sân nhà đến lễ hội lớn',
            },
            {
                p: 'Chiêng cũng là linh hồn của lễ hội Khai hạ đầu xuân. Năm 2024, 500 nghệ nhân cùng trình tấu tại xã Phong Phú, Tân Lạc. Trước khi hòa tấu có nghi thức dấng chiêng, tức là diễn xướng để gọi hồn chiêng.',
            },
            {
                h: 'Được công nhận và đang được truyền dạy',
            },
            {
                p: 'Năm 2016, nghệ thuật chiêng Mường ở Hòa Bình được đưa vào danh mục Di sản văn hóa phi vật thể quốc gia. Danh hiệu không tự giữ được tiếng chiêng. Theo người làm văn hóa ở địa phương, nhiều bạn trẻ chỉ biết chiêng qua lời kể hoặc truyền hình.',
            },
            {
                p: 'Các lớp truyền dạy vì thế được mở ở Tân Lạc trong những năm gần đây. Tại đó, nghệ nhân dạy tên gọi, ý nghĩa của từng chiếc và cách đánh từng bài cho thanh niên, học sinh.',
            },
            {
                references: [
                    {
                        title: 'Để chiêng Mường ngân cao, bay xa',
                        url: 'https://baovanhoa.vn/dan-toc-ton-giao/de-chieng-muong-ngan-cao-bay-xa-119675.html',
                        locator: 'Nam Hưng, Thu Hằng, Báo Văn Hóa, 25/01/2025',
                    },
                    {
                        title: 'Sắc xuân đất Mường xứ Thanh',
                        url: 'https://baovanhoa.vn/dan-toc-ton-giao/sac-xuan-dat-muong-xu-thanh-190663.html',
                        locator: 'Báo Văn Hóa',
                    },
                    {
                        title: 'Cồng chiêng, đặc trưng văn hóa Mường',
                        url: 'https://baomoi.com/cong-chieng-dac-trung-van-hoa-muong-c33975167.epi',
                        locator: 'Báo Mới',
                    },
                    {
                        title: 'Lễ hội Khai hạ dân tộc Mường tỉnh Hòa Bình năm 2024',
                        url: 'https://thanhtra.com.vn/le-hoi-CC6498A33/le-hoi-khai-ha-dan-toc-muong-tinh-hoa-binh-nam-2024-9A7AF064.html',
                        locator: 'Hồng Bài, Báo Thanh tra, 17/02/2024',
                    },
                    {
                        title: 'Đặc sắc Lễ hội Khai hạ dân tộc Mường tỉnh Hòa Bình',
                        url: 'https://nhandan.vn/ocop/dac-sac-le-hoi-khai-ha-dan-toc-muong-tinh-hoa-binh-post736440.html',
                        locator: 'Báo Nhân Dân',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
    {
        id: 'mon-an-nguoi-muong',
        category: 'Văn hóa',
        cover: 'co-la',
        title: 'Những món ăn đặc trưng của người Mường',
        excerpt: 'Mâm cỗ bày trên lá chuối, rau rừng đồ trong chõ gỗ, chả cuốn lá bưởi. Hương vị xứ Mường bắt đầu từ rừng và vườn.',
        body: [
            {
                p: 'Bếp Mường dùng những gì có quanh nhà: rau hái trong rừng, cá dưới suối, lợn gà thả đồi, gạo nếp trên nương. Cách nấu ưa đồ, tức là hấp cách thủy trong chõ, nướng trên than và gói lá. Gia vị đặc trưng là hạt dổi, và có nơi dùng thêm hạt sẻng, mắc khén.',
            },
            {
                h: 'Mâm cỗ lá',
            },
            {
                p: 'Món nổi tiếng nhất không phải một món mà là cả một mâm. Cỗ lá xuất hiện trong đám cưới, đám tang, Tết và lễ mừng nhà mới. Mâm được lót lá chuối, thức ăn bày thẳng lên lá.',
            },
            {
                p: 'Một mâm cỗ lá nên có ít nhất bảy món, tùy quy mô bữa tiệc. Phần không thể thiếu là cỗ ngọn, gồm gan, tim và dạ dày lợn luộc thái lát. Đi cùng là thịt luộc, chả cuốn lá bưởi, thịt nướng lá chuối, gà đồ măng chua, rau đồ và canh loóng chuối.',
            },
            {
                p: 'Lá lót mâm tốt nhất là lá chuối rừng. Nếu không có, người ta dùng lá chuối khác nhưng tránh lá chuối thơm, vì nhựa chát làm hỏng vị món ăn. Ngọn lá hướng ra ngoài trong dịp vui và hướng vào trong khi có tang.',
            },
            {
                h: 'Rau đồ',
            },
            {
                p: 'Rau đồ trộn nhiều loại rau rừng, như rau đắng, lá đốm, quả vả non, mã đề và hoa đu đủ đực. Tất cả thái nhỏ, cho vào chõ gỗ đồ chín. Món ăn có đủ vị đắng, chát, ngọt và hơi cay.',
            },
            {
                h: 'Chả cuốn lá bưởi',
            },
            {
                p: 'Thịt ba chỉ ướp hạt dổi, hành, tỏi rồi cuốn trong lá bưởi, kẹp vào phên tre và nướng than. Người làm chọn lá bưởi ta hoặc bưởi chua, không dùng bưởi lai. Món này ngon nhất vào mùa xuân, khi lá vừa độ non.',
            },
            {
                h: 'Cơm lam',
            },
            {
                p: 'Gạo nếp nương cho vào ống tre hoặc nứa non rồi nướng trên than. Người đi nương, đi rừng xưa kia mang theo vì ống vừa là nồi vừa là hộp đựng. Vùng Mường Động ở Kim Bôi được khen là có cơm lam ngon.',
            },
            {
                h: 'Thịt chua',
            },
            {
                p: 'Thịt chua ban đầu là cách giữ thịt được lâu. Thịt trộn muối, hạt dổi và thính, thường làm từ ngô hoặc đỗ tương rang, có khi từ gạo, rồi ủ cho lên men.',
            },
            {
                h: 'Mỗi vùng một đặc sản',
            },
            {
                list: [
                    'Lương Sơn có thịt trâu nấu lá lồm.',
                    'Kim Bôi, Lạc Thủy có gà thả đồi.',
                    'Lạc Sơn, tức Mường Vang, nổi tiếng với rượu cần.',
                    'Vùng sông Đà có cá lăng, cá chép, cá tầm.',
                ],
            },
            {
                h: 'Ăn uống và phép tắc',
            },
            {
                p: 'Thứ tự bày cũng có ý nghĩa: lòng, tim, gan đặt trước, rồi đến thịt luộc, cuối cùng là thịt nướng. Trong nhà sàn, người cao tuổi ngồi phía cửa sổ, người trẻ ngồi lần lượt theo tuổi. Bữa cỗ vì vậy vừa là bữa ăn, vừa là lúc cả nhà thực hành sự kính trên nhường dưới.',
            },
            {
                references: [
                    {
                        title: 'Độc đáo ẩm thực xứ Mường',
                        url: 'https://daidoanket.vn/doc-dao-am-thuc-xu-muong-10280796.html',
                        locator: 'Lục Quế Anh, Tinh hoa Việt, Báo Đại Đoàn Kết, 26/05/2024',
                    },
                    {
                        title: 'Cỗ lá, the food tray that demonstrates Mường ethnic culture in Hòa Bình',
                        url: 'https://vietnamnet.vn/en/co-la-the-food-tray-that-demonstrates-muong-ethnic-culture-in-hoa-binh-2085751.html',
                        locator: 'Việt Nam News, đăng lại trên VietNamNet Global, 29/11/2022',
                    },
                    {
                        title: 'Món ngon xứ Mường',
                        url: 'https://daidoanket.vn/mon-ngon-xu-muong-10149968.html',
                        locator: 'Báo Đại Đoàn Kết',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
    {
        id: 'le-hoi-phong-tuc-muong',
        category: 'Văn hóa',
        cover: 'khai-ha',
        title: 'Phong tục và lễ hội truyền thống của người Mường',
        excerpt: 'Từ đêm giao thừa đi gọi vía trâu đến ngày Khai hạ mở đầu mùa vụ, lịch lễ của người Mường gắn chặt với ruộng đồng.',
        body: [
            {
                p: 'Người Mường sống bằng ruộng nước trong thung lũng. Lễ hội và phong tục của họ vì thế xoay quanh mùa vụ: cảm ơn những gì giúp con người làm ra hạt lúa, rồi xin phép thần linh trước khi bắt đầu một vòng mới.',
            },
            {
                h: 'Tết: cảm ơn con trâu, cái cày',
            },
            {
                p: 'Ở Cao Răm, đêm giao thừa có tục gọi vía trâu. Trẻ con cầm đuốc, gõ mõ đi quanh ngõ rồi giả vờ đếm trâu, đếm xong thì nói trâu nhà mình đã đủ. Người ta còn treo bánh ống lên cày, bừa, đòn gánh để mời những “người bạn” ấy về ăn Tết cùng gia đình.',
            },
            {
                h: 'Khai hạ: lễ hội lớn nhất đầu xuân',
            },
            {
                p: 'Khai hạ còn được gọi là lễ xuống đồng hay lễ mở cửa rừng. Hai tên gọi ấy nói rõ ý nghĩa của ngày hội: mở đầu việc ruộng, việc rừng trong năm. Ở Mường Bi, hội diễn ra vào mùng 7, mùng 8 tháng Giêng. Mỗi vùng có thời gian và địa điểm riêng, thường gắn với vị thần có công lập đất, lập mường của nơi đó.',
            },
            {
                p: 'Lễ hội Mường Bi từng có thời gian gần như mai một và được phục dựng từ năm 2000. Những năm gần đây, hội được tổ chức ở quy mô tỉnh, với sự tham gia của cả bốn mường Bi, Vang, Thàng, Động.',
            },
            {
                h: 'Những vị thần được tưởng nhớ',
            },
            {
                list: [
                    'Quốc Mẫu Hoàng Bà, được coi là mẹ của Đức Thánh Tản, người dạy dân cách làm ruộng, cách ăn ở.',
                    'Tản Viên Sơn Thánh, vị thần quen thuộc trong tín ngưỡng của cả người Mường và người Việt.',
                    'Ải Lý và Ải Lo, hai vị thần dạy dân đào mương dẫn nước.',
                ],
            },
            {
                p: 'Đáng chú ý là công lao của các vị thần đều gắn với việc rất cụ thể: cày cấy, dẫn nước, giữ yên bản mường.',
            },
            {
                h: 'Phần lễ và phần hội',
            },
            {
                p: 'Phần lễ có cúng thổ công, thổ địa, lễ Thành hoàng và rước kiệu Quốc Mẫu. Sau đó là nghi thức xuống đồng, cày những đường cày đầu tiên của năm.',
            },
            {
                p: 'Phần hội có tiếng chiêng của hàng trăm nghệ nhân, thi trang phục, bắn nỏ, kéo co, đẩy gậy, ném còn, đánh mảng, đi cà kheo. Các trại văn hóa bày mâm cỗ, dệt thổ cẩm và làm bánh cho khách xem.',
            },
            {
                h: 'Không chỉ có ở Hòa Bình',
            },
            {
                p: 'Người Mường ở Liên Sơn, nay thuộc tỉnh Lào Cai, cũng tổ chức Khai hạ vào mùng 7 tháng Giêng. Ông mo cúng mời thần linh và tổ tiên, cầu mùa màng tươi tốt và gia đình mạnh khỏe. Cùng một lễ, mỗi nơi giữ một nét riêng.',
            },
            {
                h: 'Di sản của cộng đồng',
            },
            {
                p: 'Lễ hội Khai hạ của người Mường Hòa Bình đã được công nhận là Di sản văn hóa phi vật thể quốc gia. Theo Báo Nhân Dân, đây là di sản thứ tư của tỉnh Hòa Bình được công nhận ở cấp quốc gia.',
            },
            {
                references: [
                    {
                        title: 'Lễ hội Khai hạ dân tộc Mường tỉnh Hòa Bình năm 2024',
                        url: 'https://thanhtra.com.vn/le-hoi-CC6498A33/le-hoi-khai-ha-dan-toc-muong-tinh-hoa-binh-nam-2024-9A7AF064.html',
                        locator: 'Hồng Bài, Báo Thanh tra, 17/02/2024',
                    },
                    {
                        title: 'Khai hội Mường Bi, Tân Lạc',
                        url: 'https://thuonghieucongluan.com.vn/khai-hoi-muong-bi-tan-lac-a70428.html',
                        locator: 'Thương hiệu và Công luận',
                    },
                    {
                        title: 'Đặc sắc Lễ hội Khai hạ dân tộc Mường tỉnh Hòa Bình',
                        url: 'https://nhandan.vn/ocop/dac-sac-le-hoi-khai-ha-dan-toc-muong-tinh-hoa-binh-post736440.html',
                        locator: 'Báo Nhân Dân',
                    },
                    {
                        title: 'Giữ gìn lễ hội Khai hạ của người Mường ở Liên Sơn',
                        url: 'https://baolaocai.vn/giu-gin-le-hoi-khai-ha-cua-nguoi-muong-o-lien-son-post894309.html',
                        locator: 'Báo Lào Cai',
                    },
                    {
                        title: 'Tết của người Mường',
                        url: 'https://vnexpress.net/tet-cua-nguoi-muong-2216542.html',
                        locator: 'VnExpress',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
    {
        id: 'mo-muong',
        category: 'Văn hóa',
        cover: 'mo-muong',
        title: 'Mo Mường: kho sử thi truyền bằng lời',
        excerpt: 'Hàng chục nghìn câu thơ được giữ trong trí nhớ của thầy mo. Mo Mường vừa là nghi lễ, vừa là pho sử của cả một cộng đồng.',
        body: [
            {
                p: 'Người Mường có câu nói rằng không có mo thì không có người Mường. Mo là hình thức diễn xướng dân gian được thực hành trong các nghi lễ. Người đọc mo gọi là thầy mo, hay ông mo. Lời mo kể về nguồn gốc trời đất, về tổ tiên, và dặn người sống cách ăn ở với nhau.',
            },
            {
                h: 'Mo có mặt khi nào?',
            },
            {
                p: 'Nhiều người chỉ biết mo trong tang lễ, nhưng phạm vi rộng hơn thế. Một khảo sát ở Hòa Bình ghi nhận 23 nghi lễ có sử dụng mo. Trong lễ Khai hạ đầu năm, thầy mo cũng là người thay mặt dân bản khấn mời thần linh và tổ tiên.',
            },
            {
                h: 'Đẻ đất, đẻ nước',
            },
            {
                p: 'Phần được biết đến nhiều nhất của mo là sử thi “Đẻ đất, đẻ nước”, kể chuyện vũ trụ, muôn vật và con người ra đời. Cùng với đó là những truyện thơ cổ như Út Lót - Hồ Liêu và Nàng Nga - Hai Mối.',
            },
            {
                h: 'Dài đến mức nào?',
            },
            {
                p: 'Mo vốn truyền miệng nên độ dài mỗi bản khác nhau tùy vùng và tùy thầy. Ở Hòa Bình có ba bản lớn đã được sưu tầm và xuất bản.',
            },
            {
                table: {
                    caption: 'Ba bản mo lớn đã xuất bản',
                    head: ['Bản', 'Quy mô'],
                    rows: [
                        ['Bùi Thiện sưu tầm', 'Hơn 44.000 câu, 115 roóng; diễn xướng trọn vẹn cần 23 ngày liên tục'],
                        ['Bùi Văn Nợi, bộ ba tập', 'Hơn 22.000 câu'],
                        ['Ủy ban nhân dân tỉnh Hòa Bình, 2010', 'Hơn 22.500 câu'],
                    ],
                },
            },
            {
                p: 'Để dễ hình dung, Truyện Kiều có 3.254 câu. Bản dài nhất trong bảng gấp khoảng mười ba lần.',
            },
            {
                h: 'Người giữ mo',
            },
            {
                p: 'Nghề mo thường nối trong dòng họ. Nghệ nhân ưu tú Bùi Văn Lựng ở Mường Bi thuộc một dòng họ có bảy đời làm mo. Ông thuộc hàng nghìn câu mo và hiểu lớp nghĩa văn hóa ẩn phía sau.',
            },
            {
                p: 'Thầy mo vì vậy là người giữ ký ức của cộng đồng. Khi một thầy mo qua đời mà không có người nối, những câu chỉ ông thuộc cũng mất theo.',
            },
            {
                h: 'Mo và tiếng Mường',
            },
            {
                p: 'Lời mo còn lưu nhiều từ cổ. Tài liệu giới thiệu cuốn Từ điển Mường - Việt do Nguyễn Văn Khang chủ biên cho biết có những từ tiếng Mường cổ nay chỉ còn thấy trong mo. Với người nghiên cứu ngôn ngữ, mo là kho tư liệu khó thay thế.',
            },
            {
                h: 'Từ bản mường đến di sản quốc gia',
            },
            {
                p: 'Ngày 19/01/2016, Mo Mường được đưa vào danh mục Di sản văn hóa phi vật thể quốc gia. Việc ghi chép giúp lời mo không mất đi, nhưng một bản in chỉ giữ được chữ. Giọng đọc, nhịp ngắt, đạo cụ và không khí của buổi lễ chỉ sống khi còn người thực hành.',
            },
            {
                references: [
                    {
                        title: 'Hòa Bình bảo tồn và phát huy chữ dân tộc Mường',
                        url: 'https://baophapluat.vn/hoa-binh-bao-ton-va-phat-huy-chu-dan-toc-muong-niem-tu-hao-cua-dong-bao-mol-post414067.html',
                        locator: 'Bùi Lan, Báo Pháp luật Việt Nam, 23/09/2021',
                    },
                    {
                        title: 'Nghệ nhân ưu tú Bùi Văn Lựng lặng lẽ giữ hồn Mo Mường',
                        url: 'https://baovanhoa.vn/van-hoa/phu-tho-nghe-nhan-uu-tu-bui-van-lung-lang-le-giu-hon-mo-muong-208878.html',
                        locator: 'Báo Văn Hóa',
                    },
                    {
                        title: 'Giữ gìn lễ hội Khai hạ của người Mường ở Liên Sơn',
                        url: 'https://baolaocai.vn/giu-gin-le-hoi-khai-ha-cua-nguoi-muong-o-lien-son-post894309.html',
                        locator: 'Báo Lào Cai',
                    },
                    {
                        title: 'Giới thiệu Từ điển Mường - Việt (Nguyễn Văn Khang chủ biên)',
                        locator: 'Thư viện số tỉnh Quảng Ninh, thuvienso.thuvienquangninh.org.vn',
                    },
                ],
            },
        ],
        minutes: 2,
        draft: false,
    },
];
