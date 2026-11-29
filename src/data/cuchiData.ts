import {
  Article,
  LocationPoint,
  MediaItem,
  TeamMember,
  VerificationSource,
  HistoricalEvent
} from "../types";

export const OFFICIAL_SOURCES: VerificationSource[] = [
  {
    id: "src-1",
    name: "C?ng thông tin di?n t? UBND Huy?n An Nhon Tây",
    organization: "?y ban Nhân dân Huy?n An Nhon Tây, TP. H? Chí Minh",
    url: "https://cuchi.hochiminhcity.gov.vn",
    publishDate: "2026-01-15",
    verifiedDate: "2026-10-18",
    supportedFacts: [
      "Thông tin don v? hành chính, d?a gi?i, dân s? và co c?u kinh t? d?a phuong",
      "Ð?nh hu?ng phát tri?n du l?ch sinh thái nông nghi?p và làng ngh? truy?n th?ng",
    ],
  },
  {
    id: "src-2",
    name: "Khu Di tích L?ch s? Ð?a d?o An Nhon Tây",
    organization: "Ban Qu?n lý Di tích L?ch s? Ð?a d?o An Nhon Tây",
    url: "http://diadaocuchi.com.vn",
    publishDate: "2023-12-10",
    verifiedDate: "2026-10-19",
    supportedFacts: [
      "T?ng chi?u dài h? th?ng d?a d?o hon 250km du?c dào trong kháng chi?n ch?ng M? và ch?ng Pháp",
      "C?u trúc 3 t?ng d?a d?o ch?u du?c bom pháo và h? th?ng b?p Hoàng C?m không khói",
      "Khu Ð?n Tu?ng ni?m Li?t si B?n Du?c kh?c tên 44.752 li?t si hy sinh vì T? qu?c",
    ],
  },
  {
    id: "src-3",
    name: "S? Du l?ch Thành ph? H? Chí Minh",
    organization: "Trung tâm Xúc ti?n Du l?ch TP.HCM (Visit HCMC)",
    url: "https://visithcmc.vn",
    publishDate: "2026-03-20",
    verifiedDate: "2026-10-19",
    supportedFacts: [
      "Hành trình du l?ch du?ng sông Sài Gòn di An Nhon Tây",
      "Làng ngh? Bánh tráng Phú Hòa Ðông và dan lát mây tre Thái M?",
      "Ð?c s?n ?m th?c Bò to An Nhon Tây và c? mì lu?c ch?m mu?i mè",
    ],
  },
  {
    id: "src-4",
    name: "C?c Di s?n Van hóa Vi?t Nam",
    organization: "B? Van hóa, Th? thao và Du l?ch",
    url: "http://dsvh.gov.vn",
    publishDate: "2015-12-23",
    verifiedDate: "2026-10-15",
    supportedFacts: [
      "Ð?a d?o An Nhon Tây du?c x?p h?ng Di tích Qu?c gia Ð?c bi?t theo Quy?t d?nh s? 2367/QÐ-TTg ngày 23/12/2015",
    ],
  },
  {
    id: "src-5",
    name: "C?ng thông tin tra c?u b?n d? don v? hành chính sau sáp nh?p 2025",
    organization: "Nhà xu?t b?n Tài nguyên - Môi tru?ng và B?n d? Vi?t Nam (NARENCA) & Qu?c h?i",
    url: "https://sapnhap.bando.com.vn",
    publishDate: "2025-07-01",
    verifiedDate: "2026-11-04",
    supportedFacts: [
      "B?n d? hành chính Vi?t Nam theo Ngh? quy?t s? 202/2025/QH15 v?i 34 don v? hành chính c?p t?nh (28 t?nh, 6 thành ph? tr?c thu?c Trung uong)",
      "Thành ph? H? Chí Minh hình thành sau s?p x?p m? r?ng t? TP.HCM, Bình Duong và Bà R?a - Vung Tàu, trong dó xã An Nhon Tây b?o t?n nguyên v?n các di tích l?ch s?",
    ],
  },
];

