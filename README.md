# Kids Gaming Site

A fun and educational gaming website designed specifically for kids aged 10-15. This project combines entertainment with learning to help young minds grow and develop through interactive games.

## 🎮 Project Overview

This website features a collection of educational games covering various subjects including Math, Language Arts, Science, Geography, and Programming. The site is built with a mobile-first approach and includes accessibility features to ensure all children can enjoy the games.

## 🚀 Features

- **Educational Games**: Math, Language, Science, Geography, and Programming games
- **Age-Appropriate Design**: Tailored for kids aged 10-15
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Countdown Timer**: For upcoming game launches
- **Social Media Integration**: Follow us on various platforms
- **Dynamic Content**: Games and content loaded from JSON files

## 📁 Project Structure

```
kids-gaming-site/
├── index.html          # Main HTML file
├── styles.css          # CSS styles with CSS variables
├── scripts.js          # JavaScript functionality
├── README.md          # This file
├── .gitignore         # Git ignore file
├── data/              # JSON data files
│   ├── branding.json  # Branding and contact information
│   ├── theme.json     # Theme colors, fonts, and styling
│   └── games.json     # Games data and site content
└── assets/            # Static assets
    ├── images/        # Image files
    └── icons/         # Icon files
```

## 🛠️ Setup Instructions

1. **Clone or Download**: Get the project files to your local machine
2. **Open in Browser**: Simply open `index.html` in your web browser
3. **Local Server** (recommended): Use a local server for best experience
   - Python: `python -m http.server 8000`
   - Node.js: `npx serve .`
   - VS Code: Use Live Server extension

## 🎨 Customization

### Branding (`data/branding.json`)
The site is now integrated with HERE AND NOW AI branding. Update this file to customize:
- **Logo and Favicon**: URLs for main logo and favicon
- **Organization Details**: Name, website, email, mobile
- **Brand Colors**: Primary (#FFDF00) and secondary (#004040) colors
- **Social Media Links**: LinkedIn, Instagram, GitHub, X (Twitter), YouTube, Blog
- **Chatbot Configuration**: Avatar and face images for AI assistant

The branding system automatically:
- Updates the site logo and title
- Applies brand colors to the theme
- Populates contact information with clickable links
- Generates social media icons with proper accessibility labels
- Sets the favicon and page title

### Theme (`data/theme.json`)
Modify this file to change:
- Color scheme (works with branding colors)
- Typography (fonts, sizes, weights)
- Spacing and layout
- Border radius and shadows
- Animation settings

### Games (`data/games.json`)
Edit this file to:
- Add new games with ratings and metadata
- Update game descriptions and thumbnails
- Modify countdown target date
- Change site title and tagline
- Update game categories with icons and colors

## 🎯 Brand Integration Features

The site now includes advanced branding integration:

1. **Dynamic Branding**: All branding elements load from `branding.json`
2. **Responsive Design**: Brand colors adapt across all components
3. **Accessibility**: Social links include proper ARIA labels and titles
4. **Contact Integration**: Email, phone, and website are clickable links
5. **Consistent Theming**: Brand colors override default theme colors
6. **Social Media Icons**: Platform-specific emojis for better UX

## 🎯 Learning Objectives

This project helps students learn:

1. **HTML5 Semantic Structure**
   - Header, main, section, footer elements
   - ARIA roles and accessibility
   - Form elements and validation

2. **CSS3 Styling**
   - CSS Variables (Custom Properties)
   - Flexbox and Grid layouts
   - Responsive design principles
   - Animations and transitions

3. **JavaScript Programming**
   - DOM manipulation
   - Fetch API for JSON data
   - Event handling
   - Asynchronous programming

4. **JSON Data Management**
   - Structuring data
   - Loading external data files
   - Dynamic content rendering

## 📚 Student Exercises

Look for `TODO: student exercise` comments throughout the code for enhancement opportunities:

### HTML Enhancements
- [ ] Add a search form for games
- [ ] Create a newsletter signup section
- [ ] Add breadcrumb navigation
- [ ] Include game rating system

### CSS Improvements
- [ ] Add dark mode toggle
- [ ] Create custom animations
- [ ] Implement masonry layout for games
- [ ] Add loading skeleton screens

### JavaScript Features
- [ ] Implement game search and filtering
- [ ] Add favorites system with localStorage
- [ ] Create notification system for game launches
- [ ] Add keyboard navigation support

### Advanced Features
- [ ] User authentication system
- [ ] Progress tracking for games
- [ ] Leaderboard functionality
- [ ] Game recommendation engine

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px and above

## 🔧 Development Tools

Recommended tools for development:
- **Code Editor**: VS Code with Live Server extension
- **Browser DevTools**: For debugging and testing
- **Lighthouse**: For performance and accessibility testing
- **Git**: For version control

## 📄 License

This project is created for educational purposes. Feel free to use and modify for learning.

## 🤝 Contributing

Students and educators are welcome to contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For questions or support:
- Email: info@kidsgaming.com
- Create an issue in the repository
- Check the documentation in code comments

---

**Happy Coding! 🎉**

Remember: The best way to learn web development is by building projects. Experiment with the code, break things, fix them, and most importantly, have fun while learning!
