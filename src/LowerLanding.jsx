import { ArrowRight, Building2, CalendarRange, CircleDollarSign, Route } from 'lucide-react';
import { Action, asset, Copy } from './ui.jsx';
import './lower-landing.css';

const services = [
  {
    icon: CalendarRange,
    title: 'Rental Jangka Pendek',
    description: 'Sewa harian, mingguan, atau bulanan dengan pilihan kendaraan bersama pengemudi maupun lepas kunci.',
    tablet: 'Sewa harian, mingguan, atau bulanan dengan atau tanpa pengemudi.',
  },
  {
    icon: Building2,
    title: 'Rental Jangka Panjang',
    description: 'Kontrak kendaraan dan pengelolaan armada untuk perusahaan, instansi pemerintah, serta kebutuhan proyek.',
    tablet: 'Kontrak kendaraan untuk perusahaan, pemerintah, dan kebutuhan proyek.',
    mobile: 'Kontrak armada untuk perusahaan, pemerintah, dan proyek.',
  },
  {
    icon: CircleDollarSign,
    title: 'Ride-hailing & Rent-to-own',
    description: 'Kemitraan pengemudi melalui skema bagi hasil atau sewa menuju kepemilikan kendaraan.',
    tablet: 'Kemitraan pengemudi dengan bagi hasil atau sewa menuju kepemilikan.',
    mobile: 'Kemitraan pengemudi menuju kepemilikan kendaraan.',
  },
  {
    icon: Route,
    title: 'Layanan Transportasi',
    description: 'Antar-jemput antarlokasi, transfer bandara, dan layanan transportasi eksklusif yang terkelola.',
    tablet: 'Antar-jemput, transfer bandara, dan transportasi eksklusif.',
    mobile: 'Antar-jemput, transfer bandara, dan layanan eksklusif.',
  },
];

const steps = [
  {
    title: 'Daftar & verifikasi mitra',
    description: 'Lengkapi data dan proses verifikasi untuk memulai kemitraan.',
  },
  {
    title: 'Bayar DP Rp5,5 juta',
    description: 'Mulai operasional tanpa kebutuhan investasi kendaraan yang besar.',
  },
  {
    title: 'Setoran Rp455 ribu per hari',
    description: 'Setoran dilakukan setiap hari selama masa kemitraan lima tahun.',
  },
  {
    title: 'Kendaraan menjadi milik mitra',
    tablet: 'Milik mitra setelah 5 tahun',
    description: 'Setelah kewajiban lima tahun selesai, kendaraan beralih menjadi kepemilikan.',
  },
];

const driverPhoto = { '--lower-image': `url("${asset('sinergi-driver-2.jpg')}")` };
const contactPhoto = { '--lower-image': `url("${asset('sinergi-heading.jpg')}")` };

function CoreBusiness({ onService }) {
  return (
    <section className="lower-core" id="layanan" aria-labelledby="lower-core-title" tabIndex={-1}>
      <header className="lower-core-header">
        <div className="lower-core-heading">
          <p className="lower-eyebrow">CORE BUSINESS</p>
          <h2 id="lower-core-title">
            <Copy
              desktop="Solusi rental dan armada untuk setiap perjalanan."
              mobile="Solusi rental untuk setiap perjalanan."
            />
          </h2>
        </div>
        <p className="lower-core-intro">
          <Copy
            desktop="Pilihan layanan yang fleksibel untuk individu, perusahaan, instansi pemerintah, dan mitra pengemudi."
            tablet="Layanan fleksibel untuk individu, perusahaan, pemerintah, dan mitra pengemudi."
            mobile="Untuk individu, perusahaan, pemerintah, dan mitra pengemudi."
          />
        </p>
      </header>
      <div className="lower-services">
        {services.map(({ icon: Icon, title, description, tablet, mobile }) => (
          <article className="lower-service" key={title}>
            <span className="lower-service-icon"><Icon aria-hidden="true" /></span>
            <div className="lower-service-copy">
              <h3>{title}</h3>
              <p><Copy desktop={description} tablet={tablet} mobile={mobile} /></p>
            </div>
            <button
              className="lower-service-button"
              type="button"
              aria-label={`Pelajari solusi: ${title}`}
              onClick={() => onService({ title, description })}
            >
              Pelajari solusi <ArrowRight size={16} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function WorkingApproach() {
  return (
    <section className="lower-approach" id="skema-mitra" aria-labelledby="lower-approach-title" tabIndex={-1}>
      <div className="lower-approach-copy">
        <p className="lower-eyebrow">SKEMA MITRA RENT-TO-OWN</p>
        <h2 id="lower-approach-title">Berkendara, bertumbuh, lalu memiliki.</h2>
        <p className="lower-approach-intro">
          <Copy
            desktop="Skema kepemilikan yang jelas untuk membantu mitra membangun aset produktif."
            tablet="Skema kepemilikan yang jelas untuk membangun aset produktif."
            mobile="Skema jelas untuk membangun aset produktif."
          />
        </p>
        <ol className="lower-steps" role="list">
          {steps.map(({ title, tablet, description }, index) => (
            <li key={title}>
              <span className="lower-eyebrow" aria-hidden="true">0{index + 1}</span>
              <div className="lower-step-copy">
                <h3><Copy desktop={title} tablet={tablet} /></h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="lower-approach-visual" style={driverPhoto}>
        <blockquote className="lower-quote">
          <span aria-hidden="true">“</span>
          <p>Dari mitra pengemudi menuju pemilik kendaraan.</p>
        </blockquote>
      </div>
    </section>
  );
}

function ContactCta({ onJoin }) {
  return (
    <section className="lower-contact" id="gabung" aria-labelledby="lower-contact-title" tabIndex={-1} style={contactPhoto}>
      <div className="lower-contact-copy">
        <p className="lower-eyebrow">GABUNG SEBAGAI MITRA</p>
        <h2 id="lower-contact-title">
          <Copy
            desktop="Siap memulai perjalanan menuju kepemilikan?"
            mobile="Siap menuju kepemilikan kendaraan?"
          />
        </h2>
        <p className="lower-contact-intro">
          <Copy
            desktop="Mulai dengan DP Rp5,5 juta, operasikan Aletra L8 EV, dan bangun aset melalui setoran harian yang terukur."
            tablet="Operasikan Aletra L8 EV dan bangun aset melalui skema setoran harian yang terukur."
            mobile="Operasikan Aletra L8 EV dan bangun aset melalui setoran harian yang terukur."
          />
        </p>
        <Action onClick={onJoin}>Gabung Jadi Mitra</Action>
      </div>
    </section>
  );
}

export default function LowerLanding({ onJoin, onService }) {
  return (
    <>
      <CoreBusiness onService={onService} />
      <WorkingApproach />
      <ContactCta onJoin={onJoin} />
    </>
  );
}
