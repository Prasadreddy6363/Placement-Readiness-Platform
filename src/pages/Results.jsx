import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card'
import { ArrowLeft, CheckCircle2, Circle, Clock, Target, BookOpen, MessageSquare, Copy, Download, Check, Lightbulb, Building2, Users, Briefcase } from 'lucide-react'
import { updateSkillConfidence, getAllSkills } from '../utils/analysis'

function CircularScore({ value }) {
  const radius = 50
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div className="relative w-28 h-28">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="56"
          cy="56"
          r={radius}
          stroke="#e2e8f0"
          strokeWidth="8"
          fill="none"
        />
        <circle
          cx="56"
          cy="56"
          r={radius}
          stroke="hsl(245, 58%, 51%)"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-slate-900">{value}</span>
      </div>
    </div>
  )
}

function CompanyIntelCard({ companyIntel }) {
  if (!companyIntel || companyIntel.name === 'Unknown Company') {
    return null
  }

  const getSizeColor = (sizeCategory) => {
    switch (sizeCategory) {
      case 'Enterprise': return 'bg-red-100 text-red-800'
      case 'Mid-size': return 'bg-amber-100 text-amber-800'
      case 'Startup': return 'bg-green-100 text-green-800'
      default: return 'bg-slate-100 text-slate-800'
    }
  }

  return (
    <Card className="mb-8 border-blue-200 bg-blue-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-900">
          <Building2 className="w-5 h-5" />
          Company Intelligence
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Company</p>
              <p className="font-medium text-slate-900">{companyIntel.name}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Briefcase className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Industry</p>
              <p className="font-medium text-slate-900">{companyIntel.industry}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Size</p>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSizeColor(companyIntel.sizeCategory)}`}>
                {companyIntel.sizeCategory}
              </span>
              <p className="text-xs text-slate-500 mt-1">{companyIntel.sizeRange}</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-blue-100 pt-6">
          <h4 className="font-medium text-slate-900 mb-3">Typical Hiring Focus</h4>
          <p className="text-slate-700 bg-blue-100 p-4 rounded-lg">
            {companyIntel.hiringFocus}
          </p>
        </div>
        
        <div className="mt-4 text-xs text-slate-500 italic">
          Demo Mode: Company intel generated heuristically
        </div>
      </CardContent>
    </Card>
  )
}

function RoundMappingTimeline({ roundMapping }) {
  if (!roundMapping || roundMapping.length === 0) {
    return null
  }

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          Interview Round Mapping
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {roundMapping.map((round, index) => (
            <div key={index} className="relative pl-8 pb-8 last:pb-0">
              {/* Timeline line */}
              {index < roundMapping.length - 1 && (
                <div className="absolute left-4 top-8 w-0.5 h-full bg-indigo-200"></div>
              )}
              
              {/* Round number circle */}
              <div className="absolute left-0 top-0 w-8 h-8 bg-[hsl(245,58%,51%)] rounded-full flex items-center justify-center text-white text-sm font-medium">
                {index + 1}
              </div>
              
              {/* Round content */}
              <div className="bg-slate-50 rounded-lg p-5 border border-slate-100">
                <h4 className="font-semibold text-slate-900 mb-2">{round.round}</h4>
                <p className="text-slate-700 mb-3">{round.description}</p>
                <div className="bg-indigo-50 border-l-4 border-[hsl(245,58%,51%)] p-4 rounded-r">
                  <p className="text-sm font-medium text-indigo-800 mb-1">Why this round matters:</p>
                  <p className="text-sm text-indigo-700">{round.whyMatters}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function Results() {
  const location = useLocation()
  const navigate = useNavigate()
  const [result, setResult] = useState(null)
  const [skillConfidenceMap, setSkillConfidenceMap] = useState({})
  const [readinessScore, setReadinessScore] = useState(0)
  const [copiedItem, setCopiedItem] = useState(null)

  useEffect(() => {
    if (location.state?.result) {
      const initialResult = location.state.result;
      setResult(initialResult);
      setReadinessScore(initialResult.finalScore || initialResult.readinessScore || 0);
      
      // Initialize skillConfidenceMap from the result if it exists, otherwise default to "practice"
      const initialConfidenceMap = {};
      if (initialResult.skillConfidenceMap) {
        Object.assign(initialConfidenceMap, initialResult.skillConfidenceMap);
      } else {
        // Default all skills to "practice" initially
        Object.values(initialResult.extractedSkills || {}).forEach(categorySkills => {
          if (Array.isArray(categorySkills)) {
            categorySkills.forEach(skill => {
              if (skill && typeof skill === 'string') {
                initialConfidenceMap[skill.toLowerCase()] = "practice";
              }
            });
          }
        });
      }
      setSkillConfidenceMap(initialConfidenceMap);
    }
  }, [location.state])

  // Calculate updated readiness score based on skill confidence
  useEffect(() => {
    if (result && Object.keys(skillConfidenceMap).length > 0) {
      let newScore = result.baseScore || result.readinessScore || 0; // Start with base score
      
      Object.values(skillConfidenceMap).forEach(confidence => {
        if (confidence === "know") {
          newScore += 2;
        } else if (confidence === "practice") {
          newScore -= 2;
        }
      });
      
      // Ensure score stays within bounds (0-100)
      newScore = Math.max(0, Math.min(100, newScore));
      setReadinessScore(newScore);
    }
  }, [skillConfidenceMap, result]);

  const handleSkillToggle = (skill) => {
    const newConfidence = skillConfidenceMap[skill] === "know" ? "practice" : "know";
    const updatedConfidenceMap = { ...skillConfidenceMap, [skill]: newConfidence };
    setSkillConfidenceMap(updatedConfidenceMap);
    
    // Update in localStorage through the utility function
    if (result?.id) {
      const updatedResult = updateSkillConfidence(result.id, skill, newConfidence);
      if (updatedResult) {
        setResult(updatedResult);
        setReadinessScore(updatedResult.finalScore);
      }
    }
  };

  // Export functions
  const copyToClipboard = async (text, itemName) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItem(itemName);
      setTimeout(() => setCopiedItem(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const copy7DayPlan = () => {
    const planText = (result.plan7Days || result.plan || []).map(day => 
      `Day ${day.day}: ${day.focus || day.title}\n${(day.tasks || []).map((task, i) => `  ${i + 1}. ${task}`).join('\n')}`
    ).join('\n\n');
    copyToClipboard(planText, 'plan');
  };

  const copyChecklist = () => {
    const checklistText = (result.checklist || []).map(round => 
      `${round.roundTitle || round.round}\n${(round.items || []).map((item, i) => `  ${i + 1}. ${item}`).join('\n')}`
    ).join('\n\n');
    copyToClipboard(checklistText, 'checklist');
  };

  const copyQuestions = () => {
    const questionsText = (result.questions || []).map((q, i) => 
      `${i + 1}. ${typeof q === 'string' ? q : q.question}`
    ).join('\n\n');
    copyToClipboard(questionsText, 'questions');
  };

  const exportAsTxt = () => {
    const allContent = [
      `PLACEMENT READINESS ANALYSIS REPORT`,
      `=====================================`,
      `Role: ${result.role || 'Fresher Position'}`,
      `Company: ${result.company || 'Unknown Company'}`,
      `Analyzed on: ${new Date(result.createdAt).toLocaleString()}`,
      `Readiness Score: ${readinessScore}/100\n`,
      `7-DAY PREPARATION PLAN`,
      `===================`,
      (result.plan7Days || result.plan || []).map(day => 
        `Day ${day.day}: ${day.focus || day.title}\n${(day.tasks || []).map(task => `  - ${task}`).join('\n')}`
      ).join('\n\n'),
      `\n\nROUND-WISE CHECKLIST`,
      `==================`,
      (result.checklist || []).map(round => 
        `${round.roundTitle || round.round}\n${(round.items || []).map(item => `  - ${item}`).join('\n')}`
      ).join('\n\n'),
      `\n\n10 LIKELY INTERVIEW QUESTIONS`,
      `=============================`,
      (result.questions || []).map((q, i) => 
        `${i + 1}. ${typeof q === 'string' ? q : q.question}`
      ).join('\n\n')
    ].join('\n');
    
    const blob = new Blob([allContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `placement-readiness-${result.id || Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getWeakSkills = () => {
    if (!result?.extractedSkills) return [];
    
    const allSkills = getAllSkills(result.extractedSkills);
    const practiceSkills = allSkills.filter(skill => 
      skillConfidenceMap[skill.key] === 'practice'
    );
    
    return practiceSkills.slice(0, 3); // Top 3 weak skills
  };

  if (!result) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500 mb-4">No analysis results found.</p>
        <button 
          onClick={() => navigate('/app/practice')}
          className="text-[hsl(245,58%,51%)] hover:underline"
        >
          Go to Practice to analyze a JD
        </button>
      </div>
    )
  }

  const weakSkills = getWeakSkills();

  return (
    <div>
      <button 
        onClick={() => navigate('/app/practice')}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Analysis
      </button>

      <h2 className="text-2xl font-semibold text-slate-900 mb-6">
        Analysis Results
      </h2>

      {/* Header with Score */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="md:col-span-2">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <CircularScore value={readinessScore} />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-900 mb-1">
                  {result.role || 'Fresher Position'}
                </h3>
                <p className="text-slate-600 mb-2">
                  {result.company || 'Unknown Company'}
                </p>
                <p className="text-sm text-slate-500">
                  Analyzed on {new Date(result.createdAt).toLocaleDateString('en-US', { 
                    year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">Readiness Score</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold text-[hsl(245,58%,51%)]">
                    {readinessScore}/100
                  </p>
                  {readinessScore !== (result.baseScore || result.readinessScore || 0) && (
                    <span className="text-xs px-2 py-1 bg-amber-100 text-amber-700 rounded-full">
                      {readinessScore > (result.baseScore || result.readinessScore || 0) ? '+' : ''}{readinessScore - (result.baseScore || result.readinessScore || 0)}
                    </span>
                  )}
                </div>
                {readinessScore !== (result.baseScore || result.readinessScore || 0) && (
                  <p className="text-xs text-slate-500 mt-1">
                    Adjusted from {result.baseScore || result.readinessScore || 0} based on your confidence
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills Extracted */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="w-4 h-4" />
              Key Skills Extracted
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(result.extractedSkills || {})
                .filter(([category, skills]) => skills && skills.length > 0)
                .map(([category, skills]) => (
                <div key={category}>
                  <p className="text-xs font-medium text-slate-500 uppercase mb-1">{category}</p>
                  <div className="flex flex-wrap gap-2">
                    {skills.slice(0, 4).map((skill, i) => {
                      const confidence = skillConfidenceMap[skill] || 'practice'
                      return (
                        <div key={i} className="flex flex-col">
                          <span className="text-xs px-2 py-1 bg-indigo-50 text-indigo-700 rounded-t">
                            {skill}
                          </span>
                          <div className="flex rounded-b overflow-hidden border border-t-0 border-indigo-100">
                            <button
                              onClick={() => handleSkillToggle(skill)}
                              className={`flex-1 text-xs py-1 px-2 text-center transition-colors ${
                                confidence === 'know' 
                                  ? 'bg-green-500 text-white' 
                                  : 'bg-white text-green-600 hover:bg-green-50'
                              }`}
                            >
                              I know this
                            </button>
                            <button
                              onClick={() => handleSkillToggle(skill)}
                              className={`flex-1 text-xs py-1 px-2 text-center transition-colors ${
                                confidence === 'practice' 
                                  ? 'bg-amber-500 text-white' 
                                  : 'bg-white text-amber-600 hover:bg-amber-50'
                              }`}
                            >
                              Need practice
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Company Intel Card */}
      <CompanyIntelCard companyIntel={result.companyIntel} />

      {/* Round Mapping Timeline */}
      <RoundMappingTimeline roundMapping={result.roundMapping} />

      {/* Round-wise Checklist */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Round-wise Preparation Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {(result.checklist || []).map((round, idx) => (
              <div key={idx} className="border-l-2 border-indigo-200 pl-4">
                <h4 className="font-medium text-slate-900 mb-2">{round.roundTitle || round.round}</h4>
                <ul className="space-y-2">
                  {(round.items || []).slice(0, 6).map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <Circle className="w-4 h-4 mt-0.5 text-slate-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Plan */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            7-Day Preparation Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {(result.plan7Days || result.plan || []).map((day, idx) => (
              <div key={idx} className="flex gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="w-12 h-12 bg-[hsl(245,58%,51%)] text-white rounded-lg flex items-center justify-center font-semibold flex-shrink-0">
                  D{day.day}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-slate-900 mb-1">{day.focus || day.title}</h4>
                  <ul className="space-y-1">
                    {(day.tasks || []).slice(0, 4).map((task, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Tools */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Tools
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={copy7DayPlan}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors"
            >
              {copiedItem === 'plan' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy 7-day plan
            </button>
            <button
              onClick={copyChecklist}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors"
            >
              {copiedItem === 'checklist' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy round checklist
            </button>
            <button
              onClick={copyQuestions}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors"
            >
              {copiedItem === 'questions' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy 10 questions
            </button>
            <button
              onClick={exportAsTxt}
              className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download as TXT
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Interview Questions */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            10 Likely Interview Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {(result.questions || []).map((q, idx) => (
              <div key={idx} className="p-4 border border-slate-100 rounded-lg">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0">
                    {idx + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-slate-900">{typeof q === 'string' ? q : q.question}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Next Box */}
      {weakSkills.length > 0 && (
        <Card className="mb-8 border-amber-200 bg-amber-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 mb-2">Action Next</h3>
                <p className="text-slate-700 mb-3">
                  You marked these skills as needing practice. Focus on them to improve your readiness:
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {weakSkills.map((skill, i) => (
                    <span 
                      key={i} 
                      className="text-xs px-2 py-1 bg-amber-200 text-amber-800 rounded"
                    >
                      {skill.skill}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => navigate('/app/practice')}
                  className="px-4 py-2 bg-[hsl(245,58%,51%)] text-white rounded-lg hover:bg-[hsl(245,58%,45%)] transition-colors"
                >
                  Start Day 1 plan now
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* JD Text (collapsible) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Original Job Description
          </CardTitle>
        </CardHeader>
        <CardContent>
          <details className="cursor-pointer">
            <summary className="text-sm text-slate-500 hover:text-slate-700">
              Click to view JD ({result.jdText.length} characters)
            </summary>
            <pre className="mt-4 p-4 bg-slate-50 rounded-lg text-sm text-slate-700 whitespace-pre-wrap font-mono overflow-auto max-h-96">
              {result.jdText}
            </pre>
          </details>
        </CardContent>
      </Card>
    </div>
  )
}

export default Results