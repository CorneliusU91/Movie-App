# 🍿 NetChill - Movie Discovery App

A modern, responsive movie discovery application built with vanilla JavaScript, HTML5, and TailwindCSS. Search for movies, watch trailers, and find streaming options all in one place!

![NetChill App](https://img.shields.io/badge/NetChill-Movie%20App-pink?style=for-the-badge&logo=netflix)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-Utility%20First-blue?style=for-the-badge&logo=tailwind-css)
![API](https://img.shields.io/badge/API-TMDb-green?style=for-the-badge&logo=themoviedatabase)

## ✨ Features

### 🎬 **Movie Discovery**
- **Real-time Search**: Search for movies with instant results
- **Rich Movie Cards**: Beautiful cards with posters, ratings, and descriptions
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### 🎮 **Interactive Elements**
- **Play Button**: Hover over movie posters to reveal play buttons
- **Smart Streaming**: Automatically finds trailers or streaming options
- **Theme Toggle**: Switch between dark and light modes
- **Favorite System**: Heart icons for future favorites feature

### 🎨 **Modern UI/UX**
- **Neon Glow Effects**: Beautiful hover animations
- **Custom Scrollbars**: Styled scrollbars matching the theme
- **Smooth Transitions**: Fluid animations throughout the app
- **Poppins Font**: Clean, modern typography

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- TMDb API key ([Get one here](https://www.themoviedb.org/settings/api))

### Installation

1. **Clone or Download** the project files
2. **Get your TMDb API Key**:
   - Visit [TMDb API](https://www.themoviedb.org/settings/api)
   - Create an account and request an API key
   - Copy your API key

3. **Configure the API Key**:
   ```javascript
   // In CSS/SCRIPT/main.js, replace YOUR_TMDB_API_KEY with your actual key
   const API_KEY = 'your_actual_api_key_here';
   ```

4. **Process TailwindCSS** (if needed):
   ```bash
   npx tailwindcss -i CSS/input.css -o CSS/output.css --watch
   ```

5. **Open the App**:
   - Open `index.html` in your web browser
   - Start searching for movies!

## 🏗️ Project Structure

```
Movie App/
├── index.html              # Main HTML file
├── README.md              # Project documentation
├── CSS/
│   ├── input.css          # TailwindCSS source + custom styles
│   ├── output.css         # Processed TailwindCSS (generated)
│   └── SCRIPT/
│       └── main.js        # JavaScript functionality
```

## 🔧 Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: TailwindCSS v4.1.14
- **API**: The Movie Database (TMDb) API v3
- **Icons**: SVG icons embedded in JavaScript
- **Fonts**: Google Fonts (Poppins)

## 🎯 Core Functionality

### Search System
- Real-time movie search using TMDb API
- Minimum 3 characters to trigger search
- Handles empty results gracefully
- Responsive search input with focus states

### Movie Display
- Grid layout (1-4 columns based on screen size)
- Movie cards with poster, title, description, and rating
- Placeholder images for missing posters
- Hover effects and animations

### Play Functionality
- **Primary**: YouTube trailer integration
- **Secondary**: Streaming platform search (Netflix, Prime, Disney+, Hulu)
- **Fallback**: Google search for movie streaming options

### Theme System
- Dark/Light mode toggle
- Persistent theme preference (localStorage)
- Smooth transitions between themes
- Custom scrollbar styling

## 🎨 Customization

### Colors
The app uses a pink/neon theme. To customize:
```css
/* In CSS/input.css, modify these values */
.glow:hover {
  box-shadow: 0 0 15px #ff3d71, 0 0 25px #ff3d71; /* Pink glow */
}

::-webkit-scrollbar-thumb {
  background: #ff3d71; /* Pink scrollbar */
}
```

### API Configuration
```javascript
// In CSS/SCRIPT/main.js
const API_KEY = 'your_api_key';
const IMG_PATH = 'https://image.tmdb.org/t/p/w500'; // Image size
```

## 📱 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🛠️ Development

### Adding New Features
1. **Styling**: Add custom CSS to `CSS/input.css`
2. **Functionality**: Extend JavaScript in `CSS/SCRIPT/main.js`
3. **UI**: Modify HTML structure in `index.html`

### API Limits
- TMDb API has rate limits (40 requests per 10 seconds)
- Consider implementing caching for production use
- Monitor API usage in your TMDb dashboard

## 🎬 Demo

1. **Search**: Type "avengers" or any movie title
2. **Browse**: Scroll through results
3. **Play**: Hover over posters and click play buttons
4. **Theme**: Toggle between dark/light modes
5. **Stream**: Choose your preferred streaming platform

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/netchill/issues)
- **API**: [TMDb API Documentation](https://developers.themoviedb.org/3)
- **TailwindCSS**: [TailwindCSS Documentation](https://tailwindcss.com/docs)

---

**Made with ❤️ for movie lovers everywhere!** 🍿✨
