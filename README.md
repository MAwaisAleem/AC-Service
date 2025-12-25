# Startmont Technical Website

A professional, clean, and responsive website for a maintenance & renovation services company in Dubai.

## Features

- **Single Page Application** with smooth scrolling navigation
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Professional UI** - Clean design with dark blue/navy theme
- **WhatsApp Integration** - Direct contact buttons linking to WhatsApp
- **Service Cards** - Showcase of 10 different maintenance services
- **24/7 Service Highlight** - Emphasizes round-the-clock availability

## Technologies Used

- React 18.2.0
- Plain CSS (no frameworks)
- Google Fonts (Poppins)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation bar
│   ├── Header.css
│   ├── Hero.js            # Hero section with CTA
│   ├── Hero.css
│   ├── Services.js        # Services grid
│   ├── Services.css
│   ├── About.js           # About section
│   ├── About.css
│   ├── Contact.js         # Contact information
│   ├── Contact.css
│   ├── Footer.js          # Footer
│   └── Footer.css
├── App.js                 # Main app component
├── App.css                # Global app styles
├── index.js               # Entry point
└── index.css              # Global styles
```

## Customization

- **Company Name**: Edit `src/components/Header.js` (currently: Startmont Technical)
- **WhatsApp Number**: Update in `src/components/Hero.js`, `Contact.js`, and `Footer.js`
- **Services**: Modify the services array in `src/components/Services.js`
- **Colors**: Update CSS variables or color values in respective CSS files
- **Content**: Edit text content in respective component files

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Startmont Technical.

