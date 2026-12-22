// import heroImage from '../assets/hero-saludhn.svg'

// ------ Contenido de las tarjetas de la sección hero ---------------
const cards = [
  { title: 'Lorem Upsum', description: 'Lorem ipsum dolor sit amet.' },
  // { title: 'Expediente', description: 'Tu información, siempre a mano.' },
  // { title: 'Actividad', description: 'Sigue tu actividad diaria.' },
]
// -------------------------------------------------------------------

export default function ImageCardsHero() {
  return (
    <section aria-label="Servicios de SaludHN" className="image-cards-hero relative isolate mt-12 min-h-[360px] overflow-hidden bg-[#09152b] sm:min-h-[420px]">
      <img src="https://images.pexels.com/photos/6477299/pexels-photo-6477299.jpeg" alt="" aria-hidden="true" className="image-cards-hero__image absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071326]/75 via-[#071326]/35 to-transparent" />
      <div className="relative mx-auto flex min-h-[360px] max-w-6xl flex-col justify-end gap-8 px-4 py-10 sm:min-h-[420px] sm:px-6 sm:py-12">
        <div className="max-w-xl text-white">
          {/* <p className="text-sm font-medium text-white/75">SaludHN en tu día a día</p> */}
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Todo lo que necesitas para cuidar tu salud.</h2>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {cards.map(({ title, description }) => (
            <article key={title} className="rounded-2xl border border-white/30 bg-white/90 p-5 text-ink shadow-xl backdrop-blur-md">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-mute">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
