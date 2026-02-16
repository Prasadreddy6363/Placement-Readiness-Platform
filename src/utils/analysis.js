// Known enterprise companies
const enterpriseCompanies = [
  'amazon', 'google', 'microsoft', 'apple', 'meta', 'facebook', 'netflix', 'uber', 'airbnb',
  'infosys', 'tcs', 'wipro', 'accenture', 'cognizant', 'hcl', 'tech mahindra', 'capgemini',
  'dell', 'ibm', 'oracle', 'sap', 'salesforce', 'adobe', 'intel', 'nvidia', 'amd',
  'jpmorgan', 'goldman sachs', 'morgan stanley', 'bank of america', 'wells fargo'
];

// Company industry keywords
const industryKeywords = {
  'Finance/Banking': ['bank', 'finance', 'financial', 'investment', 'trading', 'insurance'],
  'E-commerce/Retail': ['shop', 'retail', 'e-commerce', 'commerce', 'marketplace', 'store'],
  'Healthcare': ['health', 'medical', 'hospital', 'pharma', 'biotech', 'clinic'],
  'Gaming': ['game', 'gaming', 'play', 'entertainment', 'media'],
  'Automotive': ['car', 'auto', 'vehicle', 'tesla', 'ford', 'toyota'],
  'Consulting': ['consult', 'advisory', 'management', 'strategy'],
  'Telecom': ['telecom', 'network', 'communication', 'mobile', 'wireless'],
  'Education': ['edu', 'school', 'university', 'learning', 'teach'],
  'Travel/Hospitality': ['travel', 'hotel', 'tourism', 'booking', 'airline'],
  'Energy/Utilities': ['energy', 'power', 'electric', 'oil', 'gas', 'solar', 'wind']
};

