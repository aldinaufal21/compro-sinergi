import { CalendarClock, Headset, RefreshCw, ShieldCheck, WalletCards } from 'lucide-react';
import { Action, Copy, asset } from './ui.jsx';
import './upper-landing.css';

const slogan = 'BEYOND RENT TOWARD MOBILITY';

function Hero() {
  return (
    <section className="upper-hero" aria-labelledby="upper-hero-title">
      <div className="upper-hero-copy">
        <p className="upper-hero-eyebrow">{slogan}</p>
        <h1 id="upper-hero-title">
          <Copy desktop="Dari rental menuju kepemilikan kendaraan." mobile="Dari rental menuju kepemilikan." />
        </h1>
        <p className="upper-hero-description">
          <Copy
            desktop="Mulai dengan DP Rp5,5 juta dan setoran Rp455 ribu per hari selama 5 tahun—kendaraan kemudian menjadi milik mitra."
            mobile="DP Rp5,5 juta, setoran Rp455 ribu per hari selama 5 tahun—kendaraan menjadi milik mitra."
          />
        </p>
        <div className="upper-hero-actions">
          <Action href="#gabung">Gabung Jadi Mitra</Action>
          <Action href="#skema-mitra" variant="outline">Pelajari Skema</Action>
        </div>
        <p className="upper-hero-proof">
          <strong>DP Rp5,5 Juta</strong>
          <span>Rp455 Ribu / Hari &nbsp;•&nbsp; 5 Tahun</span>
        </p>
      </div>
      <div className="upper-hero-visual">
        <span className="upper-hero-dot" aria-hidden="true" />
        <span className="upper-hero-halo" aria-hidden="true" />
        <img className="upper-hero-vehicle" src={asset('aletra-cars-transparent.webp')} alt="Aletra L8 EV" fetchPriority="high" />
        <div className="upper-hero-daily">
          <span className="upper-hero-wallet"><WalletCards aria-hidden="true" /></span>
          <div className="upper-hero-daily-copy">
            <strong><Copy desktop="Rp455 ribu / hari" tablet="Rp455 ribu/hari" mobile="Rp455 ribu/hari" /></strong>
            <p><Copy desktop="Setoran selama 5 tahun" tablet="selama 5 tahun" mobile="setoran 5 tahun" /></p>
          </div>
        </div>
        <div className="upper-hero-deposit">
          <strong>DP Rp5,5 Juta</strong>
          <p><Copy desktop="Mulai kemitraan rent-to-own" tablet="Rp455 ribu/hari • 5 tahun" mobile="Rp455 ribu/hari • 5 tahun" /></p>
        </div>
        <p className="upper-hero-model" aria-hidden="true">ALETRA L8 EV</p>
      </div>
    </section>
  );
}

function BusinessSegments() {
  return (
    <ul id="keunggulan" className="upper-benefits" aria-label="Manfaat layanan">
      <li><CalendarClock aria-hidden="true" /> Fleksibel Harian–Tahunan</li>
      <li><ShieldCheck aria-hidden="true" /> Perawatan &amp; Asuransi</li>
      <li><RefreshCw aria-hidden="true" /> Mobil Pengganti</li>
      <li><Headset aria-hidden="true" /> <Copy desktop="Bantuan Darurat 24 Jam" tablet="Darurat 24 Jam" mobile="Darurat 24 Jam" /></li>
    </ul>
  );
}

function About() {
  return (
    <section id="tentang" className="upper-about" aria-labelledby="upper-about-title" tabIndex={-1}>
      <figure className="upper-about-visual">
        <img src={asset('sinergi-driver-1.jpg')} alt="Pengemudi bersama Aletra L8 EV" loading="lazy" />
        <figcaption className="upper-about-range">
          <strong>Hingga 540 km</strong>
          <span><Copy desktop="jangkauan Aletra L8 EV" mobile="jangkauan L8 EV" /></span>
        </figcaption>
      </figure>
      <div className="upper-about-copy">
        <p className="upper-about-eyebrow">{slogan}</p>
        <h2 id="upper-about-title">
          <Copy
            desktop="Lebih dari rental, kami adalah mitra operasional transportasi."
            tablet="Lebih dari rental, mitra operasional transportasi."
            mobile="Lebih dari rental, mitra operasional transportasi."
          />
        </h2>
        <p className="upper-about-description">
          <Copy
            desktop="SINERGI menyediakan rental kendaraan dan pengelolaan armada dengan dukungan perawatan berkala, asuransi komprehensif, mobil pengganti, perpanjangan STNK, dan bantuan darurat 24 jam."
            tablet="Rental kendaraan dan pengelolaan armada dengan perawatan berkala, asuransi komprehensif, mobil pengganti, perpanjangan STNK, dan bantuan darurat 24 jam."
            mobile="Rental dan pengelolaan armada dengan perawatan, asuransi, mobil pengganti, pengurusan STNK, dan bantuan darurat 24 jam."
          />
        </p>
        <dl className="upper-about-metrics">
          <div>
            <dt>Fleksibel</dt>
            <dd><Copy desktop="Harian, mingguan hingga tahunan" tablet="Harian hingga tahunan" mobile="Harian hingga tahunan" /></dd>
          </div>
          <div>
            <dt>24 Jam</dt>
            <dd><Copy desktop="Bantuan darurat operasional" tablet="Bantuan operasional" mobile="Bantuan operasional" /></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default function UpperLanding() {
  return <><Hero /><BusinessSegments /><About /></>;
}
