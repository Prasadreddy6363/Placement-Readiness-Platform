// Test Checklist utility functions

const TEST_CHECKLIST_KEY = 'placement_prep_test_checklist'

// Test items with descriptions and how-to-test hints
const TEST_ITEMS = [
  {
    id: 'jd-validation',
    title: 'JD required validation works',
    howToTest: 'Try submitting empty JD - should show error message'
  },
  {
    id: 'short-jd-warning',
    title: 'Short JD warning shows for <200 chars',
    howToTest: 'Enter JD with less than 200 characters - should show warning message'
  },
  {
    id: 'skills-extraction',
    title: 'Skills extraction groups correctly',
    howToTest: 'Analyze JD with various skills - check if they are grouped in correct categories'
  },
  {
    id: 'round-mapping',
    title: 'Round mapping changes based on company + skills',
    howToTest: 'Test with different companies (Amazon vs Startup) and skill sets - round mapping should change accordingly'
  },
  {
    id: 'score-calculation',
    title: 'Score calculation is deterministic',
    howToTest: 'Analyze same JD multiple times - base score should remain consistent'
  },
  {
    id: 'skill-toggles',
    title: 'Skill toggles update score live',
    howToTest: 'In results page, toggle skills between "I know this" and "Need practice" - score should update immediately'
  },
  {
    id: 'persistence',
    title: 'Changes persist after refresh',
    howToTest: 'Make changes, refresh page - all changes should be retained'
  },
  {
    id: 'history-save',
    title: 'History saves and loads correctly',
    howToTest: 'Analyze JD, go to history, reopen analysis - all data should be intact'
  },
  {
    id: 'export-buttons',
    title: 'Export buttons copy the correct content',
    howToTest: 'Click export buttons - content should be copied to clipboard correctly'
  },
  {
    id: 'console-errors',
    title: 'No console errors on core pages',
    howToTest: 'Navigate all pages, check browser console for errors'
  }
]

// Initialize default checklist
const getDefaultChecklist = () => {
  const checklist = {}
  TEST_ITEMS.forEach(item => {
    checklist[item.id] = false
  })
  return checklist
}

// Get current test checklist state
export function getTestChecklist() {
  try {
    const data = localStorage.getItem(TEST_CHECKLIST_KEY)
    if (data) {
      return JSON.parse(data)
    }
  } catch (error) {
    console.warn('Error reading test checklist from localStorage:', error)
  }
  
  // Return default checklist if none exists or error occurred
  const defaultChecklist = getDefaultChecklist()
  saveTestChecklist(defaultChecklist)
  return defaultChecklist
}

// Save test checklist state
export function saveTestChecklist(checklist) {
  try {
    localStorage.setItem(TEST_CHECKLIST_KEY, JSON.stringify(checklist))
    return true
  } catch (error) {
    console.error('Error saving test checklist to localStorage:', error)
    return false
  }
}

// Reset test checklist to initial state
export function resetTestChecklist() {
  const defaultChecklist = getDefaultChecklist()
  saveTestChecklist(defaultChecklist)
  return defaultChecklist
}

// Check if all tests are passed
export function isAllTestsPassed() {
  const checklist = getTestChecklist()
  return Object.values(checklist).every(completed => completed)
}

// Get number of completed tests
export function getCompletedTestsCount() {
  const checklist = getTestChecklist()
  return Object.values(checklist).filter(completed => completed).length
}

// Get total number of tests
export function getTotalTestsCount() {
  return TEST_ITEMS.length
}

// Update a specific test item
export function updateTestItem(itemId, completed) {
  const checklist = getTestChecklist()
  checklist[itemId] = completed
  saveTestChecklist(checklist)
  return checklist
}

// Get test items with their current status
export function getTestItemsWithStatus() {
  const checklist = getTestChecklist()
  return TEST_ITEMS.map(item => ({
    ...item,
    completed: checklist[item.id] || false
  }))
}