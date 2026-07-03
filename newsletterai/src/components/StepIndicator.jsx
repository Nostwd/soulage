const STEPS = [
  { n: 1, label: 'Identité' },
  { n: 2, label: 'Mise en page' },
  { n: 3, label: 'Contenu' },
]

export default function StepIndicator({ current }) {
  return (
    <div className="flex items-center gap-0 mb-8">
      {STEPS.map((step, i) => (
        <div key={step.n} className="flex items-center">
          <div className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-200 flex-shrink-0 ${
                current === step.n
                  ? 'bg-stone-900 text-white'
                  : current > step.n
                  ? 'bg-stone-200 text-stone-500'
                  : 'bg-stone-100 text-stone-300 border border-stone-200'
              }`}
            >
              {current > step.n ? (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : step.n}
            </div>
            <span
              className={`text-sm transition-colors duration-200 ${
                current === step.n
                  ? 'font-medium text-stone-900'
                  : current > step.n
                  ? 'text-stone-400'
                  : 'text-stone-300'
              }`}
            >
              {step.label}
            </span>
          </div>

          {i < STEPS.length - 1 && (
            <div className={`w-8 h-px mx-3 flex-shrink-0 ${current > step.n ? 'bg-stone-300' : 'bg-stone-200'}`} />
          )}
        </div>
      ))}
    </div>
  )
}
