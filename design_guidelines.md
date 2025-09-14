# EventFinito Replica Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern event management platforms like Eventbrite, Airbnb Experiences, and premium SaaS tools. Focus on trust, professionalism, and celebration aesthetics.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Brand Primary: 259 94% 51% (vibrant purple for CTAs and brand elements)
- Dark Primary: 259 30% 25% (deep purple for headers and important text)

**Supporting Colors:**
- Background Light: 0 0% 98% (clean white background)
- Background Dark: 220 13% 9% (rich dark mode background)
- Success: 142 69% 58% (celebration green for positive actions)
- Warning: 45 93% 47% (gold for premium features)

**Gradients:**
- Hero gradients: Subtle purple to pink (259 94% 51% to 320 85% 65%)
- Card overlays: Dark gradients for text readability over celebration images

### B. Typography
**Primary Font**: Inter (Google Fonts) - clean, professional, excellent readability
**Accent Font**: Poppins (Google Fonts) - for headings and hero text
**Hierarchy:**
- Hero headings: Poppins 600, 3xl-6xl
- Section headings: Inter 600, xl-3xl
- Body text: Inter 400, base-lg
- Captions: Inter 400, sm

### C. Layout System
**Tailwind Spacing Units**: Consistent use of 4, 6, 8, 12, 16, 24 units
- Component padding: p-6, p-8
- Section spacing: space-y-12, space-y-16
- Container margins: mx-4, mx-6, mx-8
- Grid gaps: gap-6, gap-8

### D. Component Library

**Navigation:**
- Clean header with logo, navigation links, and prominent "Create Event" CTA
- Sticky navigation with subtle shadow on scroll
- Mobile hamburger menu with slide-out panel

**Hero Section:**
- Full-width celebration imagery with gradient overlay
- Large heading with Poppins font
- Two-CTA layout: primary "Start Planning" and secondary "Compare Plans"
- Trust indicators below CTAs

**Cards & Content:**
- Elevated cards with subtle shadows and rounded corners
- Feature cards with icons, headlines, and descriptions
- Testimonial cards with user photos and quotes
- Pricing cards with clear tier differentiation

**Interactive Elements:**
- Floor plan designer with drag-and-drop tables
- Photo upload areas with drag-and-drop styling
- Progress indicators for multi-step processes
- Real-time photo wall grid layout

**Forms:**
- Clean input styling with focus states
- Multi-step event creation wizard
- RSVP forms with guest information collection
- File upload components with progress indicators

### E. Visual Treatments

**Celebration Theme:**
- Use warm, joyful imagery throughout
- Subtle confetti or celebration icon patterns
- Gradient overlays on hero images for text readability
- Rounded corners and soft shadows for friendly feel

**Trust & Professionalism:**
- Clean white space and organized layouts
- Subtle borders and dividers
- Professional headshots in testimonials
- Clear pricing and feature presentation

## Images

**Hero Image**: Large celebration photo showing people at an elegant event (wedding, corporate party, or family gathering) - should convey joy and connection. Place as full-width background with gradient overlay.

**Feature Section Images**: 
- Event planning dashboard screenshot/mockup
- Mobile phone showing photo upload interface
- Floor plan designer in action
- Live photo wall display

**Testimonial Images**: Professional headshots of diverse event organizers and hosts

**Background Elements**: Subtle celebration-themed patterns or icons as decorative elements in empty spaces

## Key Design Principles
1. **Trust First**: Clean, professional layouts that inspire confidence
2. **Celebration Ready**: Warm colors and joyful imagery reflecting event happiness
3. **Effortless Experience**: Intuitive navigation and clear user flows
4. **Mobile Excellence**: Touch-friendly interactions and responsive layouts
5. **Visual Hierarchy**: Clear content prioritization through typography and spacing

## Responsive Considerations
- Mobile-first approach with touch-friendly button sizes
- Collapsible navigation and condensed layouts on small screens
- Optimized image loading and progressive enhancement
- Simplified floor plan designer for mobile interactions