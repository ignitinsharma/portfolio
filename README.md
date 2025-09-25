# Portfolio - Nitin Sharma

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. Features smooth animations, dark theme, and a professional design showcasing web development skills and projects.

## 🚀 Live Demo

[Portfolio Link](https://ignitinsharma.vercel.app)

## ✨ Features

- **Modern Design**: Clean, professional dark theme with green accents
- **Responsive**: Fully responsive across all devices
- **Smooth Animations**: Framer Motion powered animations
- **Interactive Components**: Custom cursor, smooth scrolling, and hover effects
- **Performance Optimized**: Built with Next.js 15 for optimal performance
- **TypeScript**: Full type safety throughout the application
- **Accessibility**: WCAG compliant with proper semantic HTML

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Deployment**: Vercel

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── projects/
│       └── page.tsx        # Projects page
├── components/             # Shared UI components
│   ├── cta-section.tsx     # Call to action section
│   ├── daily-tool-stack.tsx # Daily tools showcase
│   ├── experience-section.tsx # Work experience
│   ├── profile-header.tsx  # Profile header component
│   ├── projects-section.tsx # Projects showcase
│   ├── social-links.tsx    # Social media links
│   ├── tech-stack-sidebar.tsx # Tech stack sidebar
│   ├── theme-provider.tsx  # Theme context provider
│   └── ui/                # Radix UI components
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
├── public/                # Static assets
│   └── images/            # Project images
└── styles/                # Additional styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ignitinsharma/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

This project is configured for deployment on Vercel at `ignitinsharma.vercel.app`.

### Deploy to Vercel

1. **Connect your repository to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect Next.js configuration

2. **Configure environment variables** (if needed)
   - Add any required environment variables in Vercel dashboard

3. **Deploy**
   - Push to main branch triggers automatic deployment
   - Or manually deploy from Vercel dashboard

The project includes `vercel.json` configuration for optimal deployment settings.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Colors & Theme
The portfolio uses a dark theme with green accents. Main colors:
- Background: `#181616`
- Primary: Green (`#22c55e`)
- Text: White and gray variations

### Content Updates
1. **Personal Info**: Update `components/profile-header.tsx` for name, title, and description
2. **Projects**: Modify `components/projects-section.tsx` and `app/projects/page.tsx` to add/remove projects
3. **Experience**: Edit `components/experience-section.tsx` for work history
4. **Contact**: Update email in `components/social-links.tsx`

## 🔧 Key Components

### Profile Header
- Professional profile display
- Animated text reveal
- Call-to-action buttons

### Projects Section
- Grid layout with hover effects
- Project descriptions and links
- Technology tags
- Dedicated projects page

### Experience Section
- Work history timeline
- Skills showcase
- Professional achievements

### Tech Stack Sidebar
- Technology showcase
- Interactive tool display
- Skills categorization

### Social Links
- Email integration
- Social media links
- Professional contact information

### 👤 Contacts
- **Email**: ignitinsharma@outlook.com
- **GitHub**: [@ignitinsharma](https://github.com/ignitinsharma/)
- **LinkedIn**: [Nitin Sharma](https://www.linkedin.com/in/ignitinsharma/)
- **Twitter**: [@nitinbatman_](https://x.com/nitinbatman_)

- By Nitin sharma
