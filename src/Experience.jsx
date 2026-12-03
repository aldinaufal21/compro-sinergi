import { Mail, MapPin, MessageCircle, Quote } from 'lucide-react';
import { Action, SectionHead, asset } from './ui.jsx';
import {
  address,
  email,
  faqs,
  gallery,
  mapsEmbedUrl,
  mapsUrl,
  testimonials,
  whatsappDisplay,
  whatsappLink,
} from './content.js';

const external = { target: '_blank', rel: 'noopener noreferrer' };

function Testimonials() {
  return (
    <section id="testimoni" className="section" aria-labelledby="testimoni-title" tabIndex={-1}>
      <SectionHead
        id="testimoni-title"
        eyebrow="CUSTOMER TESTIMONIALS"
        title="Pengalaman perjalanan bersama Sinergi."
        intro="Cerita pelanggan dan dokumentasi armada yang mendukung setiap perjalanan."
      />
      {testimonials.length > 0 ? (
        <div className="testimonial-grid">
          {testimonials.map(({ name, role, quote }) => (
            <figure className="testimonial" key={name}>
              <Quote aria-hidden="true" />
              <blockquote>{quote}</blockquote>
              <figcaption><strong>{name}</strong>{role}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="testimonial-invite">
          <Quote aria-hidden="true" />
          <div>
            <h3>Sudah bepergian bersama Sinergi?</h3>
            <p>Ceritakan pengalaman Anda kepada tim kami. Testimoni pelanggan akan ditampilkan di halaman ini.</p>
          </div>
          <Action href={whatsappLink('Halo Sinergi, saya ingin membagikan testimoni layanan Sinergi.')} variant="outline" {...external}>
            Kirim Testimoni
          </Action>
        </div>
      )}
      <h3 className="gallery-title">Galeri dokumentasi</h3>
      <div className="gallery">
        {gallery.map(({ image, alt, caption }) => (
          <figure key={image}>
            <div className="gallery-frame"><img src={asset(image)} alt={alt} loading="lazy" /></div>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="kontak" className="section section--light contact" aria-labelledby="kontak-title" tabIndex={-1}>
      <SectionHead
        id="kontak-title"
        eyebrow="CONTACT US"
        title="Hubungi tim Sinergi."
        intro="Customer Service siap membantu booking, kerja sama perusahaan, dan pendaftaran mitra."
      />
      <div className="contact-grid">
        <div className="contact-info">
          <a href={whatsappLink('Halo Sinergi, saya ingin bertanya tentang layanan Sinergi.')} {...external}>
            <MessageCircle aria-hidden="true" />
            <span><strong>WhatsApp Customer Service</strong>{whatsappDisplay}</span>
          </a>
          <a href={`mailto:${email}`}>
            <Mail aria-hidden="true" />
            <span><strong>Email</strong>{email}</span>
          </a>
          <a href={mapsUrl} {...external}>
            <MapPin aria-hidden="true" />
            <span><strong>Kantor</strong>{address}</span>
          </a>
        </div>
        <iframe className="contact-map" src={mapsEmbedUrl} title="Lokasi kantor Sinergi di Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <div className="faq">
        <h3>Pertanyaan yang sering diajukan</h3>
        {faqs.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function Experience() {
  return <><Testimonials /><Contact /></>;
}
