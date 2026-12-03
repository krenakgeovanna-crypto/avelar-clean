import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES, bg } from '../config';
export default function Services({ onPick }) {
  const r = useRef(), d = useRef({ down: false, x: 0, l: 0, moved: false });
  const down = (e) => { if (e.pointerType === 'touch') return; d.current = { down: true, x: e.clientX, l: r.current.scrollLeft, moved: false }; };
  const move = (e) => { const s = d.current; if (!s.down) return; const dx = e.clientX - s.x; if (Math.abs(dx) > 4) s.moved = true; r.current.scrollLeft = s.l - dx; };
  const up = () => { d.current.down = false; };
  const go = (n) => r.current.scrollBy({ left: n * 320, behavior: 'smooth' });
  return (
    <section id="servicos" className="sec">
      <div className="head reveal">
        <h2>Conheça <em>nossos</em> serviços</h2>
        <p>Soluções profissionais para manter cada ambiente impecável.</p>
      </div>
      <div className="rail" ref={r} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}
        onClickCapture={(e) => { if (d.current.moved) { e.stopPropagation(); e.preventDefault(); d.current.moved = false; } }}>
        {SERVICES.map((s) => (
          <article key={s.id} className="card" style={bg(s.img)}>
            <div className="card-in">
              <h3>{s.name}</h3><p>{s.desc}</p>
              <button className="btn white" onClick={() => onPick(s.id)}>Conhecer</button>
            </div>
          </article>
        ))}
      </div>
      <div className="ctrl">
        <button aria-label="Anterior" onClick={() => go(-1)}><ArrowLeft size={18} /></button>
        <button aria-label="Próximo" onClick={() => go(1)}><ArrowRight size={18} /></button>
      </div>
    </section>
  );
}
