import {
  Bus,
  Compass,
  GraduationCap,
  Landmark,
  Users,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  KONFIGURASI PERUSAHAAN — ubah di sini, seluruh website mengikuti   */
/* ------------------------------------------------------------------ */

export const COMPANY = {
  name: "PO TYAGA TRANSPORT",
  shortName: "TYAGA",
  tagline: "Teman Perjalanan Wisata Anda",
  description:
    "Penyedia jasa sewa bus pariwisata terpercaya untuk perjalanan wisata, study tour, ziarah, dan rombongan dengan armada nyaman dan sopir berpengalaman.",
  /** Nomor WhatsApp resmi (format internasional, tanpa +) — GANTI sesuai nomor aktif */
  whatsapp: "6281234567890",
  phoneDisplay: "0812-3456-7890",
  email: "info@potyaga-transport.id",
  address: "Jl. Raya Transportasi No. 12, Yogyakarta, Indonesia",
  hours: "Setiap Hari, 07.00 – 21.00 WIB",
  instagram: "@potyaga.transport",
  yearEstablished: 2015,
} as const;

/** Bantu buka WhatsApp dengan pesan siap kirim */
export function waLink(message: string): string {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* ------------------------------------------------------------------ */
/*  NAVIGASI                                                           */
/* ------------------------------------------------------------------ */

export const NAV_LINKS = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang Kami" },
  { id: "layanan", label: "Layanan" },
  { id: "armada", label: "Armada" },
  { id: "kontak", label: "Kontak" },
] as const;

/* ------------------------------------------------------------------ */
/*  STATISTIK                                                          */
/* ------------------------------------------------------------------ */

export const STATS = [
  { value: 10, suffix: "+", label: "Tahun Pengalaman" },
  { value: 25, suffix: "+", label: "Unit Armada" },
  { value: 4800, suffix: "+", label: "Perjalanan Selesai" },
  { value: 98, suffix: "%", label: "Kepuasan Pelanggan" },
] as const;

/* ------------------------------------------------------------------ */
/*  LAYANAN                                                             */
/* ------------------------------------------------------------------ */

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  image: string;
}