export const INITIAL_ARTICLES: Article[] = [

  {
    "id": "art-1",
    "slug": "dia-dao-cu-chi-huyen-thoai-dat-thep",
    "title": "Ð?A Ð?O C? CHI — HUY?N THO?I TRONG LÒNG Ð?T THÉP",
    "subtitle": "K? quan quân s? dài hon 250km bi?u tu?ng cho ý chí kiên cu?ng c?a quân dân An Nhon Tây",
    "category": "history",
    "categoryName": "L?ch s? & Truy?n th?ng",
    "summary": "H? th?ng d?a d?o An Nhon Tây là m?t công trình quân s? k? vi d?c nh?t vô nh?, dài hon 250km xuyên lòng d?t v?i 3 t?ng ng?m liên hoàn, phòng h?p, b?nh xá và b?p Hoàng C?m.",
    "content": [
      "Ð?a d?o An Nhon Tây du?c hình thành trong th?i k? kháng chi?n ch?ng th?c dân Pháp, kho?ng nam 1948, ban d?u t?i hai xã Tân Phú Trung và Phu?c Vinh An. Lúc d?u, d?a d?o ch? g?m nh?ng do?n h?m ng?n, ph?c v? vi?c trú ?n và ho?t d?ng c?a l?c lu?ng cách m?ng trong vùng d?ch ki?m soát.",
      "Bu?c sang th?i k? kháng chi?n ch?ng M?, t? nam 1961, h? th?ng d?a d?o du?c m? r?ng và phát tri?n m?nh m?. Ð?n kho?ng nam 1963–1966, nhi?u do?n h?m dã du?c n?i li?n thành m?ng lu?i liên hoàn, d?c bi?t t?i các xã phía B?c An Nhon Tây. H? th?ng này tr? thành can c? chi?n d?u, trú ?n và b?o v? l?c lu?ng cách m?ng, th? hi?n s? sáng t?o, muu trí c?a quân và dân d?a phuong.",
      "Ð?a d?o có nh?ng do?n du?c xây d?ng ? nhi?u d? sâu khác nhau, v?i h? th?ng du?ng h?m, phòng trú ?n, noi h?i h?p, khu v?c sinh ho?t và các l? thông hoi du?c ng?y trang khéo léo. Nh?ng công trình này giúp quân dân An Nhon Tây duy trì ho?t d?ng trong di?u ki?n chi?n tranh ác li?t.",
      "Bên c?nh dó, b?p Hoàng C?m là m?t sáng ki?n quan tr?ng trong sinh ho?t th?i chi?n. Nh? h? th?ng d?n khói qua các du?ng rãnh, khói du?c phân tán và gi?m kh? nang b? d?i phuong phát hi?n, góp ph?n b?o d?m an toàn cho l?c lu?ng ho?t d?ng trong d?a d?o.",
      "V?i tinh th?n chi?n d?u kiên cu?ng, muu trí và sáng t?o, ngày 17/9/1967, t?i Ð?i h?i Anh hùng, Chi?n si thi dua và Dung si các l?c lu?ng vu trang nhân dân gi?i phóng toàn mi?n Nam l?n th? II, quân và dân An Nhon Tây vinh d? du?c ?y ban Trung uong M?t tr?n Dân t?c Gi?i phóng mi?n Nam Vi?t Nam tuyên duong danh hi?u “Ð?t thép thành d?ng” và t?ng thu?ng Huân chuong Thành d?ng h?ng Ba."
    ],
    "coverImage": "/test/assets/aistudio/media_articles/media1.jpg",
    "imageCaption": "C?a ng?m d?a d?o du?c ng?y trang b?ng n?p g? ph? lá khô gi?a r?ng ch?i An Nhon Tây",
    "imageCredit": "Tu li?u Khu Di tích L?ch s? Ð?a d?o An Nhon Tây",
    "author": "Tr?n Ð?c Luong (L?p 12A5)",
    "sources": [
      {
        "id": "src-2",
        "name": "Khu Di tích L?ch s? Ð?a d?o An Nhon Tây",
        "organization": "Ban Qu?n lý Di tích L?ch s? Ð?a d?o An Nhon Tây",
        "url": "http://diadaocuchi.com.vn",
        "publishDate": "2023-12-10",
        "verifiedDate": "2026-10-19",
        "supportedFacts": [
          "T?ng chi?u dài h? th?ng d?a d?o hon 250km du?c dào trong kháng chi?n ch?ng M? và ch?ng Pháp",
          "C?u trúc 3 t?ng d?a d?o ch?u du?c bom pháo và h? th?ng b?p Hoàng C?m không khói",
          "Khu Ð?n Tu?ng ni?m Li?t si B?n Du?c kh?c tên 44.752 li?t si hy sinh vì T? qu?c"
        ]
      },
      {
        "id": "src-4",
        "name": "C?c Di s?n Van hóa Vi?t Nam",
        "organization": "B? Van hóa, Th? thao và Du l?ch",
        "url": "http://dsvh.gov.vn",
        "publishDate": "2015-12-23",
        "verifiedDate": "2026-10-15",
        "supportedFacts": [
          "Ð?a d?o An Nhon Tây du?c x?p h?ng Di tích Qu?c gia Ð?c bi?t theo Quy?t d?nh s? 2367/QÐ-TTg ngày 23/12/2015"
        ]
      }
    ],
    "tags": [
      "Ð?a d?o",
      "Ð?t thép thành d?ng",
      "B?n Du?c",
      "B?n Ðình",
      "Di tích Qu?c gia d?c bi?t"
    ],
    "status": "verified",
    "updatedAt": "2026-11-17",
    "highlights": [
      "Kh?i ngu?n t? kháng chi?n ch?ng Pháp: Hình thành kho?ng nam 1948 t?i Tân Phú Trung và Phu?c Vinh An, sau dó m? r?ng m?nh m? t? nam 1961 thành m?ng lu?i liên hoàn t?i các xã phía B?c C? Chi (1963–1966).",
      "Ki?n trúc ng?m da t?ng: G?m nhi?u d? sâu v?i h? th?ng du?ng h?m, phòng h?p, phòng trú ?n, khu sinh ho?t và các l? thông hoi ng?y trang kín dáo.",
      "Sáng ki?n b?p Hoàng C?m: H? th?ng rãnh d?n khói giúp phân tán khói b?p du?i lòng d?t, gi? bí m?t và d?m b?o an toàn sinh ho?t trong th?i chi?n.",
      "Danh hi?u Ð?t Thép Thành Ð?ng: Ngày 17/9/1967, quân và dân C? Chi du?c tuyên duong danh hi?u cao quý này cùng Huân chuong Thành d?ng h?ng Ba; di tích du?c x?p h?ng Di tích Qu?c gia Ð?c bi?t (2015)."
    ]
  },
  {
    "id": "art-2",
    "slug": "den-tuong-niem-liet-si-ben-duoc",
    "title": "Ð?N B?N DU?C — KH?C GHI 44.752 ANH HÙNG LI?T SI",
    "subtitle": "Noi h?i t? linh khí thiêng liêng bên dòng sông Sài Gòn l?ch s?",
    "category": "history",
    "categoryName": "L?ch s? & Truy?n th?ng",
    "summary": "Ð?n Tu?ng ni?m Li?t si B?n Du?c là công trình van hóa - tâm linh quy mô l?n t?a l?c bên b? sông Sài Gòn, noi kh?c tên 44.752 ngu?i con uu tú dã ngã xu?ng trên chi?n tru?ng Sài Gòn - Ch? L?n - Gia Ð?nh.",
    "content": [
      "Ð?n Tu?ng ni?m Li?t si B?n Du?c là công trình van hóa, l?ch s? có ý nghia d?c bi?t, n?m t?i vùng d?t An Nhon Tây anh hùng, g?n li?n v?i truy?n th?ng d?u tranh kiên cu?ng c?a quân và dân Sài Gòn – Gia Ð?nh trong hai cu?c kháng chi?n ch?ng th?c dân Pháp và d? qu?c M?.",
      "Mang d?m nét ki?n trúc truy?n th?ng Vi?t Nam, d?n là noi tu?ng ni?m Ch? t?ch H? Chí Minh, các M? Vi?t Nam anh hùng, các anh hùng li?t si và d?ng bào, chi?n si dã hy sinh vì d?c l?p, t? do c?a T? qu?c. Trong không gian trang nghiêm c?a d?n, nh?ng tên tu?i du?c kh?c ghi trên bia dá là minh ch?ng cho s? hy sinh cao c? c?a các th? h? di tru?c.",
      "Theo thông tin c?a ?y ban M?t tr?n T? qu?c Vi?t Nam TP.HCM nam 2024, Ð?n B?n Du?c ghi danh 44.520 li?t si, trong dó có 9.322 li?t si quê ? 40 t?nh, thành khác dã chi?n d?u và hy sinh trên vùng d?t Sài Gòn – Gia Ð?nh.",
      "Ngày nay, Ð?n B?n Du?c không ch? là noi d? các th? h? tu?ng nh? và tri ân nh?ng ngu?i dã ngã xu?ng vì T? qu?c, mà còn là d?a ch? d? có giá tr? giáo d?c sâu s?c, góp ph?n b?i d?p lòng yêu nu?c, ni?m t? hào dân t?c và ý th?c trách nhi?m c?a th? h? tr? d?i v?i s? nghi?p xây d?ng, b?o v? d?t nu?c."
    ],
    "coverImage": "/test/assets/aistudio/media_articles/media2.jpg",
    "imageCaption": "Khuôn viên thanh t?nh và c?ng tam quan Ð?n Tu?ng ni?m Li?t si B?n Du?c",
    "imageCredit": "Ban Qu?n lý Di tích Ð?a d?o An Nhon Tây",
    "author": "Tr?n Ð?c Luong & Phan Khánh Linh (L?p 12A5)",
    "locationId": "loc-2",
    "sources": [
      {
        "id": "src-2",
        "name": "Khu Di tích L?ch s? Ð?a d?o An Nhon Tây",
        "organization": "Ban Qu?n lý Di tích L?ch s? Ð?a d?o An Nhon Tây",
        "url": "http://diadaocuchi.com.vn",
        "publishDate": "2023-12-10",
        "verifiedDate": "2026-10-19",
        "supportedFacts": [
          "T?ng chi?u dài h? th?ng d?a d?o hon 250km du?c dào trong kháng chi?n ch?ng M? và ch?ng Pháp",
          "C?u trúc 3 t?ng d?a d?o ch?u du?c bom pháo và h? th?ng b?p Hoàng C?m không khói",
          "Khu Ð?n Tu?ng ni?m Li?t si B?n Du?c kh?c tên 44.752 li?t si hy sinh vì T? qu?c"
        ]
      }
    ],
    "tags": [
      "Ð?n B?n Du?c",
      "Tri ân li?t si",
      "Giáo su Tr?n Van Giàu",
      "Sông Sài Gòn"
    ],
    "status": "verified",
    "updatedAt": "2026-10-18",
    "featured": true,
    "highlights": [
      "Công trình tu?ng ni?m quy mô t?i B?n Du?c: T?a l?c t?i xã An Nhon Tây bên b? sông Sài Gòn, mang ki?n trúc truy?n th?ng Vi?t Nam d? tu?ng ni?m Ch? t?ch H? Chí Minh, các M? Vi?t Nam anh hùng và li?t si.",
      "Ghi danh 44.520 li?t si: Theo s? li?u ?y ban MTTQ Vi?t Nam TP.HCM (2024), d?n kh?c tên 44.520 li?t si dã hy sinh trên chi?n tru?ng Sài Gòn – Ch? L?n – Gia Ð?nh, trong dó có 9.322 li?t si quê ? 40 t?nh, thành.",
      "Ð?a ch? d? giáo d?c truy?n th?ng: Không gian van bia trang nghiêm giúp th? h? tr? và h?c sinh tìm hi?u l?ch s? d?u tranh, b?i d?p lòng tri ân và trách nhi?m v?i quê huong."
    ]
  },
  {
    "id": "art-5",
    "slug": "cu-mi-hap-nuoc-cot-dua-mon-an-khang-chien",
    "title": "C? MÌ NU?C C?T D?A — T? MÓN AN KHÁNG CHI?N Ð?N Ð?C S?N N?C TI?NG",
    "subtitle": "Món an th?m du?m tình d?ng chí du?i h?m sâu nay là k? ni?m ng?t ngào khó quên c?a du khách",
    "category": "cuisine",
    "categoryName": "?m th?c & Ð?c s?n",
    "summary": "Trong nh?ng nam tháng gian kh? ch?ng gi?c, c? khoai mì là luong th?c chính nuôi s?ng chi?n si. Ngày nay, c? mì h?p nu?c c?t d?a ch?m mu?i mè là món quà không th? thi?u c?a An Nhon Tây.",
    "content": [
      "Trong nh?ng nam tháng kháng chi?n gian kh?, khi ngu?n luong th?c khan hi?m, khoai mì (c? mì) tr? thành ngu?n th?c ph?m quan tr?ng, góp ph?n nuôi s?ng quân và dân An Nhon Tây. Lo?i c? dân dã này g?n li?n v?i ký ?c v? nh?ng b?a an d?m b?c nhung dong d?y tinh th?n vu?t khó c?a ngu?i dân vùng d?t thép.",
      "T? nguyên li?u quen thu?c ?y, ngu?i dân dã ch? bi?n thành nhi?u món an gi?n d? nhu khoai mì lu?c ch?m mu?i mè, khoai mì h?p lá d?a hay khoai mì h?p nu?c c?t d?a. M?i cách ch? bi?n d?u làm n?i b?t v? bùi, thom và d? d?o d?c trung c?a c? mì.",
      "Ngày nay, khi tham quan d?a d?o B?n Du?c hay B?n Ðình, du khách có th? thu?ng th?c món khoai mì lu?c nóng h?i, g?i nh? nh?ng b?a an th?i kháng chi?n. Bên c?nh dó, khoai mì h?p nu?c c?t d?a cung là m?t cách thu?ng th?c h?p d?n, k?t h?p v? bùi c?a khoai mì v?i v? béo thom c?a d?a; món an có th? dùng kèm mu?i mè d? tang thêm huong v?.",
      "S? hòa quy?n gi?a v? bùi d?o c?a khoai mì, v? béo c?a nu?c c?t d?a và chút m?n thom c?a mu?i mè t?o nên nét h?p d?n m?c m?c c?a món an d?ng quê Nam B?.",
      "Không c?u k? v? nguyên li?u hay cách ch? bi?n, c? mì An Nhon Tây ngày nay không ch? là món an dân dã mà còn g?i nh?c m?t th?i gian khó, th? hi?n s?c s?ng b?n b? và tinh th?n vu?t lên gian kh? c?a quân dân vùng d?t thép."
    ],
    "coverImage": "/test/assets/aistudio/media_articles/media5.png",
    "imageCaption": "C? mì d?o bùi h?p nóng h?i ch?m mu?i mè v?ng thom n?c mui",
    "imageCredit": "Khu Di tích Ð?a d?o An Nhon Tây",
    "author": "Nguy?n Th? Qu?nh Nhu (L?p 12A5)",
    "sources": [
      {
        "id": "src-5",
        "name": "C?ng thông tin tra c?u b?n d? don v? hành chính sau sáp nh?p 2025",
        "organization": "Nhà xu?t b?n Tài nguyên - Môi tru?ng và B?n d? Vi?t Nam (NARENCA) & Qu?c h?i",
        "url": "https://sapnhap.bando.com.vn",
        "publishDate": "2025-07-01",
        "verifiedDate": "2026-11-04",
        "supportedFacts": [
          "B?n d? hành chính Vi?t Nam theo Ngh? quy?t s? 202/2025/QH15 v?i 34 don v? hành chính c?p t?nh (28 t?nh, 6 thành ph? tr?c thu?c Trung uong)",
          "Thành ph? H? Chí Minh hình thành sau s?p x?p m? r?ng t? TP.HCM, Bình Duong và Bà R?a - Vung Tàu, trong dó xã An Nhon Tây b?o t?n nguyên v?n các di tích l?ch s?"
        ]
      }
    ],
    "tags": [
      "Khoai mì",
      "?m th?c kháng chi?n",
      "Mu?i mè",
      "Nu?c c?t d?a"
    ],
    "status": "verified",
    "updatedAt": "2026-10-16",
    "featured": false,
    "highlights": [
      "Ký ?c luong th?c th?i kháng chi?n: Khoai mì (c? mì) t?ng là ngu?n luong th?c thi?t y?u nuôi s?ng quân và dân An Nhon Tây trong nh?ng nam tháng chi?n tranh gian kh?.",
      "Nguyên li?u dân dã, ch? bi?n m?c m?c: C? mì du?c lu?c ho?c h?p cùng lá d?a, nu?c c?t d?a tuoi d? làm n?i b?t d? d?o và v? bùi t? nhiên.",
      "Cách thu?ng th?c d?c trung vùng Ð?t Thép: Dùng nóng cùng mu?i mè (v?ng rang vàng) t?o s? cân b?ng gi?a v? bùi c?a khoai mì, v? béo c?a nu?c c?t d?a và v? m?n thom c?a mè.",
      "Món an g?n v?i hành trình v? ngu?n: Hi?n di?n ph? bi?n t?i khu v?c Ð?a d?o B?n Du?c và B?n Ðình nhu m?t nét ký ?c ?m th?c m?c m?c c?a ngu?i dân d?a phuong."
    ]
  },
  {
    "id": "art-7",
    "slug": "vuon-trai-cay-trung-an-ven-song-sai-gon",
    "title": "Nông Trang Xanh (Green Noen)",
    "subtitle": "Thu?ng ngo?n mi?t vu?n ven sông v?i chôm chôm, mang c?t và s?u riêng sum suê trái ng?t",
    "category": "nature",
    "categoryName": "Thiên nhiên & C?nh quan",
    "summary": "Là m?t khu du l?ch sinh thái k?t h?p mô hình s?n xu?t nông nghi?p s?ch t?i xã An Nhon Tây, TP.HCM. Ra d?i t? nam 2010 v?i quy mô r?ng l?n, noi dây du?c xây d?ng theo ý tu?ng trang tr?i c?a Nh?t B?n và Hàn Qu?c d? du khách tr?i nghi?m cu?c s?ng làm nông dân.",
    "content": [
      "Các tr?i nghi?m n?i b?t:",
      "Tr?ng và thu ho?ch n?m s?ch: Nông tr?i s? h?u h? th?ng nhà tr?ng n?m quy mô l?n v?i các lo?i nhu n?m linh chi, n?m bào ngu và n?m mèo. Du khách du?c hu?ng d?n cách cham sóc và t? tay hái n?m tuoi t?i vu?n.",
      "Cham sóc v?t nuôi & v?t s?a bò: Khu chan nuôi có bò s?a, dê, c?u và ng?a. B?n có th? cho c?u an, tr?i nghi?m v?t s?a bò tr?c ti?p và thu?ng th?c s?a tuoi ngay t?i ch?.",
      "Trò choi dân gian & dã ngo?i: Du khách có th? thuê d? bà ba d? ch?p ?nh, tham gia tát muong b?t cá, cu?i ng?a ho?c di xe di?n, xe trâu d?o quanh khuôn viên nhi?u cây xanh.",
      "Tham quan vu?n lan & rau s?ch: Khuôn viên có khu v?c tr?ng hoa phong lan Mokara, vu?n hoa theo mùa và nhà màng tr?ng dua lu?i, rau c? qu? s?ch.\n"
    ],
    "coverImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReSED6BHTzdBZ19yjg49wJZYcpOfKJjwvPgCISsj_xbg&s=10",
    "imageCaption": "Chùm chôm chôm chín m?ng ng?t l?m trong vu?n sinh thái Trung An An Nhon Tây",
    "imageCredit": "H?i Nông dân Xã Trung An, An Nhon Tây",
    "author": "Phan Khánh Linh (L?p 12A5)",
    "sources": [
      {
        "id": "src-1",
        "name": "C?ng thông tin di?n t? UBND Huy?n An Nhon Tây",
        "organization": "?y ban Nhân dân Huy?n An Nhon Tây, TP. H? Chí Minh",
        "url": "https://cuchi.hochiminhcity.gov.vn",
        "publishDate": "2026-01-15",
        "verifiedDate": "2026-10-18",
        "supportedFacts": [
          "Thông tin don v? hành chính, d?a gi?i, dân s? và co c?u kinh t? d?a phuong",
          "Ð?nh hu?ng phát tri?n du l?ch sinh thái nông nghi?p và làng ngh? truy?n th?ng"
        ]
      },
      {
        "id": "src-3",
        "name": "S? Du l?ch Thành ph? H? Chí Minh",
        "organization": "Trung tâm Xúc ti?n Du l?ch TP.HCM (Visit HCMC)",
        "url": "https://visithcmc.vn",
        "publishDate": "2026-03-20",
        "verifiedDate": "2026-10-19",
        "supportedFacts": [
          "Hành trình du l?ch du?ng sông Sài Gòn di An Nhon Tây",
          "Làng ngh? Bánh tráng Phú Hòa Ðông và dan lát mây tre Thái M?",
          "Ð?c s?n ?m th?c Bò to An Nhon Tây và c? mì lu?c ch?m mu?i mè"
        ]
      }
    ],
    "tags": [
      "Vu?n trái cây",
      "Trung An",
      "Sông Sài Gòn",
      "Mi?t vu?n Nam B?"
    ],
    "status": "verified",
    "updatedAt": "2026-11-20",
    "highlights": [
      "Mô hình nông nghi?p s?ch t? nam 2010: T?a l?c t?i xã An Nhon Tây v?i khuôn viên nhi?u cây xanh, k?t h?p s?n xu?t nông nghi?p công ngh? cao và tr?i nghi?m nông thôn.",
      "Tr?ng và thu ho?ch n?m s?ch: S? h?u h? th?ng nhà tr?ng n?m quy mô l?n v?i n?m linh chi, n?m bào ngu, n?m mèo cho phép khách tham quan tr?c ti?p tìm hi?u và hái n?m.",
      "Khu chan nuôi & nhà màng nông s?n: Có bò s?a, dê, c?u, ng?a (tr?i nghi?m v?t s?a bò, cho v?t nuôi an), cùng khu tr?ng hoa phong lan Mokara, dua lu?i và rau s?ch.",
      "Ho?t d?ng dã ngo?i dân gian: T? ch?c tát muong b?t cá, cu?i ng?a, di xe trâu ho?c xe di?n tham quan không gian sinh thái."
    ]
  },
  {
    "id": "art-8",
    "slug": "lang-nghe-dan-dat-ap-got-chang",
    "title": "LÀNG NGH? ÐAN ÐÁT TRUY?N TH?NG (?P GÓT CHÀNG)",
    "subtitle": "Làng ngh? th? công b?n d?a lâu d?i g?n li?n v?i d?i s?ng nông nghi?p m?c m?c xã An Nhon Tây",
    "category": "culture",
    "categoryName": "Van hóa & Ð?i s?ng",
    "summary": "Ngh? dan dát truy?n th?ng t?i ?p Gót Chàng, xã An Nhon Tây là di s?n th? công b?n d?a lâu d?i, noi nh?ng dôi bàn tay khéo léo c?a các ngh? nhân bi?n tre, trúc, n?a thành nh?ng v?t d?ng gia dình m?c m?c, d?m h?n quê Ð?t Thép.",
    "content": [
      "Làng ngh? dan dát truy?n th?ng ?p Gót Chàng là làng ngh? th? công b?n d?a lâu d?i g?n li?n v?i d?i s?ng nông nghi?p c?a ngu?i dân xã An Nhon Tây, TP.HCM.",
      "Ngh? du?c truy?n qua nhi?u th? h? trong các h? gia dình. Ð? b?o t?n và v?c d?y ngh? tru?c s? c?nh tranh c?a các s?n ph?m công nghi?p, d?a phuong dã thành l?p T? h?p tác dan dát ?p Gót Chàng và ?ng d?ng chuy?n d?i s? nh?m qu?ng bá s?n ph?m r?ng rãi hon.",
      "Ngu?i th? s? d?ng các lo?i cây t? nhiên s?n có t?i d?a phuong nhu tre già v?a d?, trúc, n?a. Quá trình th?c hi?n hoàn toàn th? công qua nhi?u công do?n t? m?: t? ch?n tre, ch? nan, chu?t nan cho nh?n m?n, d?u tam t?p, r?i m?i ti?n hành dan hoa van và c?p vành kiên c?.",
      "S?n ph?m d?c trung ch? y?u là các v?t d?ng ph?c v? sinh ho?t gia dình và s?n xu?t nông nghi?p truy?n th?ng nhu r?, rá, r?, nia, sàng, thúng và gi? d?ng d?.",
      "Hi?n nay, ngh? dan dát t?i ?p Gót Chàng ch? y?u do các ngh? nhân và ngu?i l?n tu?i bám tr? gi? ngh?, k?t h?p cùng các ho?t d?ng du l?ch tr?i nghi?m c?ng d?ng 'S?c màu làng quê' d? dón ti?p du khách và h?c sinh d?n tham quan, h?c t?p."
    ],
    "coverImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD6OBcmWrVXjvJ6cytyfrvFFFkCE_qdyD3239uKNUing&s=10",
    "imageCaption": "Ngh? nhân cao niên t? m? chu?t nan và dan lát s?n ph?m th? công t?i ?p Gót Chàng, xã An Nhon Tây",
    "imageCredit": "Báo Dân Vi?t & T? h?p tác dan dát ?p Gót Chàng",
    "author": "Nguy?n Tu?ng Lam (L?p 12A5)",
    "sources": [
      {
        "id": "src-1",
        "name": "C?ng thông tin di?n t? UBND Huy?n An Nhon Tây",
        "organization": "?y ban Nhân dân Huy?n An Nhon Tây, TP. H? Chí Minh",
        "url": "https://cuchi.hochiminhcity.gov.vn",
        "publishDate": "2026-01-15",
        "verifiedDate": "2026-10-18",
        "supportedFacts": [
          "Thông tin don v? hành chính, d?a gi?i, dân s? và co c?u kinh t? d?a phuong",
          "Ð?nh hu?ng phát tri?n du l?ch sinh thái nông nghi?p và làng ngh? truy?n th?ng"
        ]
      }
    ],
    "tags": [
      "Ðan dát",
      "?p Gót Chàng",
      "An Nhon Tây",
      "Làng ngh? truy?n th?ng",
      "Th? công m? ngh?"
    ],
    "status": "verified",
    "updatedAt": "2026-11-20",
    "highlights": [
      "Ngh? th? công truy?n th?ng nhi?u th? h?: Ðu?c các h? gia dình t?i ?p Gót Chàng, xã An Nhon Tây gìn gi? g?n li?n v?i d?i s?ng sinh ho?t và s?n xu?t nông nghi?p d?a phuong.",
      "Quy trình ch? tác hoàn toàn th? công: S? d?ng tre già v?a d?, trúc, n?a b?n d?a qua các công do?n t? m? t? ch?n tre, ch? nan, chu?t nan nh?n m?n d?n dan hoa van và c?p vành ch?c ch?n.",
      "S?n ph?m g?n v?i d?i s?ng nông thôn: Chuyên s?n xu?t các v?t d?ng b?n ch?c nhu r?, rá, r?, nia, sàng, thúng và gi? d?ng d?.",
      "B?o t?n g?n v?i T? h?p tác & du l?ch c?ng d?ng: Thành l?p T? h?p tác dan dát ?p Gót Chàng, ?ng d?ng chuy?n d?i s? qu?ng bá s?n ph?m và k?t h?p mô hình “S?c màu làng quê” cho h?c sinh, du khách tr?i nghi?m."
    ]
  },
  {
    "id": "art-9",
    "slug": "banh-xeo-bep-trau-an-nhon-tay",
    "title": "BÁNH XÈO B?P TR?U ",
    "subtitle": "Món ngon truy?n th?ng d?m dà phong v? d?ng quê thu?c mô hình du l?ch S?c màu làng quê",
    "category": "cuisine",
    "categoryName": "?m th?c & Ð?c s?n",
    "summary": "Bánh xèo b?p tr?u t?i xã An Nhon Tây là di?m nh?n ?m th?c d?c s?c thu?c mô hình du l?ch c?ng d?ng 'S?c màu làng quê', noi du khách v?a thu?ng th?c bánh xèo giòn r?m v?a tr?c ti?p tr?i nghi?m d?i s?ng nông thôn Nam B?.",
    "content": [
      "Bánh xèo b?p tr?u t?i xã An Nhon Tây là m?t di?m nh?n ?m th?c truy?n th?ng thu?c mô hình du l?ch c?ng d?ng An Nhon Tây - S?c màu làng quê (TP.HCM). Món an này tái hi?n không gian b?p núc mi?t vu?n Nam B? xua, noi du khách v?a du?c thu?ng th?c d?c s?n dân dã v?a tr?c ti?p tr?i nghi?m d?i s?ng nông thôn vùng d?t thép.",
      "Cách ch? bi?n th? công truy?n th?ng: Ngu?i dân d?a phuong s? d?ng lò d?t dun b?ng v? tr?u và c?i khô thay cho b?p hi?n d?i. Nhi?t lu?ng t? tro tr?u âm ?, gi? ch?o gang nóng d?u, giúp v? bánh chín vàng uom, giòn r?m t? nhiên và thoang tho?ng mùi khói b?p d?c trung.",
      "Nguyên li?u d?m ch?t vu?n nhà: B?t bánh làm t? g?o xay pha nu?c c?t d?a béo ng?y k?t h?p cùng b?t ngh? vàng óng. Ph?n nhân t?n d?ng ngu?n s?n v?t s?n có t?i d?a phuong nhu tép d?ng, th?t ba r?i, d?u xanh, giá d? ho?c mang tuoi C? Chi, an kèm r? rau r?ng và rau vu?n tuoi non hái t?i ch?.",
      "Tr?i nghi?m 't? tay d? bánh': Thay vì ch? ng?i ch? ph?c v?, du khách d?n dây có th? tr?c ti?p ng?i bên b?p l?a h?ng, t? tay tráng b?t, l?ng nghe ti?ng bánh n? 'xèo xèo' vui tai và thu?ng th?c thành qu? nóng h?i ngay khi v?a ra lò."
    ],
    "coverImage": "https://cdn2.tuoitre.vn/tcdulichtphcm/media/upload/1-2024/images/2024-01-02/b--nh-x--o-qu---nh---1-1704185989-848-width660height440.jpg",
    "imageCaption": "Ch?o bánh xèo vàng uom giòn r?m trên b?p lò tr?u truy?n th?ng t?i xã An Nhon Tây",
    "imageCredit": "T?p chí Du l?ch TP.HCM & Du l?ch c?ng d?ng S?c màu làng quê",
    "author": "Tr?n Hà Ph?ng Nhi (L?p 12A5)",
    "sources": [
      {
        "id": "src-3",
        "name": "S? Du l?ch Thành ph? H? Chí Minh",
        "organization": "Trung tâm Xúc ti?n Du l?ch TP.HCM (Visit HCMC)",
        "url": "https://visithcmc.vn",
        "publishDate": "2026-03-20",
        "verifiedDate": "2026-10-19",
        "supportedFacts": [
          "Hành trình du l?ch du?ng sông Sài Gòn di An Nhon Tây",
          "Làng ngh? Bánh tráng Phú Hòa Ðông và dan lát mây tre Thái M?",
          "Ð?c s?n ?m th?c Bò to An Nhon Tây và c? mì lu?c ch?m mu?i mè"
        ]
      }
    ],
    "tags": [
      "Bánh xèo b?p tr?u",
      "An Nhon Tây",
      "?m th?c Nam B?",
      "S?c màu làng quê",
      "Rau r?ng"
    ],
    "status": "verified",
    "updatedAt": "2026-11-20",
    "highlights": [
      "Ði?m nh?n mô hình “S?c màu làng quê”: Bánh xèo b?p tr?u tái hi?n không gian b?p núc mi?t vu?n Nam B? xua trong ho?t d?ng du l?ch c?ng d?ng t?i xã An Nhon Tây.",
      "K? thu?t dun b?ng lò d?t và v? tr?u: Nhi?t lu?ng t? tro tr?u cháy âm ? gi? ch?o gang nóng d?u, giúp v? bánh chín vàng, giòn t? nhiên và mang huong khói b?p d?c trung.",
      "Nguyên li?u b?n d?a phong phú: B?t g?o xay pha nu?c c?t d?a và b?t ngh?; nhân bánh dùng tép d?ng, th?t ba r?i, d?u xanh, giá d? ho?c mang tuoi C? Chi, an kèm rau r?ng và rau vu?n.",
      "Tr?i nghi?m t? tay d? bánh t?i b?p: Ngu?i tham gia du?c ng?i bên b?p tr?u t? tráng b?t trên ch?o gang và thu?ng th?c bánh nóng ngay khi v?a chín."
    ]
  },
  {
    "id": "art-10",
    "slug": "rach-bu-cap-net-duyen-song-nuoc-an-nhon-tay",
    "title": "R?CH BÙ C?P — NÉT DUYÊN SÔNG NU?C M?C M?C GI?A LÒNG AN NHON TÂY",
    "subtitle": "Nh?p chèo khua nh? du?i tán d?a nu?c xanh rì, m? ra không gian mi?t vu?n bình yên ven sông Sài Gòn",
    "category": "nature",
    "categoryName": "Thiên nhiên & Sinh thái",
    "summary": "R?ch Bù C?p mang v? d?p sông nu?c nguyên so, yên bình v?i h? sinh thái th?c v?t phong phú và nh?ng r?ng d?a nu?c xanh mát, là di?m d?n du l?ch sinh thái c?ng d?ng tiêu bi?u c?a xã An Nhon Tây.",
    "content": [
      "R?ch Bù C?p là nhánh r?ch t? nhiên thông ra sông Sài Gòn, n?m trên d?a bàn xã An Nhon Tây, mang v? d?p sông nu?c nguyên so, êm ? và thanh bình quanh nam.",
      "C?nh quan d?c trung noi dây là nh?ng r?ng d?a nu?c b?n d?a xanh mu?t tr?i dài hai bên b?, th?m th?c v?t phù sa trù phú và không gian thiên nhiên trong lành, m?c m?c.",
      "Du khách d?n R?ch Bù C?p có th? tr?i nghi?m các ho?t d?ng dân dã thú v? nhu chèo xu?ng ba lá lu?t nh? du?i tán d?a nu?c, câu cá thu giãn, khám phá h? sinh thái mi?t vu?n Nam B? và hòa mình vào nh?p s?ng bình d? c?a ngu?i dân quê.",
      "?m th?c mi?t vu?n t?i dây vô cùng phong phú v?i các món an d?ng quê nhu cá nu?ng trui, g?i ngó sen tôm th?t, khoai mì h?p nu?c c?t d?a và các lo?i trái cây hái t?i vu?n.",
      "R?ch Bù C?p dang tr? thành di?m d?n sinh thái c?ng d?ng h?p d?n, góp ph?n gi?i thi?u v? d?p thiên nhiên và van hóa sông nu?c c?a vùng d?t An Nhon Tây d?n b?n bè g?n xa."
    ],
    "coverImage": "https://images2.thanhnien.vn/528068263637045248/2026/2/8/82-du-lic-4-17705407568831689997757.jpg",
    "imageCaption": "Khung c?nh sông nu?c thanh bình r?p bóng d?a nu?c t?i R?ch Bù C?p, xã An Nhon Tây",
    "imageCredit": "Báo Thanh Niên & Du l?ch c?ng d?ng An Nhon Tây",
    "author": "Phan Khánh Linh (L?p 12A5)",
    "sources": [
      {
        "id": "src-1",
        "name": "C?ng thông tin di?n t? UBND Huy?n An Nhon Tây",
        "organization": "?y ban Nhân dân Huy?n An Nhon Tây, TP. H? Chí Minh",
        "url": "https://cuchi.hochiminhcity.gov.vn",
        "publishDate": "2026-01-15",
        "verifiedDate": "2026-10-18",
        "supportedFacts": [
          "Thông tin don v? hành chính, d?a gi?i, dân s? và co c?u kinh t? d?a phuong",
          "Ð?nh hu?ng phát tri?n du l?ch sinh thái nông nghi?p và làng ngh? truy?n th?ng"
        ]
      },
      {
        "id": "src-3",
        "name": "S? Du l?ch Thành ph? H? Chí Minh",
        "organization": "Trung tâm Xúc ti?n Du l?ch TP.HCM (Visit HCMC)",
        "url": "https://visithcmc.vn",
        "publishDate": "2026-03-20",
        "verifiedDate": "2026-10-19",
        "supportedFacts": [
          "Hành trình du l?ch du?ng sông Sài Gòn di An Nhon Tây",
          "Làng ngh? Bánh tráng Phú Hòa Ðông và dan lát mây tre Thái M?",
          "Ð?c s?n ?m th?c Bò to An Nhon Tây và c? mì lu?c ch?m mu?i mè"
        ]
      }
    ],
    "tags": [
      "R?ch Bù C?p",
      "An Nhon Tây",
      "D?a nu?c",
      "Du l?ch sinh thái",
      "Sông Sài Gòn"
    ],
    "status": "verified",
    "updatedAt": "2026-11-19",
    "featured": true,
    "highlights": [
      "Nhánh r?ch t? nhiên thông ra sông Sài Gòn: N?m trên d?a bàn xã An Nhon Tây, gi? du?c nét sông nu?c nguyên so, êm ? v?i th?m th?c v?t phù sa ven b?.",
      "C?nh quan r?ng d?a nu?c d?c trung: Hai bên b? r?ch ph? xanh b?i nh?ng r?ng d?a nu?c b?n d?a, t?o không gian mi?t vu?n yên bình và trong lành.",
      "Tr?i nghi?m sinh thái c?ng d?ng: Du khách có th? chèo xu?ng ba lá du?i tán d?a nu?c, câu cá thu giãn và thu?ng th?c ?m th?c d?ng quê nhu cá nu?ng trui, g?i ngó sen tôm th?t, khoai mì h?p."
    ]
  },
  {
    "id": "art-1795156177354",
    "slug": "-a-o-c-chi-b-n-nh",
    "title": "Ð?A Ð?O C? CHI B?N ÐÌNH",
    "subtitle": "",
    "category": "history",
    "categoryName": "L?ch s? & Truy?n th?ng",
    "summary": " Ð?a d?o B?n Ðình là m?t ph?n c?a h? th?ng d?a d?o C? Chi n?i ti?ng, n?m cách trung tâm thành ph? H? Chí Minh kho?ng 50km v? phía Tây B?c. Ðây là m?t trong nh?ng d?a d?o l?n nh?t và ph?c t?p nh?t trong cu?c chi?n tranh Vi?t Nam v?i di?n tích 17ha, do quân và dân C? Chi dào xây d?ng và phát tri?n t? th?i kháng chi?n ch?ng Pháp cho d?n chi?n tranh Vi?t Nam.V?i h? th?ng h?m r?ng g?n 250km, bao g?m nhi?u t?ng và ngách khác nhau.",
    "content": [
      "Ð?a d?o B?n Ðình là m?t ph?n quan tr?ng c?a h? th?ng d?a d?o C? Chi, du?c hình thành và phát tri?n trong th?i k? kháng chi?n ch?ng th?c dân Pháp t? nam 1946 d?n 1948. Ban d?u, h? th?ng này ch? là nh?ng du?ng h?m don gi?n, nhung sau dó dã du?c m? r?ng và ph?c t?p hon trong th?i k? chi?n tranh ch?ng M?, ph?c v? cho các ho?t d?ng quân s? và sinh ho?t c?a quân và dân ta.",
      " Ð?a d?o B?n Ðình không ch? là m?t h? th?ng h?m trú an toàn mà còn là noi sinh ho?t, h?c t?p và th?m chí là b?nh vi?n dã chi?n. Ðu?ng h?m còn có kh? nang ch?ng ch?u d?n pháo và xe tang nh? c?u trúc 2-3 t?ng. Ngoài ra, các l?i ra vào bí m?t và các c?a thông hoi cung du?c ng?y trang k? lu?ng. Ð?c bi?t, các do?n d?a d?o chính có th? m? r?ng ra sông Sài Gòn, giúp ngu?i dân có th? thoát hi?m sang vùng can c? B?n Cát trong tình hu?ng nguy c?p.",
      " Di tích d?a d?o B?n Ðình không ch? là ch?ng nhân cho nh?ng chi?n công vang d?i trong d?p T?t M?u Thân nam 1968 và chi?n th?ng mùa xuân nam 1975, mà còn là m?t ki?t tác ki?n trúc có giá tr? l?ch s? d?c bi?t. Ðu?c UNESCO vinh danh là Di s?n th? gi?i, di tích này không ch? giáo d?c th? h? tr? v? tinh th?n qu?t cu?ng c?a dân t?c mà còn là di?m sáng trong b?n d? di s?n van hóa toàn c?u.\n"
    ],
    "coverImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX6Jgz7Gl5I33mhk5Kxvvv02hNV9fgN_9PXm7Jn9LPWA&s=10",
    "imageCaption": "Ð?A Ð?O C? CHI B?N ÐÌNH",
    "imageCredit": "Tu li?u L?p 12A5",
    "author": "Ban Biên t?p L?p 12A5",
    "sources": [
      {
        "id": "src-1795156177354",
        "name": "C?ng thông tin UBND Huy?n An Nhon Tây",
        "organization": "UBND Huy?n An Nhon Tây",
        "url": "https://cuchi.hochiminhcity.gov.vn",
        "verifiedDate": "2026-11-20",
        "supportedFacts": [
          "D? li?u dã qua ki?m ch?ng"
        ]
      }
    ],
    "tags": [
      "An Nhon Tây"
    ],
    "status": "verified",
    "updatedAt": "2026-11-20",
    "highlights": [
      "Can c? Huy?n ?y C? Chi: Hình thành t? giai do?n 1946–1948 và m? r?ng trong kháng chi?n ch?ng M?, gi? vai trò d?u não ch? huy và trú ?n c?a l?c lu?ng cách m?ng t?i d?a phuong.",
      "C?u trúc 2–3 t?ng ch?u d?n pháo: Ðu?ng h?m k?t h?p khu sinh ho?t, h?c t?p, b?nh vi?n dã chi?n cùng h? th?ng c?a thông hoi và l?i thoát hi?m bí m?t.",
      "K?t n?i chi?n lu?c ra sông Sài Gòn: Các do?n d?a d?o chính có hu?ng m? ra sông Sài Gòn, t?o tuy?n co d?ng sang vùng can c? B?n Cát trong tình hu?ng kh?n c?p.",
      "D?u ?n l?ch s? T?t M?u Thân 1968 – 1975: Là ch?ng nhân quan tr?ng c?a qu?n th? Di tích Qu?c gia Ð?c bi?t Ð?a d?o C? Chi, ph?c v? công tác giáo d?c truy?n th?ng."
    ]
  },
  {
    "id": "art-1794922324395",
    "slug": "ngh-a-trang-li-t-s-huy-n-c-chi-gi-c-ng-ng-n-thu-gi-a-l-ng-t-th-p-",
    "title": "NGHIA TRANG LI?T SI HUY?N C? CHI — GI?C NG? NGÀN THU GI?A LÒNG \"Ð?T THÉP\"",
    "subtitle": "",
    "category": "history",
    "categoryName": "L?ch s? & Truy?n th?ng",
    "summary": "Nghia trang Li?t si huy?n C? Chi là noi an ngh? trang nghiêm c?a hàng ngàn anh hùng li?t si dã hy sinh vì d?c l?p dân t?c trên vùng d?t anh hùng. Công trình t?a l?c t?i xã An Nhon Tây, huy?n C? Chi, TP. H? Chí Minh.",
    "content": [
      "T?a l?c: M?t ti?n T?nh l? 15, xã An Nhon Tây, huy?n C? Chi, TP. H? Chí Minh",
      "T?ng di?n tích: 9,4 hecta (du?c trùng tu, m? r?ng khang trang giai do?n 2011 – 2012)",
      "Quy mô an ngh?: G?n 8.000 ph?n m? li?t si (bao g?m g?n 5.000 m? có danh tính và hon 3.000 m? chua xác d?nh thông tin)\nN?m l?ng l? bên tuy?n du?ng T?nh l? 15 l?ch s? thu?c xã An Nhon Tây, Nghia trang Li?t si huy?n C? Chi là mái nhà chung thiêng liêng c?a hàng v?n chi?n si, d?ng bào dã ngã xu?ng vì s? nghi?p gi?i phóng dân t?c. Gi?a vùng d?t C? Chi t?ng h?ng ch?u mua bom bão d?n, không gian noi dây nhu m?t kho?ng l?ng bình yên, ôm ?p gi?c ng? ngàn thu c?a nh?ng ngu?i con trung hi?u.",
      "Khác v?i các công trình d?n dài tu?ng ni?m thu?n túy, di?m nh?n xúc d?ng nh?t t?i nghia trang chính là nh?ng dãy m? ph?n th?ng t?p tr?i dài trên khuôn viên r?ng hon 9 hecta, hu?ng v? Ðài tu?ng ni?m T? qu?c ghi công uy nghiêm. Bên c?nh nh?ng bia m? kh?c rõ h? tên, quê quán t? kh?p m?i mi?n T? qu?c, khu v?c nhà th? và bia ghi danh các li?t si chua xác d?nh du?c thông tin luôn nghi ngút khói huong, g?i nh?c v? nh?ng hy sinh th?m l?ng mà vi d?i.",
      "Tr?i qua d?t nâng c?p, tôn t?o toàn di?n vào nh?ng nam 2011 – 2012, c?nh quan nghia trang ngày càng xanh mát và trang tr?ng, tr? thành di?m t?a tâm linh ?m áp cho thân nhân các gia dình chính sách m?i d?p tìm v? tham vi?ng.",
      "Vu?t lên ý nghia c?a m?t noi an táng, Nghia trang Li?t si huy?n C? Chi hôm nay là m?t \"bài h?c l?ch s? không l?i\" s?ng d?ng. T?ng nén nhang du?c th?p lên noi dây không ch? là l?i tri ân sâu s?c g?i d?n th? h? cha anh, mà còn nh?c nh? th? h? tr? v? giá tr? c?a hòa bình và trách nhi?m gìn gi? t?ng t?c d?t quê huong.  \n"
    ],
    "coverImage": "https://salagardenhcm.com/wp-content/uploads/2024/10/nghia-trang-cu-chi-1.jpg",
    "imageCaption": "NGHIA TRANG LI?T SI HUY?N C? CHI — GI?C NG? NGÀN THU GI?A LÒNG \"Ð?T THÉP\"",
    "imageCredit": "Tu li?u L?p 12A5",
    "author": "Ban Biên t?p L?p 12A5",
    "sources": [
      {
        "id": "src-1794922324395",
        "name": "C?ng thông tin UBND Huy?n An Nhon Tây",
        "organization": "UBND Huy?n An Nhon Tây",
        "url": "https://cuchi.hochiminhcity.gov.vn",
        "verifiedDate": "2026-11-17",
        "supportedFacts": [
          "D? li?u dã qua ki?m ch?ng"
        ]
      }
    ],
    "tags": [
      "An Nhon Tây"
    ],
    "status": "verified",
    "updatedAt": "2026-11-17",
    "highlights": [
      "Không gian an ngh? quy mô 9,4 ha: T?a l?c m?t ti?n T?nh l? 15 (xã An Nhon Tây), du?c trùng tu, m? r?ng khang trang trong giai do?n 2011–2012.",
      "G?n 8.000 ph?n m? li?t si: Quy t? g?n 5.000 ph?n m? có danh tính t? nhi?u mi?n T? qu?c và hon 3.000 ph?n m? chua xác d?nh thông tin hu?ng v? Ðài tu?ng ni?m T? qu?c ghi công.",
      "Khu nhà th? & bia ghi danh trang nghiêm: Là di?m t?a tâm linh d? thân nhân gia dình chính sách tham vi?ng và là không gian giáo d?c truy?n th?ng “u?ng nu?c nh? ngu?n” cho th? h? tr?."
    ]
  }

];

