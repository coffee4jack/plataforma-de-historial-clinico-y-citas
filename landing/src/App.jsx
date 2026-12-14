const antes = ['Madrugar para hacer fila', 'Preguntar si ya tienes expediente', 'Cargar papeles y documentos', 'Hacer largas filas y pagar en caja']
const ahora = ['Agendas desde tu teléfono', 'Un solo historial para todos los hospitales', 'Tus resultados y recetas en la app', 'Pagas la cita desde tu teléfono']

const roles = [
  ['Pacientes', 'Citas, pagos, recetas y resultados. Tú decides qué hospital puede ver tu historial.'],
  ['Médicos', 'Un asistente busca en el expediente del paciente y responde con la fuente del dato.'],
  ['Recepción y caja', 'Agenda y cobros, sin acceso a diagnósticos.'],
  ['Emergencias', 'Ficha crítica con alergias, tipo de sangre y medicamentos, con registro de cada acceso.'],
]

function Telefono() {
  return (
    <div className="mx-auto w-64 rounded-[2.2rem] border-[10px] border-ink bg-paper p-4 shadow-xl" aria-hidden="true">
      <p className="font-display text-lg font-extrabold">Hola, María</p>
      <p className="mt-4 text-sm font-semibold">Próxima cita</p>
      <div className="mt-2 rounded-xl border-l-4 border-jade bg-white p-3">
        <p className="font-semibold">Dra. Ana Medina</p>
        <p className="text-sm text-mute">Medicina general</p>
        <p className="mt-1 text-sm font-semibold text-jade">Mañana 09:00 · Pagada</p>
      </div>
      <div className="mt-3 rounded-xl border-l-4 border-alert bg-white p-3">
        <p className="text-sm font-semibold text-alert">Ficha de emergencia</p>
        <p className="text-sm">Alergia: penicilina</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="font-display text-2xl font-extrabold">SaludHN</span>
        <nav className="flex gap-6 text-sm font-medium">
          <a href="#cambio" className="hover:text-jade">Qué cambia</a>
          <a href="#usuarios" className="hover:text-jade">Para quién</a>
          <a href="#seguridad" className="hover:text-jade">Seguridad</a>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-[1.05] md:text-6xl">Tu cita y tu historial, sin hacer fila.</h1>
            <p className="mt-6 max-w-md text-lg text-mute">Agenda y paga desde el teléfono. Tu expediente te acompaña a cualquier hospital, y los médicos lo encuentran en segundos.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#" className="rounded-xl bg-jade px-6 py-3 font-semibold text-white hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade">Descargar para Android</a>
              <a href="#usuarios" className="rounded-xl border border-ink/20 px-6 py-3 font-semibold hover:bg-mist">Soy médico o clínica</a>
            </div>
          </div>
          <Telefono />
        </section>

        <section id="cambio" className="bg-mist py-16">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-mute">Antes</h2>
              <ul className="mt-4 space-y-3 text-lg text-mute line-through decoration-mute/40">{antes.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold">Con SaludHN</h2>
              <ul className="mt-4 space-y-3 text-lg font-medium">{ahora.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="usuarios" className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-3xl font-extrabold">Cada persona ve solo lo que necesita</h2>
          <dl className="mt-8 divide-y divide-ink/10">
            {roles.map(([t, d]) => (
              <div key={t} className="grid gap-1 py-5 md:grid-cols-[14rem_1fr]">
                <dt className="font-display text-xl font-extrabold">{t}</dt>
                <dd className="max-w-xl text-mute">{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="seguridad" className="bg-ink py-16 text-paper">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="font-display text-3xl font-extrabold">Tus datos de salud, cifrados y bajo tu control</h2>
            <p className="mt-4 text-lg text-paper/80">La información se guarda cifrada en servidores propios, sin depender de la nube. Cada vez que alguien abre tu expediente queda registrado, y puedes verlo desde la app.</p>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-10 text-sm text-mute">© 2026 SaludHN. Proyecto en desarrollo.</footer>
    </>
  )
}
