import { Users, Sparkles, Handshake, Building2 } from 'lucide-react';
import { IMG, bg } from '../config';
const F = [[Users, 'Equipe especializada'], [Sparkles, 'Qualidade no acabamento'], [Handshake, 'Compromisso com o cliente'], [Building2, 'Atendimento residencial e empresarial']];
export default function About() {
  return (
    <section id="sobre" className="sec">
      <div className="head left reveal">
        <h2>Mais do que limpeza, <em>cuidado</em> com cada detalhe.</h2>
        <p>A Avelar Clean atua com limpeza profissional de vidros, fachadas e placas solares, em serviços residenciais, comerciais e empresariais.</p>
      </div>
      <div className="about reveal">
        <div className="card-dark"><p>Cada atendimento é pensado para o seu espaço: vidros limpos, acabamento cuidadoso e atenção ao que importa para você.</p><a className="btn white" href="#agendamento">Agendar atendimento</a></div>
        <div className="photo" style={bg(IMG.about)} role="img" aria-label="Profissional limpando vidros" />
        <ul className="card-light">{F.map(([I, t]) => <li key={t}><I size={20} strokeWidth={1.6} />{t}</li>)}</ul>
      </div>
    </section>
  );
}
