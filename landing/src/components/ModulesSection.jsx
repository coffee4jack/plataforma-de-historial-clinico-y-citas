import { useState } from 'react'
import FeatureCard from './FeatureCard.jsx'
import { moduleFilters, modules } from '../data/content.js'

export default function ModulesSection() {
  const [filter, setFilter] = useState('Todos')
  const visibleModules = modules.filter((module) => filter === 'Todos' || module.status === filter)

  return (
    <section id="modulos" className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-sm text-mute">Inicio / Módulos</p>
      <h2 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">Módulos.</h2>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar módulos">
          {moduleFilters.map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={filter === option}
              onClick={() => setFilter(option)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${filter === option ? 'bg-ink text-white' : 'bg-soft text-ink hover:bg-line/60'}`}
            >
              {option}
            </button>
          ))}
        </div>
        <p className="text-sm text-mute">Mostrando {visibleModules.length} {visibleModules.length === 1 ? 'módulo' : 'módulos'}</p>
      </div>
      <ul className="mt-12 grid gap-x-5 gap-y-14 pb-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleModules.map(({ icon, title, description, status }) => (
          <FeatureCard
            key={title}
            icon={icon}
            title={title}
            description={description}
            status={status}
            action={status === 'Pronto' ? 'Avísame' : 'Ver más'}
          />
        ))}
      </ul>
    </section>
  )
}
