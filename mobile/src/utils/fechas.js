const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const pad = (n) => String(n).padStart(2, '0');
const parse = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };

export const aISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dia = (iso) => parse(iso).getDate();
export const mesCorto = (iso) => MESES[parse(iso).getMonth()].slice(0, 3);
export const larga = (iso) => `${dia(iso)} de ${MESES[parse(iso).getMonth()]} de ${parse(iso).getFullYear()}`;
export const mesAnio = (iso) => { const d = parse(iso); const m = MESES[d.getMonth()]; return `${m[0].toUpperCase()}${m.slice(1)} ${d.getFullYear()}`; };
export const edad = (iso) => {
  const n = new Date(); const d = parse(iso);
  const e = n.getFullYear() - d.getFullYear();
  return n < new Date(n.getFullYear(), d.getMonth(), d.getDate()) ? e - 1 : e;
};
export const proximosDias = (n = 7) => Array.from({ length: n }, (_, k) => {
  const d = new Date(); d.setDate(d.getDate() + k + 1);
  return { iso: aISO(d), etiqueta: DIAS[d.getDay()], num: d.getDate() };
});
export const ultimosDias = (n = 7) => Array.from({ length: n }, (_, k) => {
  const d = new Date(); d.setDate(d.getDate() - (n - 1 - k));
  return { iso: aISO(d), letra: DIAS[d.getDay()][0].toUpperCase() };
});
