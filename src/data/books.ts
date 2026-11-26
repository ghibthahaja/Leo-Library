export type BookCategory =
  | 'Semua'
  | 'Petualangan'
  | 'Sains & Alam'
  | 'Fantasi'
  | 'Budaya'
  | 'Cerita Anak';

export type MagicEffectType =
  | 'stars'
  | 'bubbles'
  | 'gears'
  | 'leaves'
  | 'rocket'
  | 'honey';

export type MoodId = 'adventure' | 'science' | 'fantasy' | 'cozy';

export interface BookPage {
  chapter: string;
  heading: string;
  body: string;
  magicHint: string;
  funFact: string;
}

export interface LibraryBook {
  id: string;
  code: string;
  title: string;
  author: string;
  category: Exclude<BookCategory, 'Semua'>;
  mood: MoodId;
  readMinutes: number;
  coverImage: string;
  spineColor: string;
  spineAccent: string;
  spineHeightClass: string;
  magicEffect: MagicEffectType;
  magicLabel: string;
  stampTitle: string;
  summary: string;
  pages: BookPage[];
}

export const LIBRARY_BOOKS: LibraryBook[] = [
  {
    id: 'petualangan-leo',
    code: 'LEO-01',
    title: 'Petualangan Leo & Peta Bintang',
    author: 'Nadia Pramesti',
    category: 'Petualangan',
    mood: 'adventure',
    readMinutes: 4,
    coverImage: '/src/assets/images/cover_petualangan_leo_1795676717950.jpg',
    spineColor: 'bg-amber-700',
    spineAccent: 'border-amber-300',
    spineHeightClass: 'h-64',
    magicEffect: 'stars',
    magicLabel: 'Taburkan Bintang',
    stampTitle: 'Penjelajah Bintang',
    summary:
      'Leo si singa berkacamata menemukan peta rasi bintang di loteng perpustakaan tua dan berangkat mengikuti cahaya kompas kuningan.',
    pages: [
      {
        chapter: 'Bab 1',
        heading: 'Kompas Kuningan di Rak Tertinggi',
        body: 'Sore itu langit berwarna biru nila ketika Leo merapikan rak buku paling tinggi. Di balik tumpukan ensiklopedia tua, sebuah kompas kuningan berbunyi pelan seolah memanggil namanya. Saat dibuka, jarumnya tidak menunjuk utara, melainkan ke arah peta langit yang bersinar lembut.',
        magicHint: 'Ketuk tombol keajaiban untuk menerangi rasi bintang di halaman ini.',
        funFact: 'Tahukah kamu? Bintang Polaris sering dipakai pelaut zaman dulu sebagai penunjuk arah utara.'
      },
      {
        chapter: 'Bab 2',
        heading: 'Bukit Kunang-Kunang',
        body: 'Dengan tas selempang berisi biskuit madu dan kaca pembesar, Leo mendaki Bukit Kunang-Kunang. Angin malam membawa suara gemerisik dedaunan yang terdengar seperti bisikan cerita. Setiap langkahnya membuat titik-titik cahaya di peta semakin terang.',
        magicHint: 'Sentuh langit cerita untuk memunculkan pijar kunang-kunang dan bintang.',
        funFact: 'Cahaya kunang-kunang dihasilkan oleh reaksi alami bernama bioluminesensi yang hampir tanpa panas.'
      },
      {
        chapter: 'Bab 3',
        heading: 'Jembatan Rasi Angsa',
        body: 'Di puncak bukit, peta bintang memantulkan garis cahaya ke udara, membentuk peta rasi Cygnus si Angsa Terbang. Leo tersenyum lebar—ia sadar bahwa setiap rasi bintang menyimpan kisah rakyat dari berbagai penjuru dunia yang menunggu untuk dibaca.',
        magicHint: 'Ayo nyalakan lagi bintang jatuh di langit malam Leo!',
        funFact: 'Ada 88 rasi bintang resmi yang diakui oleh astronom di seluruh dunia.'
      },
      {
        chapter: 'Bab 4',
        heading: 'Pulang Membawa Cerita Baru',
        body: 'Menjelang fajar, Leo kembali ke Leo Library dengan buku catatannya yang penuh sketsa langit. Ia menaruh peta bintang di meja baca utama agar setiap pengunjung perpustakaan bisa ikut berpetualang ke angkasa hanya dengan membuka halaman pertama.',
        magicHint: 'Selamat! Kamu sudah sampai di halaman terakhir kisah Leo.',
        funFact: 'Membaca cerita petualangan membantu melatih imajinasi spasial dan rasa ingin tahu kita.'
      }
    ]
  },
  {
    id: 'rahasia-samudra',
    code: 'LEO-02',
    title: 'Rahasia Samudra Biru',
    author: 'Dr. Bagas Wibowo',
    category: 'Sains & Alam',
    mood: 'science',
    readMinutes: 5,
    coverImage: '/src/assets/images/cover_ensiklopedia_laut_1795676718092.jpg',
    spineColor: 'bg-teal-800',
    spineAccent: 'border-cyan-300',
    spineHeightClass: 'h-72',
    magicEffect: 'bubbles',
    magicLabel: 'Tiup Gelembung Laut',
    stampTitle: 'Penyelam Cilik',
    summary:
      'Menyelami taman terumbu karang bercahaya bersama penyu hijau dan ubur-ubur listrik untuk mengenal ekosistem laut dalam.',
    pages: [
      {
        chapter: 'Bab 1',
        heading: 'Gerbang Cahaya di Permukaan',
        body: 'Ketika sinar matahari menembus permukaan samudra, air berubah menjadi tirai kilau keemasan. Di zona ini, ikan-ikan karang berwarna cerah menari di antara cabang koral yang menyerupai taman kota bawah air.',
        magicHint: 'Ketuk efek laut untuk melepaskan gelembung udara berkilau!',
        funFact: 'Terumbu karang hanya menutupi kurang dari 1% dasar laut, tetapi menjadi rumah bagi 25% spesies laut.'
      },
      {
        chapter: 'Bab 2',
        heading: 'Penyu Hijau Penjelajah Arus',
        body: 'Seekor penyu hijau tua bernama Kora meluncur anggun mengikuti arus hangat. Dengan siripnya yang kuat, Kora mampu mengingat garis pantai tempat ia menetas puluhan tahun lalu hanya dengan merasakan medan magnet bumi.',
        magicHint: 'Tambahkan gelembung arus hangat untuk menemani perjalanan Kora.',
        funFact: 'Penyu laut dapat menahan napas di bawah air hingga beberapa jam saat sedang beristirahat.'
      },
      {
        chapter: 'Bab 3',
        heading: 'Lentera Ubur-Ubur di Zona Senja',
        body: 'Semakin dalam menyelam, cahaya matahari perlahan menghilang. Tiba-tiba, kawanan ubur-ubur berpendar ungu dan biru menyala lembut seperti lentera kaca yang melayang di ruang gelap yang tenang.',
        magicHint: 'Coba nyalakan gelembung bercahaya di zona laut dalam!',
        funFact: 'Sebagian besar makhluk di laut dalam menghasilkan cahaya sendiri untuk berkomunikasi atau mencari makan.'
      },
      {
        chapter: 'Bab 4',
        heading: 'Menjaga Rumah Biru Kita',
        body: 'Dari permukaan hingga palung terdalam, setiap makhluk laut saling terhubung. Dengan menjaga pantai tetap bersih dan membaca ilmu tentang laut, kita ikut menjaga keajaiban samudra tetap lestari selamanya.',
        magicHint: 'Kamu telah menyelesaikan penjelajahan bawah laut!',
        funFact: 'Lebih dari setengah oksigen yang kita hirup di Bumi berasal dari organisme laut seperti fitoplankton.'
      }
    ]
  },
  {
    id: 'kota-awan',
    code: 'LEO-03',
    title: 'Bengkel Waktu di Kota Awan',
    author: 'Raka Mahendra',
    category: 'Fantasi',
    mood: 'fantasy',
    readMinutes: 5,
    coverImage: '/src/assets/images/cover_kota_jam_1795676719220.jpg',
    spineColor: 'bg-indigo-800',
    spineAccent: 'border-amber-200',
    spineHeightClass: 'h-60',
    magicEffect: 'gears',
    magicLabel: 'Putar Roda Gigi',
    stampTitle: 'Arsitek Awan',
    summary:
      'Sebuah pulau melayang yang digerakkan oleh ribuan roda gigi kuningan, menara jam, dan pesawat kertas pengantar surat.',
    pages: [
      {
        chapter: 'Bab 1',
        heading: 'Pulau yang Terbang dengan Detik',
        body: 'Jauh di atas gumpalan awan pagi, berdiri kota kecil beratap tembaga bernama Aetheris. Kota ini tidak memiliki jalan raya, melainkan jembatan gantung dan roda gigi raksasa yang berdetak seirama dengan embusan angin.',
        magicHint: 'Putar roda gigi ajaib untuk menggerakkan mesin kota awan!',
        funFact: 'Jam mekanis pertama di menara kota Eropa muncul pada abad ke-13 menggunakan sistem roda gigi.'
      },
      {
        chapter: 'Bab 2',
        heading: 'Merpati Pesawat Kertas',
        body: 'Setiap pagi pukul tujuh tepat, menara perpustakaan melepaskan ratusan pesawat kertas lipat yang membawa pesan dan puisi antartetangga. Pesawat kertas itu tahu persis jendela mana yang harus diketuk.',
        magicHint: 'Gerakkan roda gigi pengirim pesan di bengkel waktu.',
        funFact: 'Rekor penerbangan pesawat kertas terjauh di dunia mencapai lebih dari 88 meter!'
      },
      {
        chapter: 'Bab 3',
        heading: 'Menara Jam yang Kehilangan Jarum',
        body: 'Suatu hari, angin kencang membuat jarum menit menara utama macet. Warga kota tidak panik; para pembaca muda berkumpul membawa kunci pas kuningan dan buku panduan mekanika kuno dari rak tengah.',
        magicHint: 'Bantu putar roda gigi emas hingga menara berdetak kembali!',
        funFact: 'Rasio roda gigi memungkinkan roda kecil memutar roda besar dengan tenaga yang lebih ringan.'
      },
      {
        chapter: 'Bab 4',
        heading: 'Detak Harmoni di Ufuk Senja',
        body: 'Saat roda gigi kuningan kembali berputar, lampu-lampu jendela Kota Awan menyala keemasan. Semua warga merayakan keberhasilan kerja sama dengan minum cokelat hangat di balkon menara baca.',
        magicHint: 'Mesin waktu Kota Awan kini berdetak sempurna.',
        funFact: 'Kerja sama tim dalam memecahkan masalah membuat tugas rumit terasa jauh lebih ringan.'
      }
    ]
  },
  {
    id: 'taman-nusantara',
    code: 'LEO-04',
    title: 'Taman Rahasia Nusantara',
    author: 'Sari Kusuma',
    category: 'Budaya',
    mood: 'cozy',
    readMinutes: 4,
    coverImage: '/src/assets/images/cover_kebun_ajaib_1795676718966.jpg',
    spineColor: 'bg-emerald-800',
    spineAccent: 'border-lime-300',
    spineHeightClass: 'h-68',
    magicEffect: 'leaves',
    magicLabel: 'Terbangkan Daun Hijau',
    stampTitle: 'Sahabat Rimba',
    summary:
      'Menyusuri terasering hijau, lentera kayu hangat, dan nyanyian burung rangkong di lembah tropis yang memikat.',
    pages: [
      {
        chapter: 'Bab 1',
        heading: 'Tangga Embun di Lembah Hijau',
        body: 'Pagi di lembah tropis dimulai dengan kabut tipis yang menari di atas terasering sawah dan pakis raksasa. Lentera kayu di tepi jalan setapak masih menyala hangat, menyambut langkah para penjelajah alam.',
        magicHint: 'Ketuk tombol keajaiban untuk menerbangkan dedaunan tropis segar.',
        funFact: 'Indonesia merupakan salah satu negara dengan keanekaragaman hayati terkaya di dunia.'
      },
      {
        chapter: 'Bab 2',
        heading: 'Sahabat Paruh Emas',
        body: 'Di dahan tinggi pohon ara, burung rangkong bersayap lebar mengepakkan sayapnya dengan suara merdu seperti tiupan seruling angin. Mereka adalah penjaga hutan yang rajin menyebarkan biji buah ke seluruh lembah.',
        magicHint: 'Sebarkan daun dan kilau pagi bersama kepakan burung rangkong!',
        funFact: 'Burung rangkong disebut "petani hutan" karena membantu menanam ratusan pohon baru lewat biji yang disebarkannya.'
      },
      {
        chapter: 'Bab 3',
        heading: 'Lagu Air Terjun di Balik Pakis',
        body: 'Di balik rumpun pakis muda yang menggulung rapi, gemericik air terjun mengalir jernih ke kolam batu. Penduduk desa menjaga hutan ini dengan adat turun-temurun agar alam selalu memberi kesejukan.',
        magicHint: 'Hembuskan angin lembah yang sejuk di halaman cerita ini.',
        funFact: 'Tumbuhan pakis sudah ada di Bumi sejak ratusan juta tahun lalu sebelum zaman dinosaurus.'
      },
      {
        chapter: 'Bab 4',
        heading: 'Pesan dari Penjaga Lembah',
        body: 'Sebelum matahari terbenam di balik bukit hijau, para penjelajah menuliskan janji kecil di buku tamu lentera: mencintai tanaman, mengenal burung lokal, dan menjaga udara tetap bersih.',
        magicHint: 'Taman Rahasia Nusantara tersimpan hangat di ingatanmu.',
        funFact: 'Menanam satu pohon saja bisa memberi keteduhan dan rumah bagi puluhan serangga serta burung.'
      }
    ]
  },
  {
    id: 'roket-kertas',
    code: 'LEO-05',
    title: 'Roket Kertas ke Bulan',
    author: 'Dimas Pratama',
    category: 'Sains & Alam',
    mood: 'science',
    readMinutes: 4,
    coverImage: '/src/assets/images/cover_roket_kertas_1795676719237.jpg',
    spineColor: 'bg-sky-900',
    spineAccent: 'border-amber-300',
    spineHeightClass: 'h-64',
    magicEffect: 'rocket',
    magicLabel: 'Luncurkan Roket',
    stampTitle: 'Astronot Origami',
    summary:
      'Bagaimana selembar kertas lipat penuh rumus fisika sederhana berubah menjadi pesawat antariksa menuju planet bercincin!',
    pages: [
      {
        chapter: 'Bab 1',
        heading: 'Lipatan Pertama di Meja Belajar',
        body: 'Semua penemuan besar sering berawal dari selembar kertas biasa. Bima melipat kertas warna biru dan oranye dengan simetri yang rapi. "Jika sayapnya seimbang, roket ini bisa melayang jauh!" serunya penuh semangat.',
        magicHint: 'Ketuk tombol peluncuran untuk menerbangkan roket kertas mini!',
        funFact: 'Gaya angkat aerodinamika membuat pesawat kertas dapat meluncur mulus di udara.'
      },
      {
        chapter: 'Bab 2',
        heading: 'Melewati Planet Bercincin Tersenyum',
        body: 'Dalam bayangan Bima, roket kertasnya melesat menembus atmosfer menuju sabuk bintang. Di kanan dan kiri, planet bercincin berwarna toska tampak melambai ramah di tengah taburan debu kosmik keemasan.',
        magicHint: 'Tambahkan dorongan roket kertas di orbit planet bercincin!',
        funFact: 'Cincin Planet Saturnus sebenarnya terbuat dari miliaran potongan es dan batu antariksa.'
      },
      {
        chapter: 'Bab 3',
        heading: 'Bulan Sabit yang Mengantuk',
        body: 'Di tikungan galaksi, Bulan Sabit tersenyum sambil menghitung komet yang melintas cepat. Roket kertas melambat pelan, berputar di orbit rendah agar Bima bisa memotret kawah-kawah bulan dari jendela bundarnya.',
        magicHint: 'Nyalakan jejak api kertas warna-warni di sekitar bulan!',
        funFact: 'Jarak rata-rata dari Bumi ke Bulan adalah sekitar 384.400 kilometer.'
      },
      {
        chapter: 'Bab 4',
        heading: 'Mendarat di Karpet Kamar',
        body: 'Setelah perjalanan luar angkasa yang seru, roket kertas mendarat mulus di karpet kamar tepat saat ibu memanggil makan malam. Besok, Bima berjanji merancang roket bermesin dua sayap!',
        magicHint: 'Misi antariksa origami selesai dengan mulus!',
        funFact: 'Banyak insinyur roket sungguhan memulai hobi mereka dari membuat model pesawat dan origami.'
      }
    ]
  },
  {
    id: 'koki-hutan',
    code: 'LEO-06',
    title: 'Resep Rahasia Koki Hutan',
    author: 'Tari Wulandari',
    category: 'Cerita Anak',
    mood: 'cozy',
    readMinutes: 3,
    coverImage: '/src/assets/images/cover_koki_hutan_1795676720179.jpg',
    spineColor: 'bg-orange-800',
    spineAccent: 'border-yellow-200',
    spineHeightClass: 'h-56',
    magicEffect: 'honey',
    magicLabel: 'Tabur Manis Madu',
    stampTitle: 'Koki Ceria',
    summary:
      'Kisah hangat Beruang Bruni dan Tupai Tobi memanggang kue madu harum di dapur pohon ek untuk pesta musim gugur.',
    pages: [
      {
        chapter: 'Bab 1',
        heading: 'Dapur Hangat di Dalam Pohon Ek',
        body: 'Aroma kayu manis dan madu hutan menyeruak dari jendela kotak di batang pohon ek raksasa. Beruang Bruni mengenakan topi koki putihnya, sementara Tupai Tobi sudah siap menaburkan gula halus di atas meja kayu.',
        magicHint: 'Taburkan kilau madu hangat di dapur Beruang Bruni!',
        funFact: 'Madu murni tidak pernah basi selama disimpan dalam wadah tertutup rapat.'
      },
      {
        chapter: 'Bab 2',
        heading: 'Takaran Ajaib Tiga Sendok Madu',
        body: 'Bruni mengaduk adonan tepung gandum dan telur segar dengan sendok kayu besar. "Rahasia kue yang lembut adalah mengaduk dengan sabar dan tidak lupa tersenyum," ujar Bruni sambil melirik Tobi yang sibuk mencicipi selai beri.',
        magicHint: 'Ketuk untuk memunculkan uap harum kue panggang!',
        funFact: 'Mengukur bahan kue secara tepat sebenarnya adalah eksperimen sains sederhana di dapur.'
      },
      {
        chapter: 'Bab 3',
        heading: 'Bunyi Ting dari Oven Kayu',
        body: 'Sepuluh menit berlalu, lampu oven memancarkan sinar jingga hangat. Kue-kue kecil berbentuk beruang dan biji ek mengembang keemasan! Uap wangi melayang hingga ke ranting paling tinggi dan mengundang burung-burung.',
        magicHint: 'Berikan sentuhan manis keemasan pada kue yang baru matang!',
        funFact: 'Rasa manis yang tercium saat memanggang berasal dari reaksi karamelisasi gula oleh panas.'
      },
      {
        chapter: 'Bab 4',
        heading: 'Berbagi di Meja Panjang Hutan',
        body: 'Semua sahabat hutan—mulai dari Leo si penjaga buku hingga kelinci pelari—berkumpul menikmati kue madu hangat. Makanan yang paling lezat ternyata selalu terasa lebih nikmat saat dibagi bersama.',
        magicHint: 'Pesta kue madu selesai! Jangan lupa ambil stempel kokimu.',
        funFact: 'Berbagi makanan dan cerita bersama teman terbukti meningkatkan rasa bahagia.'
      }
    ]
  }
];

export const CATEGORIES: BookCategory[] = [
  'Semua',
  'Petualangan',
  'Sains & Alam',
  'Fantasi',
  'Budaya',
  'Cerita Anak'
];

export const MOOD_OPTIONS: {
  id: MoodId;
  label: string;
  desc: string;
}[] = [
  {
    id: 'adventure',
    label: 'Ingin Berpetualang',
    desc: 'Ikuti kompas malam dan rahasia peta bintang'
  },
  {
    id: 'science',
    label: 'Penasaran Sains',
    desc: 'Menyelam ke samudra atau terbang dengan roket kertas'
  },
  {
    id: 'fantasy',
    label: 'Suka Dunia Fantasi',
    desc: 'Jelajahi kota awan penuh roda gigi kuningan'
  },
  {
    id: 'cozy',
    label: 'Cerita Hangat & Santai',
    desc: 'Kue madu hutan atau lembah tropis yang damai'
  }
];
