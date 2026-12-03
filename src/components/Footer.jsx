import { Droplets, Instagram, MessageCircle, Mail, MapPin } from 'lucide-react';
import { SITE, SERVICES } from '../config';
import { LINKS } from './Header';
import { whatsappUrl } from '../lib/booking';
export default function Footer() {
  return (
    <footer id="contato" className="ft">
      <div><a href="#inicio" className="logo"><Droplets size={20} />Avelar <b>Clean</b></a>
        <p>Limpeza profissional de vidros, fachadas e placas solares.</p></div>
      <div><h4>Navegação</h4>{LINKS.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}</div>
      <div><h4>Serviços</h4>{SERVICES.map((s) => <a key={s.id} href="#servicos">{s.name}</a>)}</div>
      <div><h4>Contato</h4>
        <a href={whatsappUrl('Olá!')} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp</a>
        {SITE.instagram && <a href={`https://instagram.com/${SITE.instagram}`} target="_blank" rel="noopener noreferrer"><Instagram size={16} />@{SITE.instagram}</a>}
        {SITE.email && <a href={`mailto:${SITE.email}`}><Mail size={16} />{SITE.email}</a>}
        {SITE.address && <span><MapPin size={16} />{SITE.address}</span>}</div>
    </footer>
  );
}
