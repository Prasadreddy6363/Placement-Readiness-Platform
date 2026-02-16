# KodNest Premium Build System Design System

## DESIGN PHILOSOPHY
**Calm, Intentional, Coherent, Confident**
- No flashy elements, no loud visuals, no playful design
- No hackathon-style aesthetics
- No gradients, glassmorphism, neon colors, or animation noise

## COLOR SYSTEM
- **Background**: `#F7F6F3` (off-white)
- **Primary text**: `#111111` (deep black)
- **Accent**: `#8B0000` (deep red)
- **Success**: muted green (to be defined)
- **Warning**: muted amber (to be defined)
- Maximum 4 colors across entire system

## TYPOGRAPHY
### Headings
- **Font**: Serif (Georgia, Times New Roman, or similar)
- **Style**: Large, confident, generous spacing
- **Usage**: Page titles, section headers

### Body
- **Font**: Clean sans-serif (system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI")
- **Size**: 16–18px
- **Line height**: 1.6–1.8
- **Max width**: 720px for text blocks
- **No**: Decorative fonts, random sizes

## SPACING SYSTEM
Consistent scale: **8px, 16px, 24px, 40px, 64px**
- Never use random spacing like 13px, 27px
- Whitespace is intentional design

## GLOBAL LAYOUT STRUCTURE
Every page follows this exact structure:
```
[Top Bar] 
→ [Context Header] 
→ [Primary Workspace (70%) + Secondary Panel (30%)] 
→ [Proof Footer]
```

## COMPONENT SPECIFICATIONS

### TOP BAR
- **Left**: Project name
- **Center**: Progress indicator (Step X / Y)
- **Right**: Status badge (Not Started / In Progress / Shipped)

### CONTEXT HEADER
- Large serif headline
- 1-line subtext
- Clear purpose statement
- No hype language or marketing speak

### PRIMARY WORKSPACE (70% width)
- Main product interaction area
- Clean cards with predictable components
- No visual crowding
- Consistent padding and spacing

### SECONDARY PANEL (30% width)
**Content:**
- Step explanation (concise)
- Copyable prompt box
- Action buttons:
  - Copy
  - Build in Lovable
  - It Worked
  - Error
  - Add Screenshot

**Styling**: Calm, consistent with overall system

### PROOF FOOTER (persistent)
Checklist format:
- □ UI Built
- □ Logic Working  
- □ Test Passed
- □ Deployed

Each checkbox requires user proof input before marking complete.

## COMPONENT RULES

### BUTTONS
- **Primary**: Solid deep red (`#8B0000`)
- **Secondary**: Outlined version of primary
- **Hover effect**: Consistent across all buttons
- **Border radius**: Uniform everywhere
- **Transition**: 150–200ms ease-in-out

### INPUTS
- Clean borders (no heavy shadows)
- Clear focus state
- Consistent height and padding
- Subtle hover effects

### CARDS
- Subtle border (1px solid `#E5E5E5`)
- No drop shadows
- Balanced padding using spacing system
- Consistent corner radius

## INTERACTION RULES
- **Transitions**: 150–200ms, ease-in-out
- **No**: Bounce effects, parallax, or excessive animations
- **Hover states**: Subtle, purposeful
- **Focus states**: Clear and accessible

## ERROR & EMPTY STATES
### Errors
- Explain what went wrong
- Provide clear fix instructions
- Never blame the user
- Maintain calm tone

### Empty States
- Provide clear next action
- Never feel "dead" or abandoned
- Guide user forward
- Maintain visual consistency

## DESIGN PRINCIPLES
1. **One Mind**: Everything feels designed by a single cohesive vision
2. **No Visual Drift**: Consistent application of all rules
3. **Intentional Whitespace**: Every space serves a purpose
4. **Predictable Interactions**: Users know what to expect
5. **Calm Confidence**: Professional without being cold

## IMPLEMENTATION CHECKLIST
- [ ] Color system implemented
- [ ] Typography system defined
- [ ] Spacing system applied
- [ ] Component library created
- [ ] Layout structure standardized
- [ ] Interaction patterns documented
- [ ] Error/empty states designed
- [ ] Consistency audit completed