// Skill categories and keywords
const skillCategories = {
  'Core CS': ['dsa', 'data structures', 'algorithms', 'oop', 'object oriented', 'dbms', 'database', 'operating system', 'os concepts', 'computer networks', 'cn'],
  'Languages': ['java', 'python', 'javascript', 'typescript', 'c ', 'c++', 'c#', 'golang', 'go '],
  'Web': ['react', 'next.js', 'nextjs', 'node.js', 'nodejs', 'express', 'rest', 'graphql', 'html', 'css', 'angular', 'vue'],
  'Data': ['sql', 'mongodb', 'postgresql', 'mysql', 'redis', 'nosql', 'database'],
  'Cloud/DevOps': ['aws', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes', 'k8s', 'ci/cd', 'jenkins', 'linux'],
  'Testing': ['selenium', 'cypress', 'playwright', 'junit', 'pytest', 'testing', 'unit test']
}

// Question templates based on skills
const questionTemplates = {
  'Core CS': [
    'Explain the difference between array and linked list.',
    'What is time complexity? Give examples of O(1), O(n), O(log n).',
    'Explain deadlock conditions and how to prevent them.',
    'What is normalization in DBMS?',
    'Explain the OSI model layers.',
    'What are the SOLID principles?',
    'Explain ACID properties in databases.'
  ],
  'Languages': [
    'Explain closures in JavaScript / Python.',
    'What is the difference between var, let, and const?',
    'Explain inheritance and polymorphism concepts.',
    'What is garbage collection?',
    'Explain async/await and Promises.',
    'What are decorators in Python?',
    'Explain type system differences between languages you know.'
  ],
  'Web': [
    'Explain the virtual DOM and how React works.',
    'What is state management in React?',
    'Explain REST vs GraphQL APIs.',
    'What is middleware in Node.js?',
    'Explain CSS Box Model.',
    'What are React hooks?',
    'Explain JWT authentication flow.'
  ],
  'Data': [
    'Explain indexing and when it helps.',
    'What is the difference between SQL and NoSQL?',
    'Explain JOIN operations in SQL.',
    'What is database indexing?',
    'Explain ACID transactions.',
    'What is Redis used for?',
    'Explain primary key vs foreign key.'
  ],
  'Cloud/DevOps': [
    'Explain the difference between AWS, Azure, and GCP.',
    'What is containerization?',
    'Explain CI/CD pipeline.',
    'What is Kubernetes?',
    'Explain serverless computing.',
    'What is Docker?',
    'Explain cloud deployment models.'
  ],
  'Testing': [
    'Explain unit testing vs integration testing.',
    'What is test-driven development?',
    'How do you write effective test cases?',
    'Explain mocking and stubbing.',
    'What is code coverage?',
    'How do you test APIs?',
    'Explain the testing pyramid.'
  ]
}

// Checklist templates
const checklistTemplates = {
  'Round 1: Aptitude / Basics': [
    'Practice quantitative aptitude topics',
    'Revise logical reasoning questions',
    'Review verbal ability and grammar',
    'Practice company-specific aptitude questions',
    'Take timed mock tests',
    'Review previous year placement papers',
    'Work on speed and accuracy'
  ],
  'Round 2: DSA + Core CS': [
    'Revise arrays, strings, and linked lists',
    'Practice stack and queue implementations',
    'Study trees and graph traversals',
    'Learn sorting and searching algorithms',
    'Understand time and space complexity',
    'Revise OOP concepts',
    'Review DBMS fundamentals',
    'Practice OS and networking basics'
  ],
  'Round 3: Tech Interview': [
    'Prepare project descriptions in STAR format',
    'Review your tech stack in depth',
    'Practice code on whiteboard/online IDE',
    'Prepare system design basics',
    'Review industry best practices',
    'Prepare architecture diagrams',
    'Practice behavioral questions',
    'Research the company tech stack'
  ],
  'Round 4: Managerial / HR': [
    'Prepare self-introduction (2-3 min)',
    'Review your resume thoroughly',
    'Prepare answers for common HR questions',
    'Research company culture and values',
    'Prepare questions to ask interviewer',
    'Practice mock HR interviews',
    'Prepare for salary discussion'
  ]
}

// Day plan templates
const dayPlanTemplates = {
  'Day 1-2': [
    { day: 1, title: 'Basics & Fundamentals', tasks: ['Revise core CS fundamentals', 'Practice aptitude basics', 'Review your projects overview'] },
    { day: 2, title: 'Deep Dive', tasks: ['Study OS and DBMS concepts', 'Practice logical reasoning', 'Update resume bullet points'] }
  ],
  'Day 3-4': [
    { day: 3, title: 'DSA Practice', tasks: ['Solve array problems', 'Practice linked list questions', 'Review time complexity'] },
    { day: 4, title: 'Advanced DSA', tasks: ['Practice tree and graph problems', 'Solve dynamic programming basics', 'Take timed coding tests'] }
  ],
  'Day 5': [
    { day: 5, title: 'Projects & Resume', tasks: ['Review project details', 'Align resume with JD', 'Prepare project architecture notes', 'Practice project explanation'] }
  ],
  'Day 6': [
    { day: 6, title: 'Mock Interview', tasks: ['Practice technical questions', 'Prepare behavioral answers', 'Do mock interview with peer', 'Review common interview patterns'] }
  ],
  'Day 7': [
    { day: 7, title: 'Revision & Rest', tasks: ['Revise weak areas', 'Quick revision of formulas', 'Stay calm and rest', 'Review company-specific topics'] }
  ]
}

// Skill-specific additions for 7-day plan
const skillPlanAdditions = {
  'Web': ['Practice frontend concepts', 'Revise React/state management', 'Review REST APIs'],
  'Data': ['Practice SQL queries', 'Review database design', 'Revise indexing concepts'],
  'Cloud/DevOps': ['Review cloud fundamentals', 'Practice Docker basics', 'Revise CI/CD concepts'],
  'Languages': ['Practice language-specific questions', 'Revise syntax differences', 'Review framework basics']
}

export function extractSkills(jdText) {
  const lowerJd = jdText.toLowerCase()
  const extracted = {}
  
  for (const [category, keywords] of Object.entries(skillCategories)) {
    const foundSkills = keywords.filter(keyword => lowerJd.includes(keyword.toLowerCase()))
    if (foundSkills.length > 0) {
      extracted[category] = foundSkills
    }
  }
  
  return extracted
}

export function generateChecklist(extractedSkills) {
  const checklist = []
  
  // Add all round templates
  for (const [round, items] of Object.entries(checklistTemplates)) {
    const roundItems = [...items]
    
    // Add skill-specific items
    if (round.includes('Tech') && extractedSkills['Web']) {
      roundItems.push('Prepare for frontend/backend questions based on JD')
    }
    if (round.includes('Tech') && extractedSkills['Data']) {
      roundItems.push('Review database design and SQL')
    }
    if (round.includes('Tech') && extractedSkills['Core CS']) {
      roundItems.push('Practice DSA problem-solving')
    }
    
    checklist.push({ round, items: roundItems })
  }
  
  return checklist
}

export function generate7DayPlan(extractedSkills) {
  const plan = []
  
  // Add Day 1-2
  dayPlanTemplates['Day 1-2'].forEach(day => {
    const dayTasks = [...day.tasks]
    // Add skill-specific tasks
    if (extractedSkills['Core CS']) {
      dayTasks.push('Revise CS fundamentals')
    }
    if (extractedSkills['Languages']) {
      dayTasks.push('Review language fundamentals')
    }
    plan.push({ ...day, tasks: dayTasks })
  })
  
  // Add Day 3-4
  dayPlanTemplates['Day 3-4'].forEach(day => {
    const dayTasks = [...day.tasks]
    if (extractedSkills['Core CS']) {
      dayTasks.push('Practice DSA problems')
    }
    plan.push({ ...day, tasks: dayTasks })
  })
  
  // Add Day 5-7
  dayPlanTemplates['Day 5'].forEach(day => {
    const dayTasks = [...day.tasks]
    if (extractedSkills['Web']) {
      dayTasks.push(...skillPlanAdditions['Web'])
    }
    if (extractedSkills['Data']) {
      dayTasks.push(...skillPlanAdditions['Data'])
    }
    plan.push({ ...day, tasks: dayTasks })
  })
  
  dayPlanTemplates['Day 6'].forEach(day => plan.push(day))
  dayPlanTemplates['Day 7'].forEach(day => plan.push(day))
  
  return plan
}

export function generateQuestions(extractedSkills) {
  const questions = []
  const usedQuestions = new Set()
  
  // Generate questions based on detected skills
  for (const [category, skills] of Object.entries(extractedSkills)) {
    if (questionTemplates[category]) {
      const categoryQuestions = questionTemplates[category]
      // Add 1-2 questions per category
      const numToAdd = Math.min(2, categoryQuestions.length)
      for (let i = 0; i < numToAdd; i++) {
        const question = categoryQuestions[i]
        if (!usedQuestions.has(question)) {
          questions.push({ question, category, skills: skills.slice(0, 2) })
          usedQuestions.add(question)
        }
      }
    }
  }
  
  // If not enough questions, add general questions
  if (questions.length < 10) {
    const generalQuestions = [
      'Tell me about yourself.',
      'Why do you want to join this company?',
      'What are your strengths and weaknesses?',
      'Where do you see yourself in 5 years?',
      'Why should we hire you?',
      'Tell me about a challenge you overcame.',
      'What are your salary expectations?',
      'Do you have any questions for us?'
    ]
    
    for (const q of generalQuestions) {
      if (questions.length >= 10) break
      if (!usedQuestions.has(q)) {
        questions.push({ question: q, category: 'General', skills: [] })
        usedQuestions.add(q)
      }
    }
  }
  
  return questions.slice(0, 10)
}

export function calculateReadinessScore(jdText, company, role) {
  let score = 35
  
  // +5 per detected category (max 30)
  const skills = extractSkills(jdText)
  const categories = Object.keys(skills)
  score += Math.min(categories.length * 5, 30)
  
  // +10 if company provided
  if (company && company.trim()) {
    score += 10
  }
  
  // +10 if role provided
  if (role && role.trim()) {
    score += 10
  }
  
  // +10 if JD length > 800 chars
  if (jdText.length > 800) {
    score += 10
  }
  
  return Math.min(score, 100)
}

export function analyzeJD(jdText, company = '', role = '') {
  // Validate inputs
  if (!jdText || jdText.trim().length === 0) {
    throw new Error('Job description is required')
  }
  
  const extractedSkills = extractSkills(jdText)
  
  // Standardize skill categories structure
  const standardizedSkills = {
    coreCS: extractedSkills['Core CS'] || [],
    languages: extractedSkills['Languages'] || [],
    web: extractedSkills['Web'] || [],
    data: extractedSkills['Data'] || [],
    cloud: extractedSkills['Cloud/DevOps'] || [],
    testing: extractedSkills['Testing'] || [],
    other: []
  }
  
  // If no skills detected, populate with default fresher skills
  if (Object.values(standardizedSkills).every(arr => arr.length === 0)) {
    standardizedSkills.other = ['Communication', 'Problem solving', 'Basic coding', 'Projects']
  }
  
  const checklist = generateChecklist(standardizedSkills)
  const plan = generate7DayPlan(standardizedSkills)
  const questions = generateQuestions(standardizedSkills)
  const baseScore = calculateReadinessScore(jdText, company, role)
  
  // Generate company intelligence and round mapping
  const companyIntel = getCompanyIntel(company)
  const roundMapping = generateRoundMapping(standardizedSkills, companyIntel)
  
  // Initialize skill confidence map - default to "practice" for all skills
  const skillConfidenceMap = {}
  Object.values(standardizedSkills).forEach(skills => {
    skills.forEach(skill => {
      skillConfidenceMap[skill.toLowerCase()] = 'practice'
    })
  })
  
  // Standardized entry schema
  return {
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    company: company || '',
    role: role || '',
    jdText: jdText.trim(),
    extractedSkills: standardizedSkills,
    roundMapping: roundMapping.map(round => ({
      roundTitle: round.round,
      focusAreas: [round.description],
      whyItMatters: round.whyMatters
    })),
    checklist: checklist.map(item => ({
      roundTitle: item.round,
      items: item.items
    })),
    plan7Days: plan.map(day => ({
      day: day.day,
      focus: day.title,
      tasks: day.tasks
    })),
    questions: questions.map(q => q.question),
    baseScore: baseScore,
    skillConfidenceMap: skillConfidenceMap,
    finalScore: baseScore
  }
}

// localStorage helpers
const HISTORY_KEY = 'placement_prep_history'

// Validate entry structure against schema
function validateEntry(entry) {
  const requiredFields = ['id', 'createdAt', 'jdText', 'extractedSkills', 'baseScore', 'finalScore']
  return requiredFields.every(field => entry.hasOwnProperty(field))
}

export function saveToHistory(entry) {
  // Validate entry before saving
  if (!validateEntry(entry)) {
    console.warn('Invalid entry structure, not saving to history')
    return []
  }
  
  const history = getHistory()
  history.unshift(entry)
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50))) // Keep last 50
  return history
}