export const INITIAL_LOCATIONS: LocationPoint[] = [

  {
    "id": "loc-1",
    "name": "Ð?n B?n Du?c",
    "category": "history",
    "categoryName": "Di tích",
    "shortDescription": "Công trình tu?ng ni?m các anh hùng, li?t si dã hy sinh vì s? nghi?p gi?i phóng dân t?c trên vùng d?t C? Chi – Sài Gòn – Ch? L?n – Gia Ð?nh.",
    "fullDescription": "Ð?n B?n Du?c t?a l?c t?i ?p Phú Hi?p, xã An Nhon Tây (thu?c khuôn viên Khu Di tích L?ch s? Ð?a d?o C? Chi). Công trình g?m c?ng tam quan, nhà van bia kh?c bài van bia c?a c? Giáo su Tr?n Van Giàu và tháp 9 t?ng cao 39m. Bên trong d?n chính kh?c ghi tên tu?i 44.752 anh hùng, li?t si dã ngã xu?ng qua hai cu?c kháng chi?n.",
    "lat": 11.1461,
    "lng": 106.4597,
    "address": "?p Phú Hi?p, xã An Nhon Tây, TP. H? Chí Minh",
    "coverImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX-6rZBuYe9bChuJZg4uNzxNwjbsy3TELrZ5cY6VL7PA&s=10",
    "openingHours": "07:00 – 17:00 h?ng ngày",
    "ticketPrice": "Mi?n phí vào vi?ng d?n",
    "sources": [
      {
        "id": "src-2",
        "name": "Khu Di tích L?ch s? Ð?a d?o C? Chi",
        "organization": "Ban Qu?n lý Khu Di tích L?ch s? Ð?a d?o C? Chi",
        "url": "http://diadaocuchi.com.vn",
        "publishDate": "2023-12-10",
        "verifiedDate": "2026-11-28",
        "supportedFacts": [
          "T?a l?c t?i ?p Phú Hi?p, xã An Nhon Tây, TP. H? Chí Minh",
          "Ð?n Tu?ng ni?m Li?t si B?n Du?c ghi danh 44.752 li?t si hy sinh vì T? qu?c"
        ]
      }
    ],
    "verifiedDate": "2026-11-28",
    "status": "verified"
  },
  {
    "id": "loc-2",
    "name": "Ð?a d?o B?n Ðình",
    "category": "history",
    "categoryName": "Di tích",
    "shortDescription": "Can c? Huy?n ?y C? Chi trong th?i k? kháng chi?n, thu?c qu?n th? Di tích Qu?c gia Ð?c bi?t Ð?a d?o C? Chi.",
    "fullDescription": "Ð?a d?o B?n Ðình n?m t?i ?p B?n Ðình, xã Nhu?n Ð?c, TP. H? Chí Minh (n?m d?c tuy?n T?nh l? 15 bên sông Sài Gòn, thu?c huy?n C? Chi cu, ti?p giáp lân c?n xã An Nhon Tây). Ðây t?ng là can c? lãnh d?o c?a Huy?n ?y C? Chi v?i h? th?ng du?ng h?m 3 t?ng, b?p Hoàng C?m và các công s? chi?n d?u kiên c?.",
    "lat": 11.0502,
    "lng": 106.51,
    "address": "?p B?n Ðình, xã Nhu?n Ð?c, TP. H? Chí Minh (ngoài ranh gi?i xã An Nhon Tây)",
    "coverImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE4G1Tc0Rtc-FVtNwDVCcKQivayBc1Tn1eOoJaMxqwOQ&s=10",
    "openingHours": "07:00 – 17:00 h?ng ngày",
    "ticketPrice": "35.000 VNÐ (Khách Vi?t Nam) / 125.000 VNÐ (Khách qu?c t?)",
    "sources": [
      {
        "id": "src-2",
        "name": "Khu Di tích L?ch s? Ð?a d?o C? Chi",
        "organization": "Ban Qu?n lý Khu Di tích L?ch s? Ð?a d?o C? Chi",
        "url": "http://diadaocuchi.com.vn",
        "publishDate": "2023-12-10",
        "verifiedDate": "2026-11-28",
        "supportedFacts": [
          "T?a l?c t?i ?p B?n Ðình, xã Nhu?n Ð?c, huy?n C? Chi cu, d?c T?nh l? 15",
          "Thu?c qu?n th? Di tích Qu?c gia Ð?c bi?t Ð?a d?o C? Chi"
        ]
      }
    ],
    "verifiedDate": "2026-11-28",
    "status": "verified"
  },
  {
    "id": "loc-3",
    "name": "Nghia trang Li?t si huy?n C? Chi",
    "category": "history",
    "categoryName": "Di tích",
    "shortDescription": "Noi an ngh? và tu?ng ni?m hàng nghìn anh hùng, li?t si dã hy sinh qua các cu?c kháng chi?n t?i vùng Ð?t Thép C? Chi.",
    "fullDescription": "Nghia trang Li?t si huy?n C? Chi t?a l?c ven tuy?n du?ng T?nh l? 15 thu?c d?a bàn xã An Nhon Tây, TP. H? Chí Minh. Ðây là noi quy t?, an ngh? c?a hàng nghìn li?t si dã chi?n d?u và hy sinh trên chi?n tru?ng C? Chi, mang giá tr? sâu s?c v? truy?n th?ng u?ng nu?c nh? ngu?n c?a nhân dân d?a phuong.",
    "lat": 11.097,
    "lng": 106.51,
    "address": "Ðu?ng T?nh l? 15, xã An Nhon Tây, TP. H? Chí Minh",
    "coverImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoGBhLtQlXflYVFSNIzQu9h9dazUNBGaZKF409pBUpmQ&s=10",
    "openingHours": "07:00 – 17:00 h?ng ngày",
    "ticketPrice": "Mi?n phí",
    "sources": [
      {
        "id": "src-1",
        "name": "C?ng thông tin di?n t? & Ban Qu?n lý Nghia trang",
        "organization": "Xã An Nhon Tây, TP. H? Chí Minh",
        "url": "https://hochiminhcity.gov.vn",
        "publishDate": "2024-07-27",
        "verifiedDate": "2026-11-28",
        "supportedFacts": [
          "N?m trên tuy?n du?ng T?nh l? 15, xã An Nhon Tây, TP. H? Chí Minh",
          "Noi yên ngh? c?a hàng nghìn anh hùng, li?t si vùng Ð?t Thép"
        ]
      }
    ],
    "verifiedDate": "2026-11-28",
    "status": "verified"
  },
  {
    "id": "loc-4",
    "name": "Làng ngh? dan dát truy?n th?ng ?p Gót Chàng",
    "category": "culture",
    "categoryName": "Van hóa",
    "shortDescription": "Ngh? th? công dan lát tre, trúc, mây truy?n th?ng lâu d?i du?c các h? gia dình t?i ?p Gót Chàng, xã An Nhon Tây gìn gi?.",
    "fullDescription": "Làng ngh? dan dát truy?n th?ng t?i ?p Gót Chàng, xã An Nhon Tây g?n li?n v?i d?i s?ng nông thôn vùng C? Chi qua nhi?u th? h?. T? nguyên li?u tre, trúc, mây t? nhiên, ngu?i th? t?o nên các s?n ph?m th? công ph?c v? sinh ho?t và s?n xu?t nông nghi?p nhu r?, rá, thúng, nia, gi? tráp. Ð?a phuong dã thành l?p T? h?p tác dan dát ?p Gót Chàng nh?m liên k?t các h? làm ngh?, b?o t?n nét van hóa truy?n th?ng và ?n d?nh sinh k? cho ngu?i dân.",
    "lat": 11.0825,
    "lng": 106.485,
    "address": "?p Gót Chàng, xã An Nhon Tây, TP. H? Chí Minh",
    "coverImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg6xcwJiMUdgcjrEcVz7a1H7CJycTnDfmW9z_XdVskTg&s=10",
    "sources": [
      {
        "id": "src-3",
        "name": "Báo Dân Vi?t — B?o t?n ngh? dan dát ?p Gót Chàng",
        "organization": "H?i Nông dân Vi?t Nam",
        "url": "https://danviet.vn",
        "publishDate": "2024-05-15",
        "verifiedDate": "2026-11-28",
        "supportedFacts": [
          "T? h?p tác dan dát t?i ?p Gót Chàng, xã An Nhon Tây t?p h?p các h? gia dình gi? ngh? th? công truy?n th?ng",
          "S?n ph?m th? công t? tre, trúc, mây nhu r?, rá, thúng, nia ph?c v? d?i s?ng và nông nghi?p"
        ]
      }
    ],
    "verifiedDate": "2026-11-28",
    "status": "verified"
  }

];

