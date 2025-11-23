# Visiocare Optometry Clinic Website

A modern, professional, and fully-functional optometry clinic website featuring comprehensive eye care services, appointment booking, blog section, and stunning animations.

## Features

- **Stunning Hero Section** - Eye-catching gradient backgrounds with floating animations
- **Comprehensive Services** - Detailed service categories with filtering
- **Interactive Animations** - Smooth scroll animations and hover effects
- **Appointment Booking System** - Full-featured booking with Supabase backend
- **Blog Section** - Educational eye care content with beautiful cards
- **Responsive Design** - Optimized for all devices (mobile, tablet, desktop)
- **Contact Information** - Integrated Google Maps and quick contact options
- **Professional Design** - Modern color scheme with blue gradients (no purple!)

## Tech Stack

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase
- **Build Tool**: Vite

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Navigation.tsx    # Sticky navigation with scroll effects
│   ├── Hero.tsx          # Animated hero section
│   ├── About.tsx         # About section with mission and values
│   ├── Services.tsx      # Services grid with filtering
│   ├── Features.tsx      # Key features and USPs
│   ├── Blog.tsx          # Blog posts grid
│   ├── Booking.tsx       # Appointment booking form
│   ├── Contact.tsx       # Contact info and map
│   └── Footer.tsx        # Footer with links
├── lib/
│   └── supabase.ts       # Supabase client configuration
├── App.tsx               # Main app component
├── main.tsx             # App entry point
└── index.css            # Global styles and animations

## Database Schema

The project uses Supabase with the following tables:

- **services** - Eye care services offered
- **appointments** - Patient appointment bookings
- **blog_posts** - Educational blog content

## Key Features Implemented

### Animations
- Fade in on scroll
- Floating particles
- Gradient animations
- Hover effects
- Smooth transitions

### Color Scheme
- Primary: Blue (#2563EB)
- Secondary: Cyan
- Accent: Various gradients (NO PURPLE!)
- Background: White and light gray

### Design Principles
- Clean and professional
- High contrast for readability
- Consistent spacing (8px system)
- Modern card-based layout
- Smooth user experience

## Business Information

**Visiocare Optometry Clinic and Dispensing Opticians**

- **Address**: Shop No 11, Ground Floor, Nancy Tower, Flower Valley Lane, Wanwadi, Pune - 411040
- **Phone**: +91 75883 31335
- **Email**: info@visiocareoptometry.com
- **Hours**: Monday - Sunday, 10:30 AM - 10:00 PM
- **Rating**: 4.8/5 (72+ Reviews)

## License

All rights reserved - Visiocare Optometry Clinic 2024
```