export function getHistory() {
  try {
    const data = localStorage.getItem(HISTORY_KEY)
    if (!data) return []
    
    const parsed = JSON.parse(data)
    if (!Array.isArray(parsed)) return []
    
    // Filter out corrupted entries and validate structure
    const validEntries = []
    let corruptedCount = 0
    
    parsed.forEach(entry => {
      if (validateEntry(entry)) {
        validEntries.push(entry)
      } else {
        corruptedCount++
      }
    })
    
    if (corruptedCount > 0) {
      console.warn(`${corruptedCount} corrupted entries were skipped`)
      // Save cleaned history back to localStorage
      localStorage.setItem(HISTORY_KEY, JSON.stringify(validEntries))
    }
    
    return validEntries
  } catch (error) {
    console.error('Error reading history from localStorage:', error)
    return []
  }
}

export function getHistoryItem(id) {
  const history = getHistory()
  return history.find(item => item.id === id)
}

export function clearHistory() {
  localStorage.setItem(HISTORY_KEY, JSON.stringify([]))
}

// NEW: Update skill confidence in history entry with score stability rules
export function updateSkillConfidence(entryId, skill, confidence) {
  const history = getHistory()
  const entryIndex = history.findIndex(item => item.id === entryId)
  
  if (entryIndex !== -1) {
    // Validate entry structure
    const entry = history[entryIndex]
    if (!entry.skillConfidenceMap) {
      entry.skillConfidenceMap = {}
    }
    
    // Update the skill confidence map
    entry.skillConfidenceMap[skill.toLowerCase()] = confidence
    
    // Recalculate finalScore based on skill confidence (baseScore remains unchanged)
    let adjustedScore = entry.baseScore
    Object.entries(entry.skillConfidenceMap).forEach(([skillKey, conf]) => {
      if (conf === 'know') {
        adjustedScore += 2
      } else if (conf === 'practice') {
        adjustedScore -= 2
      }
    })
    
    // Clamp between 0-100
    adjustedScore = Math.max(0, Math.min(100, adjustedScore))
    entry.finalScore = adjustedScore
    entry.updatedAt = new Date().toISOString()
    
    // Save updated history
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
    return entry
  }
  
  return null
}

