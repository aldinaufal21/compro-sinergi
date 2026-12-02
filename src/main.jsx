import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X } from 'lucide-react';
import { Action, asset } from './ui.jsx';
import './site.css';
import UpperLanding from './UpperLanding.jsx';
import LowerLanding from './LowerLanding.jsx';

const email = 'operasional@sinergi.aletra.id';
const website = 'sinergi.aletra.id';
const navLinks = [
  ['Tentang', '#tentang'],
  ['Layanan', '#layanan'],
  ['Skema Mitra', '#skema-mitra'],
  ['Kontak', '#kontak'],
];
const companyLinks = [
  ['Tentang Kami', '#tentang'],
  ['Core Business', '#layanan'],
  ['Keunggulan', '#keunggulan'],
];
const contactLinks = [
  ['Konsultasi', contactEmail('Konsultasi layanan Sinergi Aletra')],
  ['Kemitraan', '#gabung'],
  ['Layanan Pelanggan', contactEmail('Layanan pelanggan Sinergi Aletra')],
];
const tabletLinks = [...companyLinks.slice(0, 2), contactLinks[1], navLinks[3]];
const partnership = {
  title: 'Gabung Jadi Mitra',
  description: 'Mulai dengan DP Rp5,5 juta dan setoran Rp455 ribu per hari selama 5 tahun. Hubungi tim operasional untuk informasi pendaftaran dan verifikasi mitra.',
  subject: 'Pendaftaran mitra rent-to-own Aletra L8 EV',
};

function contactEmail(subject) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand--footer' : ''}`} href="#atas" aria-label="Sinergi Aletra — kembali ke atas">
      <img src={asset('sinergi-logo.png')} alt="Sinergi Aletra" width="660" height="176" />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current.focus();
      }
    }
    function onPointerDown(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  function navigate(event) {
    if (!open) return;
    const destination = document.getElementById(event.currentTarget.hash.slice(1));
    destination?.focus({ preventScroll: true });
    setOpen(false);
  }

  return (
    <header id="atas" className="site-header" ref={header}>
      <Brand />
      <button
        ref={trigger}
        className="menu-trigger"
        type="button"
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={open}
        aria-controls="navigasi"
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="navigasi" className="site-nav" aria-label="Navigasi utama" data-open={open}>
        {navLinks.map(([label, href]) => <a key={href} href={href} onClick={navigate}>{label}</a>)}
        <Action href="#gabung" onClick={navigate}>Gabung Mitra</Action>
      </nav>
    </header>
  );
}

function LinkGroup({ title, links, className = '' }) {
  return (
    <div className={`footer-group ${className}`}>
      <h3>{title}</h3>
      {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
    </div>
  );
}

function Footer() {
  const emailLink = <a href={`mailto:${email}`}>{email}</a>;
  const websiteLink = <a href={`https://${website}/`}>{website}</a>;
  return (
    <footer id="kontak" className="site-footer" tabIndex={-1}>
      <div className="footer-top">
        <div className="footer-brand">
          <Brand footer />
          <p className="footer-description">Rental kendaraan dan pengelolaan armada yang bergerak melampaui sewa menuju mobilitas dan kepemilikan.</p>
          <p className="footer-tagline">
            Beyond Rent Toward Mobility<br />
            {emailLink}<span className="footer-bullet">{'  •  '}</span><br className="footer-newline" />{websiteLink}
          </p>
        </div>
        <LinkGroup title="Perusahaan" links={companyLinks} className="footer-category" />
        <LinkGroup title="Hubungi" links={contactLinks} className="footer-category" />
        <LinkGroup title="Kontak" links={[[email, `mailto:${email}`], [website, `https://${website}/`]]} className="footer-contact" />
        <nav className="footer-tablet-nav" aria-label="Tautan perusahaan">
          {tabletLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </div>
      <div className="footer-rule" />
      <div className="footer-bottom">
        <small>© 2026 Sinergi Aletra. All rights reserved.</small>
        <span className="footer-legal">Privacy Policy</span>
        <span className="footer-legal">Terms &amp; Conditions</span>
      </div>
    </footer>
  );
}

function ContactDialog({ details, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (details && !dialog.current.open) dialog.current.showModal();
  }, [details]);

  return (
    <dialog
      className="contact-dialog"
      ref={dialog}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}
    >
      {details && (
        <div className="dialog-content">
          <button className="dialog-close" type="button" aria-label="Tutup" onClick={() => dialog.current.close()}>
            <X aria-hidden="true" size={20} />
          </button>
          <h2 id="dialog-title">{details.title}</h2>
          <p>{details.description}</p>
          <Action href={contactEmail(details.subject ?? details.title)}>Hubungi lewat email</Action>
        </div>
      )}
    </dialog>
  );
}

function App() {
  const [details, setDetails] = useState(null);
  return (
    <>
      <a className="skip-link" href="#isi-utama">Lewati ke konten utama</a>
      <Header />
      <main id="isi-utama" tabIndex={-1}>
        <UpperLanding />
        <LowerLanding onJoin={() => setDetails(partnership)} onService={setDetails} />
      </main>
      <Footer />
      <ContactDialog details={details} onClose={() => setDetails(null)} />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
