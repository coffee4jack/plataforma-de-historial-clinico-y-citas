import { useState } from 'react'

const Ic = ({ children }) => (
  <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
const I = {
  cal: <Ic><rect x="3" y="4" width="18" height="18" rx="3" /><path d="M16 2v4M8 2v4M3 10h18" /></Ic>,
  carpeta: <Ic><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></Ic>,
  scan: <Ic><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10" /></Ic>,
  pulso: <Ic><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></Ic>,
  reloj: <Ic><circle cx="12" cy="12" r="6" /><path d="M12 9v3l1.5 1.5M16.5 17.3 16 22H8l-.5-4.7M7.5 6.7 8 2h8l.5 4.7" /></Ic>,
  brillo: <Ic><path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></Ic>,
  camara: <Ic><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="14" r="3.5" /></Ic>,
  grafica: <Ic><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" /></Ic>,
  hoja: <Ic><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8" /></Ic>,
  maletin: <Ic><rect x="3" y="7" width="18" height="14" rx="3" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M12 11v6M9 14h6" /></Ic>,
  carita: <Ic><circle cx="12" cy="12" r="9" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></Ic>,
  corazon: <Ic><path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" /></Ic>,
  gota: <Ic><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /></Ic>,
  flor: <Ic><circle cx="12" cy="12" r="3" /><path d="M12 3a3 3 0 0 1 0 6M12 21a3 3 0 0 1 0-6M3 12a3 3 0 0 1 6 0M21 12a3 3 0 0 1-6 0" /></Ic>,
}

const enlaces = [['Especialidades', '#especialidades'], ['Módulos', '#modulos'], ['Actividad', '#actividad'], ['Seguridad', '#seguridad']]
const especialidades = [[I.maletin, 'Medicina general'], [I.carita, 'Pediatría'], [I.corazon, 'Cardiología'], [I.gota, 'Dermatología'], [I.flor, 'Ginecología']]
const modulos = [
  [I.cal, 'Citas', 'Próximas, pasadas y agendar en tres toques.', 'Disponible'],
  [I.carpeta, 'Expediente', 'Consultas, interconsultas, recetas y resultados.', 'Nuevo'],
  [I.scan, 'Documentos', 'Escanea una receta y la app lee el texto.', 'Nuevo'],
  [I.pulso, 'Actividad', 'Pasos aproximados con el sensor del teléfono.', 'Nuevo'],
  [I.reloj, 'Reloj inteligente', 'Pasos, recordatorios y alertas en tu muñeca.', 'Pronto'],
  [I.camara, 'Foto de tu comida', 'Calorías e información útil de lo que comes.', 'Pronto'],
  [I.grafica, 'Gráficas de salud', 'Tu peso, tu estatura y más, con su evolución.', 'Pronto'],
  [I.hoja, 'Recetas saludables', 'Ideas para comer mejor, a tu medida.', 'Pronto'],
  [I.brillo, 'Asistente para médicos', 'Búsqueda inteligente dentro del expediente.', 'Pronto'],
]
const filtros = ['Todos', 'Disponible', 'Nuevo', 'Pronto']

function Boton({ href = '#', suave, pequeno, children, className = '' }) {
  const tam = pequeno ? 'px-5 py-2 text-sm' : 'px-8 py-3.5 text-[15px]'
  const est = suave ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-accent text-white shadow-[0_8px_24px_-8px_rgba(0,113,227,0.8)] hover:bg-accent-hover'
  return <a href={href} className={`inline-flex items-center justify-center rounded-full font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${tam} ${est} ${className}`}>{children}</a>
}

// Card negra con botón azul que sobresale por el borde inferior.
function Carta({ icono, titulo, texto, etiqueta, accion = 'Ver más' }) {
  return (
    <li className="relative flex flex-col items-center rounded-[28px] bg-card px-7 pb-14 pt-10 text-center text-white">
      {etiqueta && <span className="absolute right-5 top-5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80">{etiqueta}</span>}
      <span className="text-white">{icono}</span>
      <h3 className="mt-6 text-xl font-semibold tracking-tight">{titulo}</h3>
      {texto && <p className="mt-2 text-sm text-white/60">{texto}</p>}
      <Boton pequeno className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">{accion}</Boton>
    </li>
  )
}

function Telefono() {
  const perim = 2 * Math.PI * 58
  return (
    <div className="mx-auto w-64 rounded-[2.6rem] bg-white p-5 text-ink shadow-2xl" aria-hidden="true">
      <p className="text-xs text-mute">Actividad de hoy</p>
      <div className="relative mx-auto mt-3 grid size-36 place-items-center">
        <svg width="144" height="144" className="absolute -rotate-90">
          <circle cx="72" cy="72" r="58" fill="none" stroke="#e8e8ed" strokeWidth="10" />
          <circle cx="72" cy="72" r="58" fill="none" stroke="#0071e3" strokeWidth="10" strokeLinecap="round" strokeDasharray={perim} strokeDashoffset={perim * 0.3} />
        </svg>
        <div className="text-center"><p className="text-2xl font-bold">4,320</p><p className="text-[11px] text-mute">de 6,000 pasos</p></div>
      </div>
      <div className="mt-4 rounded-2xl bg-soft p-3 text-xs"><p className="text-mute">Próxima cita</p><p className="font-semibold">Dr. Mario Cruz · Cardiología</p></div>
    </div>
  )
}

export default function App() {
  const [filtro, setFiltro] = useState('Todos')
  const lista = modulos.filter((m) => filtro === 'Todos' || m[3] === filtro)

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <a href="#" className="text-lg font-semibold tracking-tight">Salud<span className="text-accent">HN</span></a>
          <nav className="hidden gap-9 text-sm text-mute md:flex">{enlaces.map(([t, h]) => <a key={h} href={h} className="transition-colors hover:text-ink">{t}</a>)}</nav>
          <Boton pequeno>Descargar</Boton>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 pt-10">
          <div className="grid items-center gap-12 overflow-hidden rounded-[36px] bg-card px-8 py-16 text-white md:grid-cols-2 md:px-16 md:py-24">
            <div className="aparece">
              <p className="text-sm font-medium text-white/60">Salud digital para Honduras</p>
              <h1 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">Tu salud.<br />Sin filas.</h1>
              <p className="mt-6 max-w-md text-lg text-white/65">Agenda y paga desde el teléfono. Tu expediente te acompaña a cualquier hospital.</p>
              <div className="mt-9 flex flex-wrap gap-3"><Boton>Descargar para Android</Boton><Boton suave href="#modulos">Ver módulos</Boton></div>
            </div>
            <Telefono />
          </div>
        </section>

        <section id="especialidades" className="mx-auto max-w-6xl px-6 pb-8 pt-24">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Especialidades.</h2>
          <p className="mt-3 text-lg text-mute">Elige y agenda en segundos.</p>
          <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-14 pb-6 md:grid-cols-3 lg:grid-cols-5">
            {especialidades.map(([ic, n]) => <Carta key={n} icono={ic} titulo={n} accion="Agendar" />)}
          </ul>
        </section>

        <section id="modulos" className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm text-mute">Inicio / Módulos</p>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">Módulos.</h2>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar módulos">
              {filtros.map((f) => (
                <button key={f} type="button" role="tab" aria-selected={filtro === f} onClick={() => setFiltro(f)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${filtro === f ? 'bg-ink text-white' : 'bg-soft text-ink hover:bg-line/60'}`}>{f}</button>
              ))}
            </div>
            <p className="text-sm text-mute">Mostrando {lista.length} {lista.length === 1 ? 'módulo' : 'módulos'}</p>
          </div>
          <ul className="mt-12 grid gap-x-5 gap-y-14 pb-6 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map(([ic, t, d, b]) => <Carta key={t} icono={ic} titulo={t} texto={d} etiqueta={b} accion={b === 'Pronto' ? 'Avísame' : 'Ver más'} />)}
          </ul>
        </section>

        <section id="actividad" className="mx-auto max-w-6xl px-6 pb-20">
          <div className="rounded-[36px] bg-soft px-8 py-16 text-center md:px-16">
            <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Cuenta tus pasos hoy. Mañana, desde tu reloj.</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-mute">La app mide tus pasos aproximados con el sensor del teléfono. Estamos preparando la conexión con relojes inteligentes para recordatorios y alertas.</p>
            <div className="mt-8"><Boton>Descargar app</Boton></div>
          </div>
        </section>

        <section id="seguridad" className="mx-auto max-w-6xl px-6 pb-28">
          <div className="grid gap-5 md:grid-cols-2">
            {[['Pacientes', 'Explora las citas, el expediente y los documentos disponibles en la demostración.'], ['Personal de salud', 'Explora la vista de demostración para agenda y pacientes.']].map(([t, d]) => (
              <article key={t} className="rounded-[28px] bg-card p-10 text-white"><h3 className="text-3xl font-semibold tracking-tight">{t}</h3><p className="mt-3 max-w-sm text-white/65">{d}</p></article>
            ))}
          </div>
          <p className="mx-auto mt-14 max-w-2xl text-center text-lg text-mute">SaludHN está en desarrollo. La demostración usa datos ficticios y almacenamiento local; el backend, el cifrado en servidores y el registro de accesos aún no están implementados.</p>
        </section>
      </main>

      <footer className="bg-soft">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 text-sm sm:grid-cols-2 md:grid-cols-4">
          <div><p className="text-lg font-semibold">Salud<span className="text-accent">HN</span></p><p className="mt-2 text-mute">Citas, pagos y expediente médico desde el teléfono.</p></div>
          {[['Producto', ['Citas', 'Expediente', 'Actividad']], ['Soporte', ['Preguntas frecuentes', 'Ayuda', 'Contacto']], ['Legal', ['Privacidad', 'Términos']]].map(([t, ls]) => (
            <div key={t}><p className="font-semibold">{t}</p><ul className="mt-3 space-y-2 text-mute">{ls.map((l) => <li key={l}><a href="#" className="hover:text-ink">{l}</a></li>)}</ul></div>
          ))}
        </div>
        <p className="border-t border-line py-5 text-center text-xs text-mute">© 2026 SaludHN. Proyecto en desarrollo.</p>
      </footer>
    </>
  )
}
