import { useEffect, useState } from 'react';
import { Droplets, Menu, X } from 'lucide-react';
export const LINKS = [['inicio', 'Início'], ['servicos', 'Serviços'], ['sobre', 'Sobre nós'], ['agendamento', 'Agendamento'], ['contato', 'Contato']];
export default function Header() {
  const [open, setOpen] = useState(false), [sc, setSc] = useState(false);
  useEffect(() => {
    const f = () => setSc(window.scrollY > 40); f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  const close = () => setOpen(false);
  return (
    <header className={`hd ${sc ? 'sc' : ''} ${open ? 'open' : ''}`}>
      <a href="#inicio" className="logo" onClick={close}><Droplets size={20} />Avelar <b>Clean</b></a>
      <nav>
        {LINKS.map(([id, t]) => <a key={id} href={`#${id}`} onClick={close}>{t}</a>)}
        <a className="btn sm" href="#agendamento" onClick={close}>Solicitar orçamento</a>
      </nav>
      <button className="burger" aria-label="Abrir menu" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </header>
  );
}
