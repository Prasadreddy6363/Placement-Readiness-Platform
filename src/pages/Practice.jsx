import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { analyzeJD, saveToHistory } from '../utils/analysis'
import { Briefcase, Building2, FileText, Sparkles, Loader2 } from 'lucide-react'

function Practice() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    jdText: ''
  })
  const [jdWarning, setJdWarning] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.jdText.trim()) {
      alert('Please paste a job description')
      return
    }

    setLoading(true)
    
    // Simulate processing time for better UX
    setTimeout(() => {
      const result = analyzeJD(formData.jdText, formData.company, formData.role)
      saveToHistory(result)
      setLoading(false)
      navigate('/app/results', { state: { result } })
    }, 800)
  }

  const handleChange = (field) => (e) => {
    const value = e.target.value
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Validate JD length
    if (field === 'jdText') {
      if (value.trim().length > 0 && value.trim().length < 200) {
        setJdWarning("This JD is too short to analyze deeply. Paste full JD for better output.")
      } else {
        setJdWarning('')
      }
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-slate-900 mb-6">Practice</h2>
      
      <div className="max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[hsl(245,58%,51%)]" />
              Analyze Job Description
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Company & Role */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <Building2 className="w-4 h-4 inline mr-1" />
                    Company Name (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={handleChange('company')}
                    placeholder="e.g., Google, Amazon"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(245,58%,51%)] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    <Briefcase className="w-4 h-4 inline mr-1" />
                    Role (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.role}
                    onChange={handleChange('role')}
                    placeholder="e.g., Software Engineer"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(245,58%,51%)] focus:border-transparent"
                  />
                </div>
              </div>

              {/* JD Text */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  <FileText className="w-4 h-4 inline mr-1" />
                  Job Description
                </label>
                <textarea
                  value={formData.jdText}
                  onChange={handleChange('jdText')}
                  placeholder="Paste the job description here..."
                  rows={12}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[hsl(245,58%,51%)] focus:border-transparent resize-none font-mono text-sm"
                  required
                />
                {jdWarning && (
                  <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-amber-800 text-sm">{jdWarning}</p>
                  </div>
                )}
                <p className="text-xs text-slate-500 mt-2">
                  {formData.jdText.length} characters • Paste the full JD for better analysis
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !formData.jdText.trim()}
                className="w-full flex items-center justify-center gap-2 bg-[hsl(245,58%,51%)] text-white py-3 px-6 rounded-lg font-medium hover:bg-[hsl(245,58%,46%)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Analyze & Generate Plan
                  </>
                )}
              </button>

              <p className="text-xs text-slate-500 text-center">
                Analysis is done locally • No data is sent to external servers
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Practice
