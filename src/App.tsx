import { useEffect } from 'react'
import { router } from './utils/router'
import { LandingPage } from './pages/Landing'
import { LoginPage } from './pages/Login'
import { SignupPage } from './pages/Signup'
import { DashboardPage } from './pages/Dashboard'
import { TicketsPage } from './pages/Tickets'

function App() {
  useEffect(() => {
    // Register routes
    router.addRoute({ path: '/', component: LandingPage })
    router.addRoute({ path: '/auth/login', component: LoginPage })
    router.addRoute({ path: '/auth/signup', component: SignupPage })
    router.addRoute({ path: '/dashboard', component: DashboardPage, protected: true })
    router.addRoute({ path: '/tickets', component: TicketsPage, protected: true })

    // Trigger initial route
    const event = new Event('DOMContentLoaded')
    document.dispatchEvent(event)
  }, [])

  return <div id="root"></div>
}

export default App 