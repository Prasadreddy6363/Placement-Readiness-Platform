import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { LayoutDashboard, Code, ClipboardCheck, BookOpen, User, History, ListChecks, Lock } from 'lucide-react'

const navItems = [
  { to: '/app/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/app/practice', icon: Code, label: 'Practice' },
  { to: '/app/history', icon: History, label: 'History' },
  { to: '/app/assessments', icon: ClipboardCheck, label: 'Assessments' },
  { to: '/app/resources', icon: BookOpen, label: 'Resources' },
  { to: '/app/profile', icon: User, label: 'Profile' },
  { to: '/prp/07-test', icon: ListChecks, label: 'Test Checklist' },
  { to: '/prp/08-ship', icon: Lock, label: 'Ship Lock' }
]

function DashboardLayout() {
  const location = useLocation()
  
  // Check if current route is outside the main dashboard
  const isOutsideDashboard = location.pathname.startsWith('/prp/')
  
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 fixed h-full">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-slate-900">Placement Prep</h2>
        </div>
        <nav className="px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-[hsl(245,58%,51%)]'
                    : 'text-slate-600 hover:bg-slate-50'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 ml-64">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0">
          <h1 className="text-xl font-semibold text-slate-900">Placement Prep</h1>
          <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-slate-500" />
          </div>
        </header>

        {/* Page Content */}
        <main className={`p-8 ${isOutsideDashboard ? 'max-w-4xl mx-auto' : ''}`}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
