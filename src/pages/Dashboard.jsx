import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { Play } from 'lucide-react'

const skillData = [
  { subject: 'DSA', value: 75, fullMark: 100 },
  { subject: 'System Design', value: 60, fullMark: 100 },
  { subject: 'Communication', value: 80, fullMark: 100 },
  { subject: 'Resume', value: 85, fullMark: 100 },
  { subject: 'Aptitude', value: 70, fullMark: 100 },
]

const assessments = [
  { name: 'DSA Mock Test', date: 'Tomorrow', time: '10:00 AM' },
  { name: 'System Design Review', date: 'Wed', time: '2:00 PM' },
  { name: 'HR Interview Prep', date: 'Fri', time: '11:00 AM' },
]

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const activityDays = [true, true, false, true, true, false, true]

function CircularProgress({ value }) {
  const radius = 80
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div className="relative w-48 h-48">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="96"
          cy="96"
          r={radius}
          stroke="#e2e8f0"
          strokeWidth="12"
          fill="none"
        />
        <circle
          cx="96"
          cy="96"
          r={radius}
          stroke="hsl(245, 58%, 51%)"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-slate-900">{value}</span>
        <span className="text-sm text-slate-500">/ 100</span>
      </div>
    </div>
  )
}

function Dashboard() {
  return (
    <div>
      <h2 className="text-2xl font-semibold text-slate-900 mb-6">Dashboard</h2>
      
      {/* 2-column grid on desktop, single column on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Overall Readiness */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <CircularProgress value={72} />
            <p className="mt-4 text-sm text-slate-500">Readiness Score</p>
          </CardContent>
        </Card>

        {/* Skill Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fill: '#64748b', fontSize: 12 }}
                  />
                  <Radar
                    dataKey="value"
                    stroke="hsl(245, 58%, 51%)"
                    fill="hsl(245, 58%, 51%)"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Continue Practice */}
        <Card>
          <CardHeader>
            <CardTitle>Continue Practice</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-500 mb-2">Last Topic</p>
                <p className="text-lg font-medium text-slate-900">Dynamic Programming</p>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Progress</span>
                  <span className="text-slate-900 font-medium">3/10 completed</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-[hsl(245,58%,51%)] h-2 rounded-full transition-all" 
                    style={{ width: '30%' }}
                  />
                </div>
              </div>
              <button className="w-full mt-4 flex items-center justify-center gap-2 bg-[hsl(245,58%,51%)] text-white py-2.5 px-4 rounded-lg font-medium hover:bg-[hsl(245,58%,46%)] transition-colors">
                <Play className="w-4 h-4" />
                Continue
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Problems Solved</span>
                  <span className="text-slate-900 font-medium">12/20 this week</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-[hsl(245,58%,51%)] h-2 rounded-full transition-all" 
                    style={{ width: '60%' }}
                  />
                </div>
              </div>
              <div className="flex justify-between pt-2">
                {weekDays.map((day, index) => (
                  <div key={day} className="flex flex-col items-center gap-1">
                    <div 
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${
                        activityDays[index] 
                          ? 'bg-[hsl(245,58%,51%)] text-white' 
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {day.charAt(0)}
                    </div>
                    <span className="text-xs text-slate-500">{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Assessments */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Assessments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-slate-100">
              {assessments.map((assessment, index) => (
                <div key={index} className="py-3 flex justify-between items-center first:pt-0 last:pb-0">
                  <div>
                    <p className="font-medium text-slate-900">{assessment.name}</p>
                    <p className="text-sm text-slate-500">{assessment.date}, {assessment.time}</p>
                  </div>
                  <span className="text-sm text-slate-500">
                    {index === 0 ? 'Tomorrow' : assessment.date}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}

export default Dashboard
