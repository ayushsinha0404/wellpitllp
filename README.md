# Wellpit Chemicals Website

A modern, fully functional React website for Wellpit Chemicals - a chemical manufacturing and trading company. Built with Vite, React Router, Zustand, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Professional UI with industrial-appropriate color palette (blues, grays, and accent orange)
- **Responsive Layout**: Mobile-friendly design that works across all devices
- **Multi-Page Website**:
  - **Home**: Hero section, services, featured products, and CTA
  - **About Us**: Company story, mission, values, and team showcase
  - **Contact**: Contact information, form, and office locations
  - **Gallery**: Image galleries for facilities, products, and company culture

- **Admin Panel**: Comprehensive content management system
  - Edit all page sections in real-time
  - Manage text, images, and array items
  - Export/Import content as JSON
  - Reset to default content
  - Auto-save to localStorage

- **Color Palette**: Professionally designed for chemical industry
  - Primary: Deep Blue (#003d82)
  - Secondary: Dark Gray (#1a2332)
  - Accent: Vibrant Orange (#ff6b35)
  - Supporting: Light Blue (#e8f0f8)

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 7
- **Routing**: React Router DOM 7
- **State Management**: Zustand 5
- **Styling**: Tailwind CSS 4
- **Deployment**: Cloudflare Pages

## 📋 Project Structure

```
src/
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   └── Gallery.jsx
├── components/
│   └── Layout.jsx (Header & Footer)
├── admin/
│   └── Admin.jsx (Admin Panel)
├── store/
│   └── contentStore.js (Zustand store)
├── styles/
│   ├── App.css
│   └── index.css (Tailwind directives)
├── App.jsx (Router setup)
└── main.jsx (Entry point)

public/
├── _redirects (Cloudflare Pages routing)
└── [other static assets]
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wellpit-chemicals
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📝 Admin Panel

Access the admin panel at `http://localhost:5173/admin`

### Features:
- **Page Management**: Switch between Home, About, Contact, and Gallery
- **Section Editing**: Edit individual page sections
- **Content Types**: Support for text, images, and array items
- **Data Management**:
  - Export all content as JSON
  - Import JSON to restore/update content
  - Reset to default content

### How to Edit Content:
1. Navigate to the Admin Panel
2. Select a page from the left sidebar
3. Choose a section to edit
4. Modify fields directly in the form
5. Changes are automatically saved to localStorage

## 🌐 Deployment to Cloudflare Pages

### Step 1: Connect Repository to Cloudflare Pages

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Click "Create a project"
4. Connect your Git provider
5. Select your repository

### Step 2: Build Configuration

The build is automatically detected as a Vite project. If needed, set:

- **Framework preset**: Vue, React, or Svelte (auto-detected)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory**: `/` (or leave empty)

### Step 3: Deploy

Click "Save and Deploy". Your site will be live at:
```
https://<project-name>.pages.dev
```

### Step 4: Custom Domain (Optional)

1. In Cloudflare Pages project settings
2. Go to "Custom domains"
3. Add your custom domain
4. Point your DNS to Cloudflare

## 🔑 Key Features of Admin Panel

### Text Editing
- Short text inputs for titles and simple content
- Textarea for longer descriptions

### Image Management
- Edit image URLs directly
- Automatic validation

### List Management
- Add/remove items in any array
- Edit each item's properties
- Dynamic form generation

### Data Persistence
- Auto-save to browser's localStorage
- Manual export for backup
- Import functionality for restore/migration

## 🎨 Customization

### Color Palette
Edit `tailwind.config.js` to customize colors:

```javascript
colors: {
  'chemical-dark': '#1a2332',
  'chemical-blue': '#003d82',
  'chemical-light': '#e8f0f8',
  'chemical-accent': '#ff6b35',
  'chemical-gray': '#6b7280',
  'chemical-border': '#d1d5db',
}
```

### Fonts
Modify font family in `tailwind.config.js` and `src/index.css`

### Sections
To add new sections to a page:
1. Update the default content in `contentStore.js`
2. Add the corresponding render code in the page component
3. New section appears automatically in the admin panel

## 📱 Responsive Design

All pages are fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔐 Security Notes

- Credentials/API keys should never be stored in frontend code
- Use environment variables for sensitive data
- The admin panel should be password-protected in production
- Use Cloudflare's access control for admin routes

## 📧 Contact Form

The contact form currently logs submissions to the console. To enable email functionality:

1. Set up a backend service (Firebase, Supabase, or similar)
2. Update the `handleSubmit` function in `Contact.jsx`
3. Add environment variables for API endpoints

## 🤝 Contributing

1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is created for Wellpit Chemicals.

## 🆘 Support

For issues or questions, please contact the development team.

---

**Last Updated**: December 31, 2024
**Version**: 1.0.0
