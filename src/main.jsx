import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, MessageCircle, X } from 'lucide-react';
import { Action, asset } from './ui.jsx';
import { email, website, whatsappDisplay, whatsappLink } from './content.js';
import { useScrollReveal } from './motion.js';
import './site.css';
import UpperLanding from './UpperLanding.jsx';
import Mobility from './Mobility.jsx';
import Experience from './Experience.jsx';

const customerServiceLink = whatsappLink('Halo Sinergi, saya ingin bertanya tentang layanan Sinergi.');
const navLinks = [
  ['Tentang', '#tentang'],
  ['Layanan', '#layanan'],
  ['Armada', '#armada'],
  ['EV', '#ev'],
  ['Rent to Own', '#rent-to-own'],
  ['Korporat', '#korporat'],
  ['Kontak', '#kontak'],
];
const companyLinks = [
  ['Tentang Sinergi', '#tentang'],
  ['Layanan', '#layanan'],
  ['Armada', '#armada'],
  ['EV Mobility', '#ev'],
];
const programLinks = [
  ['Rent to Own', '#rent-to-own'],
  ['Kerja Sama Korporat', '#korporat'],
  ['Testimoni', '#testimoni'],
];
const tabletLinks = [...companyLinks.slice(0, 3), ...programLinks.slice(0, 3)];

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand--footer' : ''}`} href="#atas" aria-label="Sinergi Aletra — kembali ke atas">
      <img src={asset('sinergi-logo.png')} alt="Sinergi Aletra" width="660" height="176" />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function navigate(event) {
    if (!open) return;
    const destination = document.getElementById(event.currentTarget.hash.slice(1));
    destination?.focus({ preventScroll: true });
    setOpen(false);
  }

  return (
    <header id="atas" className="site-header" ref={header} data-scrolled={scrolled}>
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
        <Action href={customerServiceLink} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Booking</Action>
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
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Brand footer />
          <p className="footer-description">Rental kendaraan, layanan transportasi, dan solusi mobilitas listrik yang bergerak melampaui sewa menuju kepemilikan.</p>
          <p className="footer-tagline">
            Beyond Rent, Toward Mobility<br />
            {emailLink}<span className="footer-bullet">{'  •  '}</span><br className="footer-newline" />{websiteLink}
          </p>
        </div>
        <LinkGroup title="Perusahaan" links={companyLinks} className="footer-category" />
        <LinkGroup title="Program" links={programLinks} className="footer-category" />
        <LinkGroup title="Kontak" links={[[whatsappDisplay, customerServiceLink], [email, `mailto:${email}`], [website, `https://${website}/`]]} className="footer-contact" />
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

function App() {
  useScrollReveal();
  return (
    <>
      <a className="skip-link" href="#isi-utama">Lewati ke konten utama</a>
      <Header />
      <main id="isi-utama" tabIndex={-1}>
        <UpperLanding />
        <Mobility />
        <Experience />
      </main>
      <Footer />
      <a className="floating-whatsapp" href={customerServiceLink} target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp Customer Service">
        <MessageCircle aria-hidden="true" />
        <span>Chat CS</span>
      </a>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