export const INITIAL_MEDIA_GALLERY: MediaItem[] = [
  {
    "id": "med-1795156570318",
    "title": "NGHIA TRANG LI?T SI HUY?N C? CHI",
    "url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXXNMRjg2rvoeAFn3LaLKIeEjtwO7BP1l6r2yvn8ltyQ&s=10",
    "type": "image",
    "category": "L?ch s?",
    "caption": "NGHIA TRANG LI?T SI HUY?N C? CHI",
    "source": "L?p 12A5",
    "credit": "H?c sinh 12A5 ch?p th?c t?",
    "verifiedDate": "2026-11-20"
  },
  {
    "id": "med-1795156539250",
    "title": "R?CH BÙ C?P",
    "url": "https://images2.thanhnien.vn/528068263637045248/2026/2/8/82-du-lich-8-17705413421011294751792.jpg",
    "type": "image",
    "category": "L?ch s?",
    "caption": "R?CH BÙ C?P",
    "source": "L?p 12A5",
    "credit": "H?c sinh 12A5 ch?p th?c t?",
    "verifiedDate": "2026-11-20"
  },
  {
    "id": "med-1795156493956",
    "title": "BÁNH XÈO B?P TR?U",
    "url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuAsVW8tEsAJIX-H8UX_U5ChBwvPTVNQweGx7ox4qVug&s=10",
    "type": "image",
    "category": "L?ch s?",
    "caption": "BÁNH XÈO B?P TR?U",
    "source": "L?p 12A5",
    "credit": "H?c sinh 12A5 ch?p th?c t?",
    "verifiedDate": "2026-11-20"
  },
  {
    "id": "med-1795156436200",
    "title": "LÀNG NGH? ÐAN ÐÁT TRUY?N TH?NG ?P GÓT CHÀNG",
    "url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjvbqrXop4KrNb1YfYCLD7USP6mtM2t8d7TjrINIy47g&s=10",
    "type": "image",
    "category": "L?ch s?",
    "caption": "LÀNG NGH? ÐAN ÐÁT TRUY?N TH?NG ?P GÓT CHÀNG",
    "source": "L?p 12A5",
    "credit": "H?c sinh 12A5 ch?p th?c t?",
    "verifiedDate": "2026-11-20"
  },
  {
    "id": "med-1795156379368",
    "title": "Nông Trang Xanh (Green Noen)",
    "url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCUpLeDghf5S2ntehHmHwCccPA-m8laBTguNZwiHNK3Q&s=10",
    "type": "image",
    "category": "L?ch s?",
    "caption": "Nông Trang Xanh (Green Noen)",
    "source": "L?p 12A5",
    "credit": "H?c sinh 12A5 ch?p th?c t?",
    "verifiedDate": "2026-11-20"
  },
  {
    "id": "med-1795156355679",
    "title": "C? MÌ NU?C C?T D?A",
    "url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOw9edTJ_e3MMSYOudD45gOSya55gEpF0QGHWjnIg7mg&s=10",
    "type": "image",
    "category": "L?ch s?",
    "caption": "C? MÌ NU?C C?T D?A",
    "source": "L?p 12A5",
    "credit": "H?c sinh 12A5 ch?p th?c t?",
    "verifiedDate": "2026-11-20"
  },
  {
    "id": "med-1795156338021",
    "title": "Ð?N B?N DU?C",
    "url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2Wy_xWQsq7LvvR8gip4UaUNxMfIbaYJwVw2-0uyG4cQ&s=10",
    "type": "image",
    "category": "L?ch s?",
    "caption": "Ð?N B?N DU?C",
    "source": "L?p 12A5",
    "credit": "H?c sinh 12A5 ch?p th?c t?",
    "verifiedDate": "2026-11-20"
  },
  {
    "id": "med-1795156274802",
    "title": "Ð?A Ð?O C? CHI ",
    "url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXUBrc_p47M-h8qx0RFFjKmqKKzQ3ZkyzomTYYmQuUXg&s=10",
    "type": "image",
    "category": "L?ch s?",
    "caption": "Ð?A Ð?O C? CHI ",
    "source": "L?p 12A5",
    "credit": "H?c sinh 12A5 ch?p th?c t?",
    "verifiedDate": "2026-11-20"
  },
  {
    "id": "med-1795156238867",
    "title": "Ð?A Ð?O C? CHI B?N ÐÌNH",
    "url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgrYsQ63a9-Q9olXmQynmIRMrv0sQWUUicl9mSmZ0G7g&s=10",
    "type": "image",
    "category": "L?ch s?",
    "caption": "Ð?A Ð?O C? CHI B?N ÐÌNH",
    "source": "L?p 12A5",
    "credit": "H?c sinh 12A5 ch?p th?c t?",
    "verifiedDate": "2026-11-20"
  }
];

