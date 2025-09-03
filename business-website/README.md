# DevExpert - Professional Business Website

A modern, responsive business website built with React.js, showcasing professional web development, mobile app development, UI/UX design, DevOps, and AI/ML services.

## Features

- 🎨 **Modern Design**: Clean, minimal, and corporate design with focus on usability
- 📱 **Fully Responsive**: Perfect performance on desktop, tablet, and mobile devices
- 🌙 **Dark/Light Theme**: Toggle between light and dark modes
- ⚡ **Fast Performance**: Built with Vite for optimal loading speeds
- 🎭 **Smooth Animations**: Framer Motion animations for enhanced user experience
- 🔍 **SEO Optimized**: Proper meta tags and structured data for search engines
- 📧 **Contact Form**: Functional contact form with validation
- 🎯 **Conversion Focused**: Strategic CTAs and user journey optimization

## Tech Stack

- **Frontend**: React.js with Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **UI Components**: Headless UI

## Pages

1. **Home**: Hero section, services overview, testimonials, and CTAs
2. **About**: Professional story, skills, timeline, and core values
3. **Services**: Detailed service offerings with pricing and features
4. **Portfolio**: Project showcases with case studies and technologies
5. **Contact**: Contact form and professional contact information

## Services Showcased

- Web Development (React, MERN, Next.js)
- App Development (React Native, cross-platform)
- UI/UX Design (modern, mobile-first, user-centric)
- DevOps Solutions (CI/CD, cloud deployment, server management)
- AI & Machine Learning (custom models, automation, data-driven apps)
- Custom Software Development

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx          # Main layout with navigation and footer
│   ├── Button.jsx          # Reusable button component
│   └── Loading.jsx         # Loading component
├── context/
│   └── ThemeContext.jsx    # Theme management context
├── pages/
│   ├── Home.jsx           # Home page
│   ├── About.jsx          # About page
│   ├── Services.jsx       # Services page
│   ├── Portfolio.jsx      # Portfolio page
│   └── Contact.jsx        # Contact page
├── App.jsx                # Main app component
├── main.jsx              # App entry point
└── index.css             # Global styles with Tailwind
postcss.config.js          # PostCSS config with inline Tailwind settings
```

## Customization

### Colors
Update the primary color scheme in `postcss.config.js` within the Tailwind configuration:

```javascript
'@tailwindcss/postcss': {
  // ... other config
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          // ... more shades
        }
      }
    }
  }
}
```

### Content
- Update company information in `Layout.jsx`
- Modify service offerings in `Services.jsx`
- Add your projects in `Portfolio.jsx`
- Update contact details in `Contact.jsx`

### SEO
- Update meta tags in `index.html`
- Modify page titles and descriptions
- Add structured data markup as needed

## Deployment

This project can be deployed to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Connect your repository and deploy
- **GitHub Pages**: Use GitHub Actions for automated deployment
- **AWS S3**: Build and upload to S3 bucket

## Performance Features

- Lazy loading for images
- Code splitting with React Router
- Optimized bundle size with Vite
- Responsive images with proper sizing
- Efficient CSS with Tailwind's purge feature

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for demonstration purposes. Feel free to use it as a template for your own business website.

## Contact

For questions or customization requests, please reach out through the contact form on the website or email hello@devexpert.com.