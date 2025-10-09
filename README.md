# Priyam More - Portfolio Website

A modern, responsive portfolio website built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Live Website

Visit: [morepriyam.com](https://morepriyam.com)

## ✨ Features

- **Modern Design**: Clean, professional layout with orange accent colors
- **Responsive**: Mobile-first design that works on all devices
- **Performance**: Optimized with Next.js 15.5.4 and static generation
- **SEO Optimized**: Complete metadata, Open Graph, and Twitter Cards
- **Accessibility**: ARIA labels, focus management, and keyboard navigation
- **Interactive**: Animated background beams and smooth scrolling
- **Real Data**: Live GitHub integration and actual project information

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)
- **Analytics**: Vercel Analytics
- **Deployment**: Vercel

## 📁 Project Structure

```
portfolio/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── about.tsx          # About section
│   ├── experience.tsx     # Experience section
│   ├── projects.tsx       # Projects section
│   ├── skills.tsx         # Skills section
│   ├── header.tsx         # Navigation header
│   ├── footer.tsx         # Footer with contact
│   ├── splash-screen.tsx  # Loading screen
│   └── ui/               # UI components
│       └── background-beams.tsx
├── lib/                   # Utility functions
│   └── utils.ts
├── public/               # Static assets
│   ├── MIE.png          # Company logo
│   ├── sparecode.png    # Company logo
│   └── software-engineer-headshot.png
└── vercel.json          # Vercel configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/morepriyam/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Responsive Design

- **Mobile**: Centered profile image, hidden navigation elements, optimized touch targets
- **Tablet**: Balanced layout with proper spacing
- **Desktop**: Full layout with sidebars and company logos

## 🎨 Design Features

- **Color Scheme**: Warm cream background with vibrant orange accents
- **Typography**: Geist font family for modern, clean text
- **Animations**: Subtle background beams and hover effects
- **Company Logos**: Professional branding in experience section

## 🔧 Customization

### Adding New Projects

Edit `components/projects.tsx` to add new projects to the portfolio.

### Updating Experience

Modify `components/experience.tsx` to update work experience and achievements.

### Changing Colors

Update the color scheme in `app/globals.css` CSS variables.

## 📈 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Bundle Size**: Optimized with Next.js automatic code splitting
- **Images**: Optimized with Next.js Image component
- **Fonts**: Self-hosted Geist fonts for better performance

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with custom domain

### Other Platforms

- **Netlify**: Compatible with Next.js static export
- **GitHub Pages**: Requires static export configuration
- **AWS Amplify**: Full Next.js support

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📞 Contact

- **Email**: priyamrmore@gmail.com
- **GitHub**: [@morepriyam](https://github.com/morepriyam)
- **LinkedIn**: [Priyam More](https://linkedin.com/in/priyam-m)
- **Website**: [morepriyam.com](https://morepriyam.com)

---

Built with ❤️ by Priyam More