import { footerGroups } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="bg-soft">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 text-sm sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold">Salud<span className="text-accent">HN</span></p>
          <p className="mt-2 text-mute">Citas, pagos y expediente médico desde el teléfono.</p>
        </div>
        {footerGroups.map(({ title, links }) => (
          <div key={title}>
            <p className="font-semibold">{title}</p>
            <ul className="mt-3 space-y-2 text-mute">
              {links.map((label) => <li key={label}><a href="#" className="hover:text-ink">{label}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-line py-5 text-center text-xs text-mute">© 2026 SaludHN. Proyecto en desarrollo.</p>
    </footer>
  )
}
