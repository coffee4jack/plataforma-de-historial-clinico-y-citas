import { useEffect, useState } from 'react'

const enlaces = [['Servicios', '#servicios'], ['Especialidades', '#especialidades'], ['Personal de salud', '#personal'], ['Seguridad', '#seguridad']]
const especialidades = [['🩺', 'Medicina general'], ['👶', 'Pediatría'], ['❤️', 'Cardiología'], ['🧴', 'Dermatología'], ['🤰', 'Ginecología'], ['🧪', 'Laboratorio']]
const servicios = [
  ['Citas en línea', 'Agenda con tu médico sin hacer fila.', 'Disponible'],
  ['Pagos desde el teléfono', 'Paga tu consulta antes de salir de casa.', 'Disponible'],
  ['Expediente único', 'Consultas, resultados y recetas en un solo lugar.', 'Nuevo'],
  ['Interconsultas', 'Sigue cada derivación entre especialidades.', 'Nuevo'],
  ['Escáner de documentos', 'Escanea recetas y resultados; la app lee el texto.', 'Nuevo'],
  ['Recordatorios de recetas', 'Avisos para tomar tu medicamento a tiempo.', 'Nuevo'],
  ['Disponibilidad de medicamentos', 'Consulta en qué farmacia hay existencias.', 'Pronto'],
  ['Asistente para médicos', 'Búsqueda inteligente dentro del expediente del paciente.', 'Pronto'],
]
const personal = [
  ['Agenda y pacientes', 'Citas del día y búsqueda de pacientes en un solo panel.'],
  ['Expediente completo', 'Antecedentes, signos vitales, resultados e interconsultas.'],
  ['Acceso con trazabilidad', 'Cada consulta al expediente queda registrada.'],
]
const cinta = ['Citas sin filas', 'Expediente único', 'Recetas con recordatorio', 'Pagos desde el teléfono', 'Interconsultas al día']

function Luces() {
  return ['var(--luz-1)', 'var(--luz-2)', 'var(--luz-3)', 'var(--luz-4)'].map((c, i) => (
    <div key={c} className="luz" aria-hidden="true" style={{ background: c, animationDelay: `${-i * 14}s` }} />
  ))
}

function Telefono() {
  return (
    <div className="relative mx-auto w-72" aria-hidden="true">
      <div className="rounded-[2.4rem] border border-line bg-card p-5 shadow-2xl backdrop-blur-xl">
        <p className="text-sm text-mute">Bienvenida</p>
        <p className="text-xl font-extrabold">María López</p>
        <div className="mt-4 rounded-2xl bg-linear-to-br from-accent to-accent2 p-4 text-white">
          <p className="text-xs opacity-80">Tu próxima cita</p>
          <p className="mt-1 font-bold">Dr. Mario Cruz</p>
          <p className="text-sm opacity-90">Cardiología · 20 ene · 09:00</p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl border border-line p-3"><p className="text-mute">Recetas</p><p className="font-bold">1 vigente</p></div>
          <div className="rounded-xl border border-line p-3"><p className="text-mute">Consultas</p><p className="font-bold">4 en total</p></div>
        </div>
      </div>
      <span className="absolute -left-6 top-10 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white shadow-lg">Cita confirmada ✓</span>
      <span className="absolute -right-4 bottom-12 rounded-full border border-line bg-card px-3 py-1 text-xs font-bold backdrop-blur-xl">Receta nueva</span>
    </div>
  )
}

function Boton({ href = '#', suave, children }) {
  const base = 'inline-flex items-center rounded-full px-6 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
  return <a href={href} className={`${base} ${suave ? 'border border-line text-ink hover:bg-card' : 'bg-accent text-white hover:brightness-110'}`}>{children}</a>
}