export const CLASS_12A5_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: "Tr?n Ð?c Luong",
    role: "Tru?ng nhóm & Nghiên c?u L?ch s? - Di tích",
    bio: "",
    tasks: [
      "",
      "",
      "",
    ],
    img: "/test/assets/aistudio/luong_63bc9be9.JPG",
  },
  {
    id: 2,
    name: "Tr?n Hà Ph?ng Nhi",
    role: "Biên t?p viên Van hóa & ?m th?c truy?n th?ng",
    bio: "",
    tasks: [
      "",
      "",
      "",
    ],
    img: "/test/assets/aistudio/nhi.jpg",
  },
  {
    id: 3,
    name: "Phan Khánh Linh",
    role: "Chuyên viên B?n d? s? & T?a d? d?a lý",
    bio: "",
    tasks: [
      "",
      "",
      "",
    ],
    img: "/test/assets/aistudio/khanh_linh.jpg",
  },
  {
    id: 4,
    name: "Nguy?n Tu?ng Lam",
    role: "Thi?t k? Giao di?n Retro Editorial & Thu vi?n Media",
    bio: "",
    tasks: [
      "",
      "",
      "",
    ],
    img: "/test/assets/aistudio/tuong_lam.jpg",
  },
  {
    id: 5,
    name: "Nguy?n Th? Qu?nh Nhu",
    role: "Ki?m d?nh Tu li?u & Tích h?p Tr? lý AI",
    bio: "",
    tasks: [
      "",
      "",
      "",
    ],
    img: "/test/assets/aistudio/quynh_nhu.jpg",
  },
  {
    id: 6,
    name: "Tr?n Anh",
    role: "L?p trình",
    bio: "",
    tasks: [
      "",
      "",
      "",
    ],
    img: "/test/assets/aistudio/tran_anh.jpg",
  },
];

