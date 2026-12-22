import { motion, useReducedMotion } from 'motion/react'

export default function PhonePreview() {
  const circumference = 2 * Math.PI * 58
  const progressOffset = circumference * (1 - 4320 / 6000)
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="mx-auto w-64 rounded-[2.6rem] bg-white p-5 text-ink shadow-2xl" aria-hidden="true">
      <p className="text-xs text-mute">Actividad de hoy</p>
      <div className="relative mx-auto mt-3 grid size-36 place-items-center">
        <svg width="144" height="144" className="absolute -rotate-90">
          <circle cx="72" cy="72" r="58" fill="none" stroke="#e8e8ed" strokeWidth="10" />
          <motion.circle
            cx="72"
            cy="72"
            r="58"
            fill="none"
            stroke="#0071e3"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: prefersReducedMotion ? progressOffset : circumference }}
            animate={{ strokeDashoffset: progressOffset }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </svg>
        <div className="text-center"><p className="text-2xl font-bold">4,320</p><p className="text-[11px] text-mute">de 6,000 pasos</p></div>
      </div>
      <div className="mt-4 rounded-2xl bg-soft p-3 text-xs"><p className="text-mute">Próxima cita</p><p className="font-semibold">Dr. Mario Cruz · Cardiología</p></div>
    </div>
  )
}