export default function App() {
  const [tema, setTema] = useState(() => {
    try { return localStorage.getItem('tema') || 'dark' } catch { return 'dark' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = tema
    try { localStorage.setItem('tema', tema) } catch { /* sin almacenamiento */ }
  }, [tema])

  return (
    <>
      <Luces />
      <div className="bg-accent px-4 py-2 text-center text-xs font-semibold text-white">Agenda tu cita sin hacer fila · Proyecto en desarrollo</div>

      <header className="sticky top-0 z-10 border-b border-line bg-bg/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-extrabold">Salud<span className="text-accent">HN</span></a>
          <nav className="hidden gap-8 text-sm font-medium text-mute md:flex">
            {enlaces.map(([t, h]) => <a key={h} href={h} className="hover:text-ink">{t}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setTema(tema === 'dark' ? 'light' : 'dark')} aria-label="Cambiar tema" className="grid size-10 place-items-center rounded-full border border-line hover:bg-card">
              {tema === 'dark' ? '☀️' : '🌙'}
            </button>
            <Boton>Descargar app</Boton>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="mb-4 inline-block rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold text-accent">Salud digital para Honduras</p>
            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">Tu salud, sin filas y en un solo lugar.</h1>
            <p className="mt-6 max-w-md text-lg text-mute">Agenda y paga desde el teléfono. Tu expediente te acompaña a cualquier hospital y los médicos lo encuentran en segundos.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Boton>Descargar para Android</Boton><Boton suave href="#servicios">Ver servicios</Boton></div>
          </div>
          <Telefono />
        </section>

        <section id="especialidades" className="mx-auto max-w-6xl px-6 py-10">
          <h2 className="text-2xl font-extrabold">Especialidades</h2>
          <ul className="mt-6 grid grid-cols-3 gap-4 md:grid-cols-6">
            {especialidades.map(([ic, n]) => (
              <li key={n} className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-card p-4 text-center backdrop-blur-xl transition-transform hover:-translate-y-1">
                <span className="grid size-14 place-items-center rounded-full bg-accent/15 text-2xl">{ic}</span>
                <span className="text-sm font-semibold">{n}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-6 py-10 md:grid-cols-2">
          {[['Expediente', 'Todo tu historial médico, ordenado', 'Consultas por especialidad, resultados, recetas e interconsultas.'], ['Recetas', 'Nunca olvides un medicamento', 'Escanea la receta y la app programa los recordatorios.']].map(([e, t, d], i) => (
            <article key={e} className={`rounded-3xl border border-line p-8 backdrop-blur-xl ${i ? 'bg-linear-to-br from-accent2/25 to-transparent' : 'bg-linear-to-br from-accent/25 to-transparent'}`}>
              <p className="text-xs font-bold text-accent">{e.toUpperCase()}</p>
              <h3 className="mt-2 text-2xl font-extrabold">{t}</h3>
              <p className="mt-3 max-w-sm text-mute">{d}</p>
              <div className="mt-6"><Boton suave href="#servicios">Ver más</Boton></div>
            </article>
          ))}
        </section>

        <div className="overflow-hidden border-y border-line py-4" aria-hidden="true">
          <div className="marquee flex w-max gap-10 whitespace-nowrap text-sm font-bold text-mute">
            {[...cinta, ...cinta, ...cinta, ...cinta].map((t, i) => <span key={i}>{t} ⚡</span>)}
          </div>
        </div>

        <section id="servicios" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-extrabold">Servicios</h2>
          <p className="mt-2 text-mute">Lo que ya puedes hacer y lo que viene.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {servicios.map(([t, d, b]) => (
              <li key={t} className="relative rounded-2xl border border-line bg-card p-5 backdrop-blur-xl transition-transform hover:-translate-y-1">
                <span className={`absolute right-4 top-4 rounded-full px-2 py-0.5 text-[11px] font-bold ${b === 'Pronto' ? 'bg-amber-500/20 text-amber-500' : 'bg-accent/20 text-accent'}`}>{b}</span>
                <h3 className="mt-6 font-bold">{t}</h3>
                <p className="mt-2 text-sm text-mute">{d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="grid items-center gap-8 rounded-3xl border border-line bg-linear-to-br from-accent/30 to-accent2/20 p-8 backdrop-blur-xl md:grid-cols-2 md:p-12">
            <div>
              <p className="text-xs font-bold text-accent">DESTACADO</p>
              <h2 className="mt-2 text-3xl font-extrabold">Escanea tus documentos y deja que la app lea por ti</h2>
              <p className="mt-3 text-mute">Fotografía una receta o un resultado: se le asigna un título y, si es una receta, se programan los recordatorios.</p>
              <div className="mt-6"><Boton>Probar la app</Boton></div>
            </div>
            <dl className="grid grid-cols-3 gap-3 text-center">
              {[['Sin filas', 'Citas desde casa'], ['24/7', 'Tu expediente'], ['1 solo', 'Historial']].map(([n, l]) => (
                <div key={n} className="rounded-2xl border border-line bg-bg/40 p-4"><dt className="text-xl font-extrabold">{n}</dt><dd className="text-xs text-mute">{l}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="personal" className="mx-auto max-w-6xl px-6 pb-20">
          <h2 className="text-3xl font-extrabold">Para el personal de salud</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {personal.map(([t, d]) => (
              <article key={t} className="rounded-2xl border border-line bg-card p-6 backdrop-blur-xl"><h3 className="font-bold">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></article>
            ))}
          </div>
        </section>

        <section id="seguridad" className="mx-auto max-w-3xl px-6 pb-24 text-center">
          <h2 className="text-3xl font-extrabold">Tu información de salud, bajo tu control</h2>
          <p className="mt-4 text-lg text-mute">SaludHN está en desarrollo. La app actual usa datos de ejemplo y almacenamiento local; la integración segura con un backend de salud está en la hoja de ruta.</p>
          <div className="mt-8 flex justify-center gap-3"><Boton>Descargar app</Boton><Boton suave href="#">Soy clínica u hospital</Boton></div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 text-sm sm:grid-cols-2 md:grid-cols-4">
          <div><p className="text-lg font-extrabold">Salud<span className="text-accent">HN</span></p><p className="mt-2 text-mute">Citas, pagos y expediente médico desde el teléfono.</p></div>
          {[['Producto', ['Citas', 'Expediente', 'Recetas']], ['Pacientes', ['Descargar app', 'Preguntas frecuentes', 'Ayuda']], ['Legal', ['Privacidad', 'Términos', 'Contacto']]].map(([t, ls]) => (
            <div key={t}><p className="font-bold">{t}</p><ul className="mt-3 space-y-2 text-mute">{ls.map((l) => <li key={l}><a href="#" className="hover:text-ink">{l}</a></li>)}</ul></div>
          ))}
        </div>
        <p className="border-t border-line py-5 text-center text-xs text-mute">© 2026 SaludHN. Proyecto en desarrollo.</p>
      </footer>
    </>
  )
}
