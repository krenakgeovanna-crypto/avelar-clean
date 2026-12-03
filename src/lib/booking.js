import { SITE } from '../config';
/* Futura integração Supabase:
   - tabela `solicitacoes` (id, servico, data, horario, nome, telefone, endereco, obs, status 'pendente'|'aceita'|'recusada')
   - tabela `horarios_disponiveis` (data, horario, ocupado)
   Basta trocar as duas funções abaixo por chamadas ao cliente Supabase. */
export async function getAvailability(/* date */) { return []; } // sem fonte real: nada é exibido como disponível
export async function saveRequest(/* data */) { return { saved: false }; }

export const buildMessage = (d) => [
  'Olá! Gostaria de solicitar um agendamento com a Avelar Clean.', '',
  `Serviço: ${d.service}`, `Data desejada: ${d.date.split('-').reverse().join('/')}`,
  `Horário de preferência: ${d.time || 'a combinar'}`, `Nome: ${d.name}`, `Telefone: ${d.phone}`,
  `Endereço: ${d.address}`, d.notes ? `Observações: ${d.notes}` : '', '',
  'Aguardo a confirmação.',
].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
export const whatsappUrl = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
