import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { getTestItemsWithStatus, updateTestItem, resetTestChecklist, getCompletedTestsCount, getTotalTestsCount } from '../utils/testChecklist'
import { CheckCircle2, Circle, RotateCcw, AlertTriangle } from 'lucide-react'

function TestChecklist() {
  const [testItems, setTestItems] = useState([])
  const [completedCount, setCompletedCount] = useState(0)
  const [totalCount, setTotalCount] = useState(0)

  useEffect(() => {
    loadChecklist()
  }, [])

  const loadChecklist = () => {
    const items = getTestItemsWithStatus()
    const completed = getCompletedTestsCount()
    const total = getTotalTestsCount()
    
    setTestItems(items)
    setCompletedCount(completed)
    setTotalCount(total)
  }

  const handleTestToggle = (itemId, currentStatus) => {
    updateTestItem(itemId, !currentStatus)
    loadChecklist()
  }

  const handleReset = () => {
    if (confirm('Are you sure you want to reset the checklist? All progress will be lost.')) {
      resetTestChecklist()
      loadChecklist()
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-slate-900 mb-6">Test Checklist</h2>
      
      {/* Summary */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Test Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-slate-900">
                Tests Passed: {completedCount} / {totalCount}
              </p>
              <p className="text-slate-600 mt-1">
                {Math.round((completedCount / totalCount) * 100)}% Complete
              </p>
            </div>
            <div className="flex items-center gap-4">
              {completedCount < totalCount && (
                <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-4 py-2 rounded-lg">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="font-medium">Fix issues before shipping.</span>
                </div>
              )}
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset checklist
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Test Items */}
      <Card>
        <CardHeader>
          <CardTitle>Quality Assurance Tests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {testItems.map((item) => (
              <div key={item.id} className="border border-slate-200 rounded-lg p-5 hover:border-slate-300 transition-colors">
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => handleTestToggle(item.id, item.completed)}
                    className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      item.completed
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    {item.completed && <CheckCircle2 className="w-4 h-4" />}
                  </button>
                  
                  <div className="flex-1">
                    <h3 className={`font-medium ${item.completed ? 'text-slate-900' : 'text-slate-700'}`}>
                      {item.title}
                    </h3>
                    
                    {item.howToTest && (
                      <details className="mt-2">
                        <summary className="text-sm text-slate-500 hover:text-slate-700 cursor-pointer">
                          How to test
                        </summary>
                        <p className="mt-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
                          {item.howToTest}
                        </p>
                      </details>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default TestChecklist