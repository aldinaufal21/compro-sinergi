import { useRef, useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Building2,
  Check,
  ClipboardCheck,
  Leaf,
  MessageCircle,
  Users,
  Volume2,
  Wrench,
} from 'lucide-react';
import { Action, SectionHead, asset } from './ui.jsx';
import { emailLink, fleet, formatRupiah, ownership, partnerFormUrl, services, whatsappLink } from './content.js';
import './sections.css';

const external = { target: '_blank', rel: 'noopener noreferrer' };
const dayMs = 86_400_000;
const dateFormat = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const initialBooking = {
  service: 'rental',
  vehicle: fleet[0].id,
  driver: 'Lepas kunci',
  start: '',
  end: '',
  time: '',
  pickup: '',
  destination: '',
  name: '',
  notes: '',
};

function parseDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return Date.UTC(year, month - 1, day);
}

function rentalDays(start, end) {
  if (!start || !end) return 0;
  const days = (parseDate(end) - parseDate(start)) / dayMs + 1;
  return days > 0 ? days : 0;
}

function localToday() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

function bookingMessage(booking, service, vehicle, days) {
  const lines = [
    'Halo Sinergi, saya ingin booking:',
    `Layanan: ${service.title}`,
    `Kendaraan: ${vehicle.name}`,
    booking.service === 'rental' && `Opsi: ${booking.driver}`,
    `Tanggal: ${dateFormat.format(parseDate(booking.start))} – ${dateFormat.format(parseDate(booking.end))} (${days} hari)`,
    `Jam penjemputan: ${booking.time}`,
    `Lokasi penjemputan: ${booking.pickup}`,
    `Tujuan / area pemakaian: ${booking.destination}`,
    `Estimasi sewa: ${formatRupiah(vehicle.dailyRate * days)} (${days} × ${formatRupiah(vehicle.dailyRate)}/hari)`,
    `Nama: ${booking.name}`,
    booking.notes && `Catatan: ${booking.notes}`,
    'Mohon konfirmasi ketersediaan unit dan total biayanya.',
  ];
  return lines.filter(Boolean).join('\n');
}

