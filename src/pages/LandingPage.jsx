import { useNavigate } from 'react-router-dom'
import { Code, Video, BarChart3 } from 'lucide-react'

function LandingPage() {
  const navigate = useNavigate()

  const features = [
    {
      icon: Code,
      title: 'Practice Problems',
      description: 'Solve coding challenges tailored to your skill level'
    },
    {
      icon: Video,
      title: 'Mock Interviews',
      description: 'Practice with realistic interview scenarios'
    },
    {
      icon: BarChart3,
      title: 'Track Progress',
      description: 'Monitor your growth with detailed analytics'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Ace Your Placement
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Practice, assess, and prepare for your dream job
          </p>
          <button
            onClick={() => navigate('/app/dashboard')}
            className="bg-[hsl(245,58%,51%)] text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-[hsl(245,58%,46%)] transition-colors"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg border border-slate-200 text-center"
              >
                <div className="w-14 h-14 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-7 h-7 text-[hsl(245,58%,51%)]" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