export const TIMELINE_DATA: HistoricalEvent[] = [
  {
    year: '1880 - 1944',
    title: 'Th?i k? thu?c d?a & Khoi ngu?n ng?n l?a cách m?ng',
    description: 'Thôn An Nhon Tây l?n lu?t thu?c h?t Sài Gòn r?i qu?n Hóc Môn (t?nh Gia Ð?nh). Ngu?i dân vùng d?t thu?n nông kiên cu?ng, giàu lòng yêu nu?c, s?m ti?p thu ánh sáng cách m?ng và che ch? cho các co s? cách m?ng ti?n kh?i nghia.',
    source: 'Ð?a chí Van hóa L?ch s? Sài Gòn - Gia Ð?nh'
  },
  {
    year: '1948',
    title: 'Kh?i ngu?n xây d?ng h? th?ng d?a d?o kháng chi?n ch?ng Pháp',
    description: 'Phong trào dào h?m bí m?t nhen nhóm và phát tri?n m?nh m? t?i vùng d?t C? Chi - An Nhon Tây. Các do?n công s?, h?m ng?m phân tán t?ng bu?c du?c n?i li?n liên hoàn, tr? thành can c? v?ng ch?c b?o v? an toàn cho cán b?, chi?n si.',
    source: 'L?ch s? Di tích L?ch s? Ð?a d?o C? Chi - Ban Qu?n lý Di tích'
  },
  {
    year: '1961 - 1965',
    title: 'Phát tri?n Can c? d?u não Ð?a d?o B?n Du?c kháng chi?n ch?ng M?',
    description: 'Sau phong trào Ð?ng Kh?i nam 1960, vùng gi?i phóng B?c C? Chi du?c m? r?ng liên hoàn. Ð?a d?o B?n Du?c (An Nhon Tây) du?c xây d?ng kiên c? 3 t?ng ng?m, tr? thành can c? d?u não c?a Khu ?y và B? Tu l?nh Quân khu Sài Gòn - Ch? L?n - Gia Ð?nh.',
    source: 'H? so Di tích L?ch s? Can c? Khu ?y Sài Gòn - Gia Ð?nh'
  },
  {
    year: '17/9/1967',
    title: 'Tuyên duong danh hi?u v? vang "Ð?t Thép Thành Ð?ng"',
    description: 'T?i Ð?i h?i Anh hùng và Chi?n si thi dua toàn mi?n Nam l?n th? II, ?y ban Trung uong M?t tr?n Dân t?c Gi?i phóng mi?n Nam Vi?t Nam long tr?ng phong t?ng quân dân C? Chi - An Nhon Tây danh hi?u vinh d? cao quý cùng Huân chuong Thành d?ng h?ng Nh?t.',
    source: 'Van ki?n L?ch s? Kháng chi?n Nam B? & Báo Quân Gi?i phóng'
  },
  {
    year: '1975 - 1976',
    title: 'H?p nh?t huy?n C? Chi tr?c thu?c TP. H? Chí Minh',
    description: 'Sau ngày 30/4/1975 th?ng nh?t non sông, qu?n Phú Hòa (Bình Duong) và qu?n C? Chi (H?u Nghia) h?p nh?t thành huy?n C? Chi tr?c thu?c TP.HCM. Xã An Nhon Tây chính th?c là don v? hành chính c?p xã c?a TP.HCM, bu?c vào công cu?c rà phá bom mìn và ki?n thi?t quê huong.',
    source: 'L?ch s? Hành chính Thành ph? H? Chí Minh'
  },
  {
    year: '1993 - 1995',
    title: 'Khánh thành Ð?n tu?ng ni?m li?t si B?n Du?c',
    description: 'Công trình l?ch s? - van hóa - tâm linh quy mô l?n du?c kh?i công xây d?ng và long tr?ng khánh thành t?i ?p Phú Hi?p, xã An Nhon Tây, d?i d?i kh?c ghi danh tính 44.752 anh hùng li?t si dã hy sinh vì n?n d?c l?p, t? do c?a T? qu?c.',
    source: 'Khu Di tích L?ch s? Ð?a d?o B?n Du?c'
  },
  {
    year: '23/12/2015',
    title: 'X?p h?ng Di tích Qu?c gia Ð?c bi?t',
    description: 'Th? tu?ng Chính ph? ký Quy?t d?nh s? 2367/QÐ-TTg x?p h?ng Di tích l?ch s? Ð?a d?o C? Chi (v?i trung tâm b?o t?n tr?ng di?m là Ð?a d?o B?n Du?c - An Nhon Tây) là Di tích Qu?c gia Ð?c bi?t, kh?ng d?nh giá tr? l?ch s? và quân s? vô giá.',
    source: 'Quy?t d?nh s? 2367/QÐ-TTg c?a Th? tu?ng Chính ph?'
  },
  {
    year: '2020',
    title: 'Ð?t chu?n Xã Nông thôn m?i nâng cao',
    description: 'Xã An Nhon Tây du?c UBND TP.HCM công nh?n d?t chu?n Xã Nông thôn m?i nâng cao. Co s? h? t?ng giao thông nh?a hóa d?ng b?, tru?ng h?c tr?m y t? chu?n hóa, d?i s?ng v?t ch?t và tinh th?n c?a ngu?i dân du?c nâng cao toàn di?n.',
    source: 'Quy?t d?nh công nh?n c?a UBND Thành ph? H? Chí Minh'
  },
  {
    year: '11/11/2022',
    title: 'Ra m?t Không gian VH H? Chí Minh t?i Chùa Ho?ng Linh',
    description: 'Chùa Ho?ng Linh (?p Ch? C?, xã An Nhon Tây) là m?t trong nh?ng co s? Ph?t giáo d?u tiên trên d?a bàn TP.HCM ra m?t Không gian van hóa H? Chí Minh, lan t?a sâu r?ng tinh th?n d?i doàn k?t dân t?c, g?n k?t d?o pháp v?i tình yêu T? qu?c.',
    source: 'Báo Quân khu 7 & Báo Giác Ng? TP.HCM'
  },
  {
    year: '2024 - 2025',
    title: 'Ngh? quy?t thành l?p Xã An Nhon Tây m?i sáp nh?p 3 xã',
    description: 'Th?c hi?n Ngh? quy?t s? 1685/NQ-UBTVQH15 c?a ?y ban Thu?ng v? Qu?c h?i v? s?p x?p ÐVHC c?p xã t?i TP.HCM, chính th?c h?p nh?t toàn di?n 3 xã An Nhon Tây, An Phú và Phú M? Hung thành Xã An Nhon Tây m?i v?i di?n tích 77,70 km², dân s? 40.896 ngu?i và 14 ?p, m? ra không gian phát tri?n d?t phá.',
    source: 'Ngh? quy?t s? 1685/NQ-UBTVQH15 & Ð? án s?p x?p ÐVHC c?a UBND TP.HCM'
  }
];

export const CUCHI_STATS = {
  area: "434,77 km²",
  population: "G?n 500.000 ngu?i (Theo Niên giám th?ng kê TP.HCM)",
  administrativeUnits: "1 Th? tr?n An Nhon Tây và 20 xã ngo?i thành",
  tunnelLength: "Hon 250 km du?ng h?m du?i lòng d?t",
  martyrsHonored: "44.752 Anh hùng Li?t si du?c ghi danh t?i Ð?n B?n Du?c",
  heroicTitle: "Ð?t Thép Thành Ð?ng (Phong t?ng 17/9/1967)",
  specialNationalMonument: "Di tích Qu?c gia d?c bi?t (Quy?t d?nh nam 2015)",
};
