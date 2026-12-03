import { IMG, bg } from '../config';
import { whatsappUrl } from '../lib/booking';
export default function CTA() {
  return (
    <section className="cta" style={bg(IMG.cta)}>
      <div className="reveal">
        <h2>Vamos deixar seu espaço <em>impecável?</em></h2>
        <p>Entre em contato com a Avelar Clean e solicite seu orçamento.</p>
        <a className="btn white" href={whatsappUrl('Olá! Gostaria de solicitar um orçamento.')} target="_blank" rel="noopener noreferrer">Falar pelo WhatsApp</a>
      </div>
    </section>
  );
}
