/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Juturu', 'system-ui', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      colors: {
        yellow:      '#F6C324',
        'yellow-dim':'#C49A1A',
        ink:         '#191919',   // littéral fixe (texte sur surfaces jaunes)
        'ink-2':     '#222222',
        'ink-3':     '#2A2A2A',
        // tokens pilotés par le thème (clair / sombre)
        base: 'rgb(var(--bg-rgb) / <alpha-value>)',   // fond de page
        cream:'rgb(var(--fg-rgb) / <alpha-value>)',   // texte / premier plan
        hair: 'rgb(var(--line) / <alpha-value>)',     // filets / bordures
        gold: 'rgb(var(--gold) / <alpha-value>)',     // accent texte
      },
      backdropBlur: { glass: '20px' },
      boxShadow: {
        'yellow-glow': '0 0 40px rgba(246,195,36,0.2)',
        'glass':       '0 4px 24px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
}