// NEW: Get flattened list of all skills from extractedSkills
export function getAllSkills(extractedSkills) {
  const skills = []
  for (const [category, skillList] of Object.entries(extractedSkills || {})) {
    if (Array.isArray(skillList)) {
      skillList.forEach(skill => {
        if (skill && typeof skill === 'string') {
          skills.push({
            category,
            skill,
            key: skill.toLowerCase()
          })
        }
      })
    }
  }
  return skills
}

// NEW: Get company intelligence based on company name
export function getCompanyIntel(companyName) {
  if (!companyName || !companyName.trim()) {
    return {
      name: 'Unknown Company',
      industry: 'Technology Services',
      sizeCategory: 'Startup',
      sizeRange: '<200 employees',
      hiringFocus: 'Practical problem solving and stack depth'
    }
  }

  const lowerName = companyName.toLowerCase().trim()
  
  // Determine size category
  let sizeCategory = 'Startup'
  let sizeRange = '<200 employees'
  
  if (enterpriseCompanies.some(enterprise => lowerName.includes(enterprise))) {
    sizeCategory = 'Enterprise'
    sizeRange = '2000+ employees'
  } else if (lowerName.includes('inc') || lowerName.includes('corp') || lowerName.includes('ltd')) {
    sizeCategory = 'Mid-size'
    sizeRange = '200-2000 employees'
  }
  
  // Determine industry
  let industry = 'Technology Services'
  for (const [industryName, keywords] of Object.entries(industryKeywords)) {
    if (keywords.some(keyword => lowerName.includes(keyword))) {
      industry = industryName
      break
    }
  }
  
  // Determine hiring focus based on size
  let hiringFocus = 'Practical problem solving and stack depth'
  if (sizeCategory === 'Enterprise') {
    hiringFocus = 'Structured DSA + core fundamentals'
  } else if (sizeCategory === 'Mid-size') {
    hiringFocus = 'Balanced approach: DSA + practical skills'
  }
  
  return {
    name: companyName,
    industry,
    sizeCategory,
    sizeRange,
    hiringFocus
  }
}

