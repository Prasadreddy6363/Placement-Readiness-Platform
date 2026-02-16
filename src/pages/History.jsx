import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { getHistory, clearHistory } from '../utils/analysis'
import { History as HistoryIcon, Trash2, ExternalLink, Calendar, Building2, AlertTriangle } from 'lucide-react'

function History() {
  const navigate = useNavigate()
  const [history, setHistory] = useState([])
  const [corruptedWarning, setCorruptedWarning] = useState(false)

  useEffect(() => {
    const historyData = getHistory()
    setHistory(historyData)
    
    // Check if there were corrupted entries
    const storedHistory = localStorage.getItem('placement_prep_history')
    if (storedHistory) {
      try {
        const parsed = JSON.parse(storedHistory)
        const validEntries = historyData.length
        const totalEntries = Array.isArray(parsed) ? parsed.length : 0
        if (totalEntries > validEntries) {
          setCorruptedWarning(true)
        }
      } catch {
        // If parsing fails, we already handled it in getHistory
      }
    }
  }, [])

  const handleViewResult = (item) => {
    navigate('/app/results', { state: { result: item } })
  }

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      clearHistory()
      setHistory([])
      setCorruptedWarning(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
          <HistoryIcon className="w-6 h-6" />
          Analysis History
        </h2>
        {history.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
          >
            <Trash2 className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      {/* Corrupted entry warning */}
      {corruptedWarning && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <div>
            <p className="text-amber-800 font-medium">Corrupted entries detected</p>
            <p className="text-amber-700 text-sm">One or more saved entries couldn't be loaded. They have been automatically cleaned up. Create a new analysis to continue.</p>
          </div>
        </div>
      )}

      {history.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <HistoryIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 mb-2">No analysis history yet</p>
              <p className="text-sm text-slate-400 mb-4">
                Analyze a job description to see it here
              </p>
              <button
                onClick={() => navigate('/app/practice')}
                className="text-[hsl(245,58%,51%)] hover:underline"
              >
                Go to Practice
              </button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <Card 
              key={item.id} 
              className="hover:border-indigo-200 cursor-pointer transition-colors"
              onClick={() => handleViewResult(item)}
            >
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-slate-900">
                        {item.role || 'Fresher Position'}
                      </h3>
                      <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-sm rounded">
                        {item.finalScore || item.readinessScore || 0}/100
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-2">
                      <span className="flex items-center gap-1">
                        <Building2 className="w-4 h-4" />
                        {item.company || 'Unknown Company'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <Calendar className="w-3 h-3" />
                      {formatDate(item.createdAt)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[hsl(245,58%,51%)]">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
                
                {/* Skills preview */}
                <div className="mt-4 flex flex-wrap gap-1">
                  {Object.entries(item.extractedSkills || {})
                    .filter(([category, skills]) => skills && skills.length > 0)
                    .slice(0, 3)
                    .map(([category, skills]) => (
                      <span 
                        key={category}
                        className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded"
                      >
                        {category}
                      </span>
                    ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default History
