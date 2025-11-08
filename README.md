# EZ Labs - Frontend Assignment

A modern, responsive single-page web application built with React.js and Tailwind CSS. This project showcases a beautiful home page with an integrated contact form that connects to a backend API.

## 🚀 Features

- **Fully Responsive Design** - Optimized for mobile, tablet, mini desktop, and desktop devices
- **Modern UI/UX** - Clean, professional design with smooth animations and transitions
- **Contact Form Integration** - Connected to the EZ Labs API endpoint with complete validation
- **Form Validation** - Client-side validation for all form fields including email format checking
- **Loading States** - Visual feedback during form submission
- **Success/Error Messages** - Clear user feedback after form submission
- **Smooth Animations** - Subtle transitions and hover effects throughout
- **SEO Friendly** - Semantic HTML and proper meta tags

## 🛠️ Tech Stack

- **React.js 18.3** - Modern JavaScript library for building user interfaces
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Vanilla JavaScript** - No additional dependencies for API calls

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn package manager

## 🔧 Installation

1. **Clone or download this repository**
   ```bash
   cd "EZ Project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   The application will automatically open at `http://localhost:3000`

## 📁 Project Structure

```
EZ Project/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header with sticky behavior
│   │   ├── Hero.jsx            # Hero section with gradient background
│   │   ├── About.jsx           # About section with company info
│   │   ├── Services.jsx        # Services grid with hover effects
│   │   ├── ContactForm.jsx     # Contact form with API integration
│   │   └── Footer.jsx          # Footer with links and contact info
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # Application entry point
│   └── index.css               # Global styles and Tailwind imports
├── index.html                  # HTML template
├── package.json                # Project dependencies
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
└── README.md                  # Project documentation
```

## 🎨 Design Features

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Mini Desktop**: 1024px - 1280px
- **Desktop**: > 1280px

### Color Scheme
- **Primary**: Blue gradient (Blue 600 - Blue 700)
- **Accent**: Indigo shades
- **Neutral**: Gray scale for text and backgrounds
- **Success**: Green for success messages
- **Error**: Red for error messages

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

## 📝 API Integration

### Contact Form Endpoint
```
POST https://vernanbackend.ezlab.in/api/contact-us/
```

### Request Format
```json
{
  "name": "Test user",
  "email": "testuser@gmail.com",
  "phone": "908765498",
  "message": "This is a message"
}
```

### Response Format (200 OK)
```json
{
  "created_at": "2025-10-10T05:27:59.371578Z",
  "email": "testuser@gmail.com",
  "id": 49,
  "message": "This is a message",
  "name": "Test user",
  "phone": "908765498",
  "updated_at": "2025-10-10T05:27:59.371598Z"
}
```

### Validation Rules
1. **All fields are required** - Empty form submission is prevented
2. **Email validation** - Must be a valid email format (example@domain.com)
3. **Phone validation** - Required field (format is flexible)
4. **Message validation** - Required field with minimum content

## 🎯 Key Features Implemented

### 1. Sticky Navigation
- Transparent on hero section
- Background appears on scroll
- Mobile-responsive hamburger menu
- Smooth scroll to sections

### 2. Hero Section
- Gradient background with animated elements
- Call-to-action buttons
- Statistics display
- Scroll indicator

### 3. About Section
- Two-column responsive layout
- Visual illustration
- Key points with icons
- Smooth animations on scroll

### 4. Services Section
- Grid layout (1-3 columns based on screen size)
- Hover effects with icon color change
- Card elevation on hover
- Descriptive service information

### 5. Contact Form
- **Complete validation**:
  - Empty field checking
  - Email format validation
  - Real-time error display
  - Error clearing on input
- **User feedback**:
  - Loading spinner during submission
  - Success message: "Form Submitted"
  - Error handling for failed submissions
  - Form reset after successful submission
- **Accessibility**:
  - Proper labels and ARIA attributes
  - Keyboard navigation support
  - Clear error messages

### 6. Footer
- Multi-column layout
- Quick links
- Contact information
- Social media links
- Copyright notice

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## 🌐 Deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Netlify
1. Run: `npm run build`
2. Drag and drop the `dist` folder to Netlify

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/repository-name",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

## 📱 Testing the Application

### Manual Testing Checklist
- [ ] Test on mobile devices (< 768px)
- [ ] Test on tablets (768px - 1024px)
- [ ] Test on desktop (> 1024px)
- [ ] Submit empty form (should show validation errors)
- [ ] Submit form with invalid email (should show email error)
- [ ] Submit valid form (should show success message)
- [ ] Check navigation links work
- [ ] Test hamburger menu on mobile
- [ ] Verify smooth scrolling
- [ ] Check all hover effects
- [ ] Verify loading states

## 🔍 Performance Optimizations

- Lazy loading for images (if added)
- Optimized Tailwind CSS (unused styles purged in production)
- Minimal dependencies
- Efficient React rendering
- CSS animations using GPU acceleration

## 🎓 Learning Points

This project demonstrates:
- Modern React development with hooks (useState, useEffect)
- Responsive design with Tailwind CSS
- Form handling and validation
- API integration with fetch
- Component-based architecture
- Clean, maintainable code structure
- User experience best practices

## 📞 Support

For questions or issues, please contact: contact@ezlabs.com

## 📄 License

This project is created as part of the EZ Labs frontend assignment.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
