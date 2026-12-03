import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import { SERVICES } from '../config';
import { getAvailability, saveRequest, buildMessage, whatsappUrl } from '../lib/booking';
const empty = { service: '', date: '', time: '', name: '', phone: '', address: '', notes: '' };
export default function Booking({ service }) {
  const [f, setF] = useState(empty), [slots, setSlots] = useState([]), [sent, setSent] = useState(false);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  useEffect(() => { if (service) setF((p) => ({ ...p, service })); }, [service]);
  useEffect(() => { if (f.date) getAvailability(f.date).then(setSlots); }, [f.date]);
  const submit = (e) => {
    e.preventDefault();
    window.open(whatsappUrl(buildMessage(f)), '_blank', 'noopener');
    saveRequest(f); setSent(true);
  };
  return (
    <section id="agendamento" className="sec">
      <div className="head reveal"><h2>Solicite seu <em>agendamento</em></h2>
        <p>Envie os dados e fale direto com a Avelar Clean pelo WhatsApp. O horário só é confirmado após a aprovação do profissional.</p></div>
      <form className="form reveal" onSubmit={submit}>
        <label>Serviço
          <select required value={f.service} onChange={set('service')}><option value="">Selecione</option>{SERVICES.map((s) => <option key={s.id}>{s.id}</option>)}</select></label>
        <label>Data desejada
          <input type="date" required min={new Date().toISOString().slice(0, 10)} value={f.date} onChange={set('date')} /></label>
        {slots.length > 0 ? (
          <div className="slots" role="radiogroup" aria-label="Horários disponíveis">{slots.map((h) => <button type="button" key={h} className={f.time === h ? 'on' : ''} onClick={() => setF({ ...f, time: h })}>{h}</button>)}</div>
        ) : (
          <label>Horário de preferência
            <input type="time" value={f.time} onChange={set('time')} />
            <small>Sugestão sujeita à confirmação do profissional.</small></label>
        )}
        <label>Nome completo<input required autoComplete="name" value={f.name} onChange={set('name')} /></label>
        <label>Telefone<input required type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} /></label>
        <label className="wide">Endereço do atendimento<input required autoComplete="street-address" value={f.address} onChange={set('address')} /></label>
        <label className="wide">Observações<textarea rows="3" value={f.notes} onChange={set('notes')} /></label>
        <button className="btn wide" type="submit"><Send size={16} />Enviar solicitação pelo WhatsApp</button>
        {sent && <p className="ok wide" role="status">Mensagem preparada no WhatsApp. Seu horário será confirmado quando o profissional aceitar a solicitação.</p>}
      </form>
    </section>
  );
}
