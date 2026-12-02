import { BriefcaseBusiness, Building2, CalendarRange, MapPinned, PartyPopper, Plane } from 'lucide-react';

export const email = 'operasional@sinergi.aletra.id';
export const website = 'sinergi.aletra.id';
export const whatsappDisplay = '+62 813-2265-396';
export const address = 'Jl. Kemang Raya No.78, RT.4/RW.2, Bangka, Kec. Mampang Prapatan, Kota Jakarta Selatan, DKI Jakarta 12730';
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
export const partnerFormUrl = 'https://forms.gle/KVrF63xcfbETzRky8';

export const ownership = { deposit: 5_500_000, daily: 455_000, years: 5 };

const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

export function formatRupiah(value) {
  return rupiah.format(value);
}

export function whatsappLink(message) {
  return `https://wa.me/628132265396?text=${encodeURIComponent(message)}`;
}

export function emailLink(subject) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export const services = [
  {
    id: 'rental',
    icon: CalendarRange,
    title: 'Sewa Kendaraan',
    description: 'Sewa harian, mingguan, hingga bulanan, lepas kunci atau dengan driver.',
  },
  {
    id: 'airport',
    icon: Plane,
    title: 'Airport Transfer',
    description: 'Penjemputan dan pengantaran dari atau menuju bandara.',
  },
  {
    id: 'private',
    icon: MapPinned,
    title: 'Antar-jemput Pribadi',
    description: 'Perjalanan antarlokasi untuk keperluan pribadi dan keluarga.',
  },
  {
    id: 'corporate',
    icon: Building2,
    title: 'Corporate Transportation',
    description: 'Transportasi karyawan, tamu perusahaan, dan kebutuhan operasional bisnis.',
  },
  {
    id: 'event',
    icon: PartyPopper,
    title: 'Wedding & Event',
    description: 'Kendaraan untuk pernikahan, acara keluarga, dan mobilisasi tamu event.',
  },
  {
    id: 'executive',
    icon: BriefcaseBusiness,
    title: 'Executive Car Service',
    description: 'Kendaraan dengan pengemudi untuk eksekutif dan tamu penting.',
  },
];

export const fleet = [
  {
    id: 'aletra-l8',
    name: 'Aletra L8 EV',
    category: 'Medium Electric MPV',
    image: 'sinergi-driver-2.jpg',
    imageAlt: 'Aletra L8 EV putih tampak belakang',
    dailyRate: 455_000,
    specs: [
      ['Kapasitas', '7 penumpang'],
      ['Jarak tempuh', '540 km (CLTC)'],
      ['Kecepatan maks.', '160 km/jam'],
      ['Penggerak', '100% listrik'],
    ],
    facilities: ['AC double blower', 'Wireless charging', 'Layar sentuh 12,4"', 'Kamera 360°', 'Captain seat & armrest', '7 speaker'],
  },
];

export const testimonials = [];

export const gallery = [
  { image: 'sinergi-heading.jpg', alt: 'Lampu depan Aletra L8 EV menyala di ruangan gelap', caption: 'Aletra L8 EV' },
  { image: 'sinergi-driver-1.jpg', alt: 'Bagasi Aletra L8 EV memuat tujuh koper', caption: 'Bagasi lega untuk perjalanan' },
  { image: 'sinergi-driver-2.jpg', alt: 'Aletra L8 EV putih tampak belakang', caption: 'Medium Electric MPV 7 kursi' },
];

export const faqs = [
  {
    question: 'Bagaimana cara booking kendaraan?',
    answer: 'Isi form Online Booking, lalu kirim detailnya ke WhatsApp Customer Service. Admin akan mengonfirmasi ketersediaan unit, rute, dan total biaya.',
  },
  {
    question: 'Berapa tarif sewa Aletra L8 EV?',
    answer: 'Tarif mulai Rp455.000 per hari. Estimasi di form dihitung dari tarif harian dikali durasi; tarif mingguan, bulanan, dan biaya rute dikonfirmasi admin.',
  },
  {
    question: 'Apakah tersedia pilihan lepas kunci dan dengan driver?',
    answer: 'Ya. Pilih opsi lepas kunci atau dengan driver saat mengisi form booking sewa kendaraan.',
  },
  {
    question: 'Bagaimana cara mendaftar Drive to Own?',
    answer: 'Isi form calon mitra Sinergi. Setelah verifikasi, program dimulai dengan DP Rp5,5 juta dan setoran Rp455.000 per hari selama 5 tahun.',
  },
  {
    question: 'Apakah Sinergi melayani perusahaan dan instansi?',
    answer: 'Ya. Sinergi melayani rental jangka panjang dan pengelolaan armada untuk perusahaan, instansi pemerintah, serta kebutuhan proyek.',
  },
];