export const SERVICES: Service[] = [
  {
    icon: Compass,
    title: "Wisata",
    description:
      "Liburan keluarga, outing kantor, hingga city tour ke destinasi favorit. Kami atur rute dan jadwal agar perjalanan Anda santai dan menyenangkan.",
    points: ["Rute fleksibel sesuai permintaan", "Destinasi dalam & luar kota", "Penjemputan di titik kumpul"],
    image:
      "https://images.pexels.com/photos/5229277/pexels-photo-5229277.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    icon: GraduationCap,
    title: "Study Tour",
    description:
      "Pendampingan perjalanan edukatif untuk sekolah dan kampus — kunjungan industri, museum, hingga wisata religi dengan pendamping yang berpengalaman.",
    points: ["Koordinasi dengan guru pendamping", "Armada sesuai jumlah siswa", "Bisa paket + penginapan"],
    image:
      "https://images.pexels.com/photos/35068481/pexels-photo-35068481.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    icon: Landmark,
    title: "Ziarah",
    description:
      "Perjalanan ziarah yang tenang dan khusyuk ke makam-makam ulama dan tempat-tempat suci. Jadwal menyesuaikan rangkaian ibadah rombongan Anda.",
    points: ["Jadwal menyesuaikan rangkaian ziarah", "Sopir ramah & berpengalaman", "Armada bersih dan wangi"],
    image:
      "https://images.pexels.com/photos/31310052/pexels-photo-31310052.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    icon: Users,
    title: "Perjalanan Rombongan",
    description:
      "Solusi untuk grup besar: komunitas, perusahaan, instansi, hingga kegiatan keagamaan. Satu armada atau banyak unit — kami siapkan dengan rapi.",
    points: ["Melayani hingga ratusan penumpang", "Multi-unit untuk grup besar", "Faktur & kontrak resmi perusahaan"],
    image:
      "https://images.pexels.com/photos/37724981/pexels-photo-37724981.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
];

/* ------------------------------------------------------------------ */
/*  ARMADA                                                              */
/* ------------------------------------------------------------------ */

export type FleetCategory = "Semua" | "Big Bus" | "Medium Bus" | "Elf / Hiace" | "Interior";

export interface FleetUnit {
  id: string;
  name: string;
  category: Exclude<FleetCategory, "Semua">;
  capacity: number;
  image: string;
  description: string;
  facilities: string[];
  priceNote: string;
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  "Semua",
  "Big Bus",
  "Medium Bus",
  "Elf / Hiace",
  "Interior",
];

export const FLEET: FleetUnit[] = [
  {
    id: "tyaga-1",
    name: "Tyaga Executive 59",
    category: "Big Bus",
    capacity: 59,
    image:
      "https://images.pexels.com/photos/41679367/pexels-photo-41679367.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Bus pariwisata kelas eksekutif untuk perjalanan jarak jauh antarprovinsi. Kursi empuk, kabin lega, dan perjalanan yang tenang.",
    facilities: ["AC Dingin", "TV LCD 32\"", "Toilet", "Audio & Mic", "Colokan Charger", "Bagasi Luas"],
    priceNote: "Mulai Rp 1.850.000 / hari",
  },
  {
    id: "tyaga-2",
    name: "Tyaga Prime 47",
    category: "Big Bus",
    capacity: 47,
    image:
      "https://images.pexels.com/photos/2696083/pexels-photo-2696083.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Kelas prime dengan konfigurasi 2-1, kursi lebih lebar dan leg room lebih nyaman — favorit rombongan dan perusahaan.",
    facilities: ["Kursi 2-1 Reclining", "AC Dingin", "TV & Charger", "Toilet", "Air Mineral", "Bagasi Luas"],
    priceNote: "Mulai Rp 1.950.000 / hari",
  },
  {
    id: "tyaga-3",
    name: "Tyaga Comfort 29",
    category: "Medium Bus",
    capacity: 29,
    image:
      "https://images.pexels.com/photos/41679368/pexels-photo-41679368.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Pilihan tepat untuk grup kecil hingga menengah. Lincah di jalan perkotaan dan tetap nyaman untuk perjalanan provinsi.",
    facilities: ["AC Dingin", "TV LCD", "Audio", "Colokan Charger", "Bagasi"],
    priceNote: "Mulai Rp 1.250.000 / hari",
  },
  {
    id: "tyaga-4",
    name: "Tyaga City 19",
    category: "Medium Bus",
    capacity: 19,
    image:
      "https://images.pexels.com/photos/35476245/pexels-photo-35476245.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Medium bus gesit untuk city tour, antar-jemput karyawan, dan perjalanan rombongan skala kecil yang tetap ingin kenyamanan.",
    facilities: ["AC Dingin", "Audio", "Colokan Charger", "Bagasi"],
    priceNote: "Mulai Rp 950.000 / hari",
  },
  {
    id: "tyaga-5",
    name: "Tyaga Elf 17",
    category: "Elf / Hiace",
    capacity: 17,
    image:
      "https://images.pexels.com/photos/38656163/pexels-photo-38656163.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Elf pariwisata yang praktis dan hemat untuk rombongan kecil, keluarga besar, dan perjalanan harian di dalam kota.",
    facilities: ["AC Dingin", "Audio Bluetooth", "Colokan Charger"],
    priceNote: "Mulai Rp 750.000 / hari",
  },
  {
    id: "tyaga-6",
    name: "Tyaga Hiace 14",
    category: "Elf / Hiace",
    capacity: 14,
    image:
      "https://images.pexels.com/photos/41679423/pexels-photo-41679423.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Hiace nyaman untuk eksekutif, delegasi, dan keluarga. Kabin bersih, kursi nyaman, dan mudah masuk area wisata.",
    facilities: ["AC Dingin", "Audio", "Colokan Charger", "Bagasi"],
    priceNote: "Mulai Rp 850.000 / hari",
  },
  {
    id: "tyaga-7",
    name: "Kabin Executive",
    category: "Interior",
    capacity: 59,
    image:
      "https://images.pexels.com/photos/24738022/pexels-photo-24738022.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Interior kabin executive dengan kursi lebar, tirai elegan, dan pencahayaan yang membuat perjalanan jauh terasa santai.",
    facilities: ["Kursi Reclining", "Tirai Jendela", "TV & Audio", "AC Zonal"],
    priceNote: "Fasilitas unggulan Big Bus",
  },
  {
    id: "tyaga-8",
    name: "Kabin Prime",
    category: "Interior",
    capacity: 47,
    image:
      "https://images.pexels.com/photos/29631642/pexels-photo-29631642.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    description:
      "Suasana kabin yang cerah dan ramah — ideal untuk perjalanan sekolah dan rombongan keluarga yang membutuhkan ruang gerak.",
    facilities: ["Kursi Nyaman", "AC Dingin", "Audio", "Pencahayaan Kabin"],
    priceNote: "Fasilitas unggulan Big Bus",
  },
];

/* ------------------------------------------------------------------ */
/*  KEUNGGULAN & CARA PESAN                                             */
/* ------------------------------------------------------------------ */

export const WHY_US = [
  {
    icon: Bus,
    title: "Armada Terawat & Bersih",
    text: "Setiap unit melalui pemeriksaan berkala dan dibersihkan sebelum berangkat.",
  },
  {
    icon: Users,
    title: "Sopir Berpengalaman",
    text: "Sopir bersim, ramah, dan memahami rute wisata di berbagai daerah.",
  },
  {
    icon: Landmark,
    title: "Harga Transparan",
    text: "Tarif jelas sejak awal, tanpa biaya tersembunyi. Bisa nego untuk rombongan.",
  },
  {
    icon: Compass,
    title: "Respon Cepat 24/7",
    text: "Tim kami siap membantu konsultasi rute dan reservasi kapan pun Anda butuh.",
  },
] as const;

export const STEPS = [
  { step: "01", title: "Konsultasi", text: "Hubungi kami via WhatsApp, sampaikan tujuan dan jumlah penumpang." },
  { step: "02", title: "Pilih Armada", text: "Kami rekomendasikan unit dan berikan estimasi tarif terbaik." },
  { step: "03", title: "Reservasi", text: "Konfirmasi jadwal dan lakukan pemesanan — kursi langsung diblokir." },
  { step: "04", title: "Berangkat", text: "Bus tiba di titik penjemputan tepat waktu. Selamat berwisata!" },
] as const;

/* ------------------------------------------------------------------ */
/*  TESTIMONI                                                           */
/* ------------------------------------------------------------------ */

export const TESTIMONIALS = [
  {
    name: "Ibu Ratna Wijaya",
    role: "Koordinator Study Tour — SMP Negeri 4 Yogyakarta",
    quote:
      "Sudah tiga tahun kami percayakan perjalanan study tour ke PO Tyaga. Bus bersih, sopir sabar, dan jadwal selalu tepat. Anak-anak pun pulang dengan cerita yang menyenangkan.",
    rating: 5,
  },
  {
    name: "Bapak H. Muhammad Yani",
    role: "Ketua Rombongan Ziarah — Majelis Ta'lim Al-Ikhlas",
    quote:
      "Perjalanan ziarah kami terasa tenang dan khusyuk. Driver komunikatif, bus nyaman, dan timnya sangat membantu mengatur jadwal. Insya Allah kami kembali lagi.",
    rating: 5,
  },
  {
    name: "Keluarga Prasetyo",
    role: "Wisata Keluarga ke Malang & Batu",
    quote:
      "Liburan keluarga jadi jauh lebih santai tanpa repot. Harga jelas dari awal, bus baru dan dingin, dan sopirnya ramah ke anak-anak. Sangat direkomendasikan!",
    rating: 5,
  },
  {
    name: "Dewi Lestari, S.Pd.",
    role: "HR Manager — PT Sinar Abadi",
    quote:
      "Untuk outing tahunan perusahaan, Tyaga selalu jadi pilihan pertama. Administrasi rapi, ada faktur resmi, dan armada selalu datang lebih awal. Profesional!",
    rating: 5,
  },
] as const;
