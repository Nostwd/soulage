import { AppProvider, useApp } from './context/AppContext'
import Sidebar from './components/Sidebar'
import GeneratePage from './pages/GeneratePage'
import HistoryPage from './pages/HistoryPage'
import SettingsPage from './pages/SettingsPage'
import AuthPage from './pages/AuthPage'

function AppInner() {
  const { page, user, login, authChecked } = useApp()

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#f5f4f0] flex items-center justify-center">
        <div className="w-4 h-4 rounded-full border-2 border-stone-300 border-t-stone-700 animate-spin" />
      </div>
    )
  }

  if (!user) {
    return <AuthPage onAuth={login} />
  }

  return (
    <div className="flex min-h-screen bg-[#f5f4f0]">
      <Sidebar />
      <main className="flex-1 overflow-auto pb-16 md:pb-0">
        {page === 'generate' && <GeneratePage />}
        {page === 'history'  && <HistoryPage />}
        {page === 'settings' && <SettingsPage />}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  )
}