// NEW: Generate dynamic round mapping based on skills and company intel
export function generateRoundMapping(extractedSkills, companyIntel) {
  const rounds = []
  const hasDSA = extractedSkills['Core CS'] && extractedSkills['Core CS'].length > 0
  const hasWeb = extractedSkills['Web'] && extractedSkills['Web'].length > 0
  const hasData = extractedSkills['Data'] && extractedSkills['Data'].length > 0
  
  if (companyIntel.sizeCategory === 'Enterprise') {
    if (hasDSA) {
      // Enterprise with DSA focus
      rounds.push({
        round: 'Round 1: Online Test',
        description: 'DSA + Aptitude + Technical MCQs',
        whyMatters: 'Filters candidates on fundamental problem-solving and coding basics'
      })
      rounds.push({
        round: 'Round 2: Technical Interview',
        description: 'DSA + Core CS Fundamentals',
        whyMatters: 'Assesses algorithmic thinking and computer science knowledge'
      })
      rounds.push({
        round: 'Round 3: Tech + Projects',
        description: 'System Design + Project Discussion',
        whyMatters: 'Evaluates real-world application and scalability thinking'
      })
      rounds.push({
        round: 'Round 4: HR/Managerial',
        description: 'Behavioral + Cultural Fit',
        whyMatters: 'Ensures alignment with company values and team dynamics'
      })
    } else {
      // Enterprise without DSA focus
      rounds.push({
        round: 'Round 1: Technical Assessment',
        description: 'Domain-specific coding + MCQs',
        whyMatters: 'Tests relevant technical skills for the role'
      })
      rounds.push({
        round: 'Round 2: Tech Interview',
        description: 'Problem-solving + System Design',
        whyMatters: 'Assesses practical application and design thinking'
      })
      rounds.push({
        round: 'Round 3: Project Review',
        description: 'Portfolio + Experience Discussion',
        whyMatters: 'Validates real-world experience and communication skills'
      })
      rounds.push({
        round: 'Round 4: HR Round',
        description: 'Behavioral + Salary Discussion',
        whyMatters: 'Final cultural fit and compensation alignment'
      })
    }
  } else if (companyIntel.sizeCategory === 'Startup') {
    if (hasWeb || hasData) {
      // Startup with web/data stack
      rounds.push({
        round: 'Round 1: Practical Coding',
        description: 'Build something real + Code review',
        whyMatters: 'Demonstrates hands-on coding ability and best practices'
      })
      rounds.push({
        round: 'Round 2: System Discussion',
        description: 'Architecture + Design decisions',
        whyMatters: 'Shows technical depth and system thinking'
      })
      rounds.push({
        round: 'Round 3: Culture Fit',
        description: 'Team interaction + Values alignment',
        whyMatters: 'Ensures you\'ll thrive in the startup environment'
      })
    } else {
      // Startup general
      rounds.push({
        round: 'Round 1: Coding Challenge',
        description: 'Problem-solving + Implementation',
        whyMatters: 'Proves you can write clean, working code'
      })
      rounds.push({
        round: 'Round 2: Technical Discussion',
        description: 'Concepts + Real-world scenarios',
        whyMatters: 'Tests understanding and practical application'
      })
      rounds.push({
        round: 'Round 3: Team Fit',
        description: 'Informal chat + Cultural alignment',
        whyMatters: 'Confirms mutual fit for fast-paced environment'
      })
    }
  } else {
    // Mid-size company
    rounds.push({
      round: 'Round 1: Technical Screening',
      description: 'Coding + Domain knowledge',
      whyMatters: 'Initial technical validation'
    })
    rounds.push({
      round: 'Round 2: In-depth Technical',
      description: 'Problem-solving + System design',
      whyMatters: 'Comprehensive technical assessment'
    })
    rounds.push({
      round: 'Round 3: Managerial',
      description: 'Leadership + Cultural fit',
      whyMatters: 'Senior-level alignment and team integration'
    })
  }
  
  return rounds
}
