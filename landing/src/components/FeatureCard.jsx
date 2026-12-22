import Button from './Button.jsx'
import Icon from './Icon.jsx'

export default function FeatureCard({ icon, title, description, status, action = 'Ver más' }) {
  return (
    <li className="relative flex flex-col items-center rounded-[28px] bg-card px-7 pb-14 pt-10 text-center text-white">
      {status && <span className="absolute right-5 top-5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80">{status}</span>}
      <span className="text-white"><Icon name={icon} /></span>
      <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
      {description && <p className="mt-2 text-sm text-white/60">{description}</p>}
      <Button small className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">{action}</Button>
    </li>
  )
}
