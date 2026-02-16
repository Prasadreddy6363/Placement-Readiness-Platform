import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { isAllTestsPassed, getCompletedTestsCount, getTotalTestsCount } from '../utils/testChecklist'
import { Lock, Unlock, AlertTriangle, CheckCircle2, ArrowLeft } from 'lucide-react'

function ShipLock() {
  const navigate = useNavigate()
  const [allTestsPassed, setAllTestsPassed] = useState(false)
  const [completedCount, setCompletedCount] = useState(0)
  const [totalCount, setTotalCount] = useState(0)

  useEffect(() => {
    checkTestStatus()
  }, [])

  const checkTestStatus = () => {
    const passed = isAllTestsPassed()
    const completed = getCompletedTestsCount()
    const total = getTotalTestsCount()
    
    setAllTestsPassed(passed)
    setCompletedCount(completed)
    setTotalCount(total)
  }

  const goToTestChecklist = () => {
    navigate('/prp/07-test')
  }

  return (
    <div>
      <button 
        onClick={() => navigate('/app/dashboard')}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </button>

      <h2 className="text-2xl font-semibold text-slate-900 mb-6">Ship Readiness</h2>
      
      <div className="max-w-2xl">
        {!allTestsPassed ? (
          /* Locked State */
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-900">
                <Lock className="w-6 h-6" />
                Shipping Locked
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center gap-3 p-4 bg-red-100 rounded-lg">
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-red-900">Complete all tests before shipping</p>
                    <p className="text-red-700 text-sm mt-1">
                      {completedCount} of {totalCount} tests completed
                    </p>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-red-200">
                  <h3 className="font-medium text-slate-900 mb-3">What to do:</h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Complete all 10 tests in the Test Checklist</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Ensure each test passes without issues</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Return to this page once all tests are completed</span>
                    </li>
                  </ul>
                </div>
                
                <button
                  onClick={goToTestChecklist}
                  className="w-full flex items-center justify-center gap-2 bg-red-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-red-700 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Go to Test Checklist
                </button>
              </div>
            </CardContent>
          </Card>
        ) : (
          /* Unlocked State */
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-900">
                <Unlock className="w-6 h-6" />
                Ready to Ship!
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center gap-3 p-4 bg-green-100 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-green-900">All tests passed successfully</p>
                    <p className="text-green-700 text-sm mt-1">
                      {completedCount} of {totalCount} tests completed
                    </p>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <h3 className="font-medium text-slate-900 mb-3">Quality Assurance Summary:</h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Input validation working correctly</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>Data persistence and storage stable</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>User interface responsive and functional</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>No critical console errors detected</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <h3 className="font-medium text-amber-900 mb-2">Pre-Ship Checklist:</h3>
                  <ul className="space-y-1 text-amber-800 text-sm">
                    <li>• Verify all features work in production environment</li>
                    <li>• Test on different browsers and devices</li>
                    <li>• Confirm data privacy and security measures</li>
                    <li>• Review performance metrics</li>
                    <li>• Ensure backup and recovery procedures</li>
                  </ul>
                </div>
                
                <div className="text-center">
                  <p className="text-slate-600 mb-4">
                    Congratulations! The application has passed all quality assurance tests.
                  </p>
                  <button
                    onClick={() => navigate('/app/dashboard')}
                    className="inline-flex items-center gap-2 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                  >
                    Return to Dashboard
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default ShipLock