function Services({ onBook }) {
  return (
    <section id="layanan" className="section section--light" aria-labelledby="layanan-title" tabIndex={-1}>
      <SectionHead
        id="layanan-title"
        eyebrow="OUR SERVICES"
        title="Layanan transportasi untuk setiap perjalanan."
        intro="Dari sewa harian sampai transportasi perusahaan, pilih layanan dan kirim detail perjalanan ke tim kami."
      />
      <div className="service-grid">
        {services.map(({ id, icon: Icon, title, description }) => (
          <article className="service-card" key={id}>
            <span className="icon-badge"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{description}</p>
            <button className="text-button" type="button" onClick={() => onBook({ service: id })}>
              Booking layanan ini <ArrowRight size={16} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function Fleet({ onBook }) {
  return (
    <section id="armada" className="section" aria-labelledby="armada-title" tabIndex={-1}>
      <SectionHead
        id="armada-title"
        eyebrow="FLEET & VEHICLES"
        title="Armada siap untuk perjalanan Anda."
        intro="Lihat spesifikasi, fasilitas, dan tarif sebelum melakukan booking."
      />
      <div className="fleet-list">
        {fleet.map((vehicle) => (
          <article className="vehicle-card" key={vehicle.id}>
            <img className="vehicle-photo" src={asset(vehicle.image)} alt={vehicle.imageAlt} loading="lazy" />
            <div className="vehicle-body">
              <p className="eyebrow">{vehicle.category}</p>
              <h3>{vehicle.name}</h3>
              <dl className="vehicle-specs">
                {vehicle.specs.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <h4>Fasilitas</h4>
              <ul className="check-list">
                {vehicle.facilities.map((facility) => <li key={facility}><Check aria-hidden="true" />{facility}</li>)}
              </ul>
              <dl className="rate-list">
                <div><dt>Harian</dt><dd>{formatRupiah(vehicle.dailyRate)}</dd></div>
                <div><dt>Mingguan</dt><dd>Tanya admin</dd></div>
                <div><dt>Bulanan</dt><dd>Tanya admin</dd></div>
              </dl>
              <div className="card-actions">
                <Action href={whatsappLink(`Halo Sinergi, saya ingin booking ${vehicle.name}. Mohon info ketersediaan unit dan tarifnya.`)} {...external}>
                  Booking via WhatsApp
                </Action>
                <Action variant="outline" onClick={() => onBook({ service: 'rental', vehicle: vehicle.id })}>Hitung estimasi</Action>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Field({ label, children, wide = false }) {
  return (
    <label className={`field${wide ? ' field--wide' : ''}`}>
      <span>{label}</span>
      {children}
    </label>
  );
}

function Booking({ booking, setBooking, sectionRef }) {
  const today = localToday();
  const service = services.find(({ id }) => id === booking.service);
  const vehicle = fleet.find(({ id }) => id === booking.vehicle);
  const days = rentalDays(booking.start, booking.end);

  function update(event) {
    const { name, value } = event.target;
    setBooking((current) => ({ ...current, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    window.open(whatsappLink(bookingMessage(booking, service, vehicle, days)), '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="booking" className="section section--teal booking" ref={sectionRef} aria-labelledby="booking-title" tabIndex={-1}>
      <SectionHead
        id="booking-title"
        eyebrow="ONLINE BOOKING"
        title="Booking online, konfirmasi lewat WhatsApp."
        intro="Isi detail perjalanan untuk melihat estimasi sewa. Admin akan mengonfirmasi ketersediaan unit, rute, dan total biaya."
      />
      <form className="booking-form" onSubmit={submit}>
        <Field label="Layanan">
          <select name="service" value={booking.service} onChange={update}>
            {services.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </select>
        </Field>
        <Field label="Kendaraan">
          <select name="vehicle" value={booking.vehicle} onChange={update}>
            {fleet.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
        </Field>
        {booking.service === 'rental' && (
          <Field label="Opsi sewa">
            <select name="driver" value={booking.driver} onChange={update}>
              <option>Lepas kunci</option>
              <option>Dengan driver</option>
            </select>
          </Field>
        )}
        <Field label="Tanggal mulai">
          <input type="date" name="start" value={booking.start} min={today} onChange={update} required />
        </Field>
        <Field label="Tanggal selesai">
          <input type="date" name="end" value={booking.end} min={booking.start || today} onChange={update} required />
        </Field>
        <Field label="Jam penjemputan">
          <input type="time" name="time" value={booking.time} onChange={update} required />
        </Field>
        <Field label="Lokasi penjemputan">
          <input type="text" name="pickup" value={booking.pickup} onChange={update} autoComplete="street-address" required />
        </Field>
        <Field label="Tujuan / area pemakaian">
          <input type="text" name="destination" value={booking.destination} onChange={update} required />
        </Field>
        <Field label="Nama pemesan">
          <input type="text" name="name" value={booking.name} onChange={update} autoComplete="name" required />
        </Field>
        <Field label="Catatan (opsional)" wide>
          <textarea name="notes" value={booking.notes} onChange={update} rows={3} />
        </Field>
        <div className="booking-summary" aria-live="polite">
          <span>Estimasi sewa</span>
          <strong>{days ? formatRupiah(vehicle.dailyRate * days) : '—'}</strong>
          <small>
            {days
              ? `${days} hari × ${formatRupiah(vehicle.dailyRate)}/hari. Biaya rute dikonfirmasi admin.`
              : 'Pilih tanggal mulai dan selesai untuk melihat estimasi.'}
          </small>
        </div>
        <button className="action action--accent booking-submit" type="submit">
          Konfirmasi via WhatsApp <MessageCircle aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}

const evStats = [
  ['540 km', 'Jarak tempuh (CLTC)'],
  ['7 kursi', 'Medium Electric MPV'],
  ['8 tahun', 'Garansi baterai / 500.000 km'],
  ['160 km/jam', 'Kecepatan maksimum'],
];

const evBenefits = [
  { icon: Leaf, title: 'Tanpa emisi gas buang', text: 'Mendukung target keberlanjutan perusahaan dan kualitas udara kota.' },
  { icon: Volume2, title: 'Kabin senyap dan nyaman', text: 'Motor listrik dan Active Comfort Suspension membuat perjalanan lebih tenang.' },
  { icon: Wrench, title: 'Perawatan lebih sederhana', text: 'Tanpa oli mesin dan transmisi konvensional untuk operasional yang lebih praktis.' },
];

const evSolutions = ['Antar-jemput karyawan', 'Kendaraan operasional dan tamu perusahaan', 'Armada eksekutif', 'Kemitraan pengemudi ride-hailing'];

function EvMobility() {
  return (
    <section id="ev" className="section ev" aria-labelledby="ev-title" tabIndex={-1}>
      <div className="ev-intro">
        <SectionHead
          id="ev-title"
          eyebrow="EV MOBILITY SOLUTION"
          title="Mobilitas listrik untuk individu dan perusahaan."
          intro="Aletra L8 EV adalah Medium Electric MPV 7 kursi dengan kabin lega untuk perjalanan keluarga, bisnis, dan operasional armada."
        />
        <dl className="ev-stats">
          {evStats.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}
        </dl>
      </div>
      <div className="ev-grid">
        {evBenefits.map(({ icon: Icon, title, text }) => (
          <article className="ev-benefit" key={title}>
            <span className="icon-badge icon-badge--accent"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
        <article className="ev-solution">
          <h3>Solusi mobilitas perusahaan</h3>
          <ul className="check-list check-list--light">
            {evSolutions.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}
          </ul>
          <Action href="#korporat" variant="light">Diskusikan kerja sama fleet</Action>
        </article>
      </div>
    </section>
  );
}

const ownershipSteps = [
  ['Daftar & verifikasi', 'Isi form calon mitra dan ikuti verifikasi data oleh tim Sinergi.'],
  [`DP ${formatRupiah(ownership.deposit)}`, 'Mulai operasional tanpa investasi kendaraan yang besar.'],
  [`Setoran ${formatRupiah(ownership.daily)}/hari`, `Setoran harian selama ${ownership.years} tahun masa kemitraan.`],
  ['Kendaraan milik mitra', `Setelah kewajiban ${ownership.years} tahun selesai, kendaraan menjadi milik mitra.`],
];

const requirements = ['Mengisi form calon mitra Sinergi', 'Mengikuti verifikasi data oleh tim Sinergi', `Menyiapkan DP ${formatRupiah(ownership.deposit)} setelah lolos verifikasi`];

function DriveToOwn() {
  return (
    <section id="drive-to-own" className="section section--teal drive" aria-labelledby="drive-title" tabIndex={-1}>
      <div className="drive-copy">
        <SectionHead
          id="drive-title"
          eyebrow="SINERGI DRIVE TO OWN"
          title="Berkendara, bertumbuh, lalu memiliki."
          intro="Program kemitraan pengemudi untuk mengoperasikan Aletra L8 EV sambil membangun kepemilikan kendaraan."
        />
        <ol className="drive-steps">
          {ownershipSteps.map(([title, text], index) => (
            <li key={title}>
              <span aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </div>
      <div className="drive-aside">
        <div className="drive-requirements">
          <h3><ClipboardCheck aria-hidden="true" /> Persyaratan pendaftaran</h3>
          <ul className="check-list check-list--light">
            {requirements.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}
          </ul>
        </div>
        <div className="card-actions">
          <Action href={partnerFormUrl} variant="accent" {...external}>Isi Form Registrasi Mitra</Action>
          <Action href={whatsappLink('Halo Sinergi, saya ingin bertanya tentang program Sinergi Drive to Own.')} variant="light" {...external}>
            Tanya via WhatsApp
          </Action>
        </div>
      </div>
    </section>
  );
}

const corporateOfferings = [
  { icon: Building2, title: 'Rental jangka panjang', text: 'Kontrak kendaraan untuk perusahaan, instansi pemerintah, dan kebutuhan proyek.' },
  { icon: Users, title: 'Transportasi karyawan & tamu', text: 'Antar-jemput terjadwal, airport transfer, dan executive car service.' },
  { icon: BatteryCharging, title: 'Armada listrik', text: 'Aletra L8 EV untuk operasional perusahaan yang lebih bersih.' },
  { icon: Wrench, title: 'Pengelolaan armada', text: 'Operasional kendaraan dikelola tim Sinergi sehingga bisnis Anda tetap fokus.' },
];

const corporateSupport = ['Perawatan berkala', 'Asuransi komprehensif', 'Mobil pengganti', 'Perpanjangan STNK', 'Bantuan darurat 24 jam'];

function CorporatePartnership() {
  return (
    <section id="korporat" className="section section--light corporate" aria-labelledby="korporat-title" tabIndex={-1}>
      <SectionHead
        id="korporat-title"
        eyebrow="CORPORATE PARTNERSHIP"
        title="Mitra armada untuk perusahaan dan instansi."
        intro="Kerja sama fleet yang fleksibel dengan dukungan operasional dari Sinergi."
      />
      <div className="corporate-grid">
        {corporateOfferings.map(({ icon: Icon, title, text }) => (
          <article className="service-card" key={title}>
            <span className="icon-badge"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="corporate-cta">
        <div>
          <h3>Sudah termasuk dalam kerja sama</h3>
          <ul className="pill-list">{corporateSupport.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="card-actions">
          <Action href={whatsappLink('Halo Sinergi, saya ingin mendiskusikan kerja sama armada untuk perusahaan.')} {...external}>
            Ajukan Kerja Sama
          </Action>
          <Action href={emailLink('Proposal kerja sama armada Sinergi')} variant="light">Kirim Proposal via Email</Action>
        </div>
      </div>
    </section>
  );
}

export default function Mobility() {
  const [booking, setBooking] = useState(initialBooking);
  const bookingSection = useRef(null);

  function book(selection) {
    setBooking((current) => ({ ...current, ...selection }));
    bookingSection.current.scrollIntoView({ block: 'start' });
    bookingSection.current.querySelector('select').focus({ preventScroll: true });
  }

  return (
    <>
      <Services onBook={book} />
      <Fleet onBook={book} />
      <Booking booking={booking} setBooking={setBooking} sectionRef={bookingSection} />
      <EvMobility />
      <DriveToOwn />
      <CorporatePartnership />
    </>
  );
}
