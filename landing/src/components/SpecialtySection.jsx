import FeatureCard from './FeatureCard.jsx'
import { specialties } from '../data/content.js'

export default function SpecialtySection() {
  return (
    <section id="especialidades" className="mx-auto max-w-6xl px-6 pb-8 pt-24">
      <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">Especialidades.</h2>
      <p className="mt-3 text-lg text-mute">Elige y agenda en segundos.</p>
      <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-14 pb-6 md:grid-cols-3 lg:grid-cols-5">
        {specialties.map(({ icon, name }) => (
          <FeatureCard key={name} icon={icon} title={name} action="Agendar" />
        ))}
      </ul>
    </section>
  )
}
