import { useApp } from '../context/AppContext'
import Mascot from './Mascot'

const NAV_ITEMS = [
  {
    id: 'generate',
    label: 'Générer',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
    ),
  },
  {
    id: 'history',
    label: 'Historique',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 'settings',
    label: 'Paramètres',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
]

export default function Sidebar() {
  const { page, setPage, settings, user, logout } = useApp()
  const initials = settings.creatorName
    ? settings.creatorName.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    : '?'

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-[220px] flex-shrink-0 bg-white border-r border-stone-200 h-screen sticky top-0">
        {/* Logo */}
        <div className="h-14 flex items-center gap-2 px-5 border-b border-stone-200">
          <Mascot mood="happy" className="w-7 h-7 flex-shrink-0" />
          <span className="font-display text-xl text-[#202020] tracking-wide leading-none mt-0.5">Soulage</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                page === item.id
                  ? 'bg-[#F6C324]/20 text-[#202020] font-semibold'
                  : 'text-stone-500 hover:bg-stone-50 hover:text-stone-700'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-stone-200 space-y-1">
          <button
            onClick={() => setPage('settings')}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-stone-50 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-stone-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
              {settings.logoUrl
                ? <img src={settings.logoUrl} alt="" className="w-full h-full object-cover" />
                : <span className="text-xs font-semibold text-stone-600">{initials}</span>}
            </div>
            <div className="text-left min-w-0">
              <p className="text-xs font-medium text-stone-800 truncate">
                {settings.creatorName || user?.email || 'Mon profil'}
              </p>
              <p className="text-xs text-stone-400 truncate">Paramètres</p>
            </div>
          </button>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-stone-400 hover:bg-stone-50 hover:text-stone-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="text-xs font-medium">Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-stone-200 flex">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
              page === item.id ? 'text-[#202020] font-semibold' : 'text-stone-400'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>
    </>
  )
}
