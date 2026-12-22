import Button from './Button.jsx'
import PhonePreview from './PhonePreview.jsx'

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-10">
      <div className="grid items-center gap-12 overflow-hidden rounded-[36px] bg-card px-8 py-16 text-white md:grid-cols-2 md:px-16 md:py-24">
        <div className="aparece">
          <p className="text-sm font-medium text-white/60">Salud digital para Honduras</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">Tu salud.<br />Sin filas.</h1>
          <p className="mt-6 max-w-md text-lg text-white/65">Agenda y paga desde el teléfono. Tu expediente te acompaña a cualquier hospital.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button>Descargar para Android</Button>
            <Button soft href="#modulos">Ver módulos</Button>
          </div>
        </div>
        <PhonePreview />
      </div>
    </section>
  )
}
