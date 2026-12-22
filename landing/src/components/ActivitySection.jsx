import Button from './Button.jsx'

export default function ActivitySection() {
  return (
    <section id="actividad" className="mx-auto max-w-6xl px-6 pb-20">
      <div className="rounded-[36px] bg-soft px-8 py-16 text-center md:px-16">
        <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Cuenta tus pasos hoy. Mañana, desde tu reloj.</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-mute">La app mide tus pasos aproximados con el sensor del teléfono. Estamos preparando la conexión con relojes inteligentes para recordatorios y alertas.</p>
        <div className="mt-8"><Button>Descargar app</Button></div>
      </div>
    </section>
  )
}
