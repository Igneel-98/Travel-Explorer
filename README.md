# 🌍 Travel Explorer


[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

> **Discover destinations, view stunning photos, and check real-time weather - all in one place.**

A modern, responsive web application that helps travelers explore destinations worldwide with beautiful imagery and live weather information.

[Report Bug](https://github.com/Igneel-98/Travel-Explorer/issues) | [Request Feature](https://github.com/Igneel-98/Travel-Explorer/issues)

---

## 📸 Screenshots

### Home Page
<img src="assets/home-page.jpg" alt="Home Page" width="400"/>

### Explore
<img src="assets/search-area.jpg" alt="Explore" width="400"/>

### Weather Information
<img src="assets/weather-information.jpg" alt="Weather Info" width="400"/>

### Search Results
<img src="assets/search-result.jpg" alt="Search Results" width="400"/>

---

## ✨ Features

- 🔍 **Smart Search** - Search any destination worldwide
- 📷 **High-Quality Images** - Beautiful photos from Unsplash API
- 🌤️ **Live Weather Data** - Real-time weather information
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🎯 **Quick Access** - Popular destination shortcuts
- ⚡ **Fast Performance** - Optimized loading and caching
- 🎨 **Modern UI** - Clean and intuitive interface
- ♿ **Accessible** - WCAG compliant design

---

## 🚀 Quick Start

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code recommended)
- Git installed on your machine
- Node.js & npm (for Vite)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Igneel-98/Travel-Explorer.git
   cd Travel-Explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get API Keys**

   **Unsplash API:**
   - Visit [Unsplash Developers](https://unsplash.com/developers)
   - Create a new application
   - Copy your Access Key

   **OpenWeatherMap API:**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key from the dashboard

4. **Configure API Keys**

   Create a `.env` file in the project root and add your keys:
   ```javascript
   VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
   VITE_OPENWEATHER_API_KEY=your_openweather_api_key
   ```

   Use them in code with Vite’s environment variables:
   ```javascript
   const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
   const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
   ```

   An .env.example file is provided for reference:
   ```javascript
   VITE_UNSPLASH_ACCESS_KEY=your_key_here
   VITE_OPENWEATHER_API_KEY=your_key_here
   ```

   `⚠️ Note: Since this is a frontend-only project, for demonstration. In production apps, sensitive keys should be hidden on a backend service.`

5. **Run the Application**

   ```bash
   npm run dev
   ```
   Access the app at the URL provided by Vite (default: `http://localhost:5173`).

6. **Build for Production**
   
   ```bash
   npm run build
   npm run preview
   ```

---

## 🛠️ Built With

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **Vanilla JavaScript** - ES6+ features
- **[Vite](https://vite.dev/)** - Next-generation frontend tooling
- **[Unsplash API](https://unsplash.com/developers)** - High-quality destination photos
- **[OpenWeatherMap API](https://openweathermap.org/api)** - Real-time weather data

---

## 📁 Project Structure

```
travel-explorer/
│
├── index.html          # Main HTML file
├── style.css           # Styling and responsive design
├── main.js             # Application logic and API calls
├── .env                # API keys (not committed)
├── .env.sample         # Example env file for setup
├── README.md           # Project documentation
└── assets/             # Images and icons

```

---

## 🎯 Usage

### Search for a Destination

1. Enter a city or destination name in the search bar
2. Click "Search" or press Enter
3. View beautiful photos and current weather information

### Use Quick Links

Click any of the popular destination buttons for instant results:
- Paris
- Tokyo
- Bali
- New York
- London
- Dubai

### View Results

- **Photos**: Browse through 12 high-quality images
- **Weather**: Check temperature, humidity, wind speed, and conditions
- **Responsive Design**: Seamless experience on mobile, tablet, and desktop

---

## 🔧 Configuration

### API Rate Limits

**Unsplash:**
- Demo: 50 requests/hour
- Production: 5,000 requests/hour

**OpenWeatherMap:**
- Free tier: 60 calls/minute
- 1,000,000 calls/month

### Customization

**Change Photo Count:**
```javascript
// In main.js
per_page=12  // Change to desired number (1-30)
```

**Change Temperature Units:**
```javascript
// In main.js
units=metric  // Options: metric, imperial, standard
```

**Modify Styling:**
Edit `style.css` to customize colors, fonts, and layout.

---

## 🐛 Troubleshooting

### Common Issues

**Issue: 401 Unauthorized Error**
- ✅ Check if API keys are correctly configured
- ✅ Ensure keys are not expired
- ✅ Verify you're using the correct key format

**Issue: No Photos Loading**
- ✅ Check browser console for errors
- ✅ Verify internet connection
- ✅ Check Unsplash API rate limits

**Issue: Weather Not Showing**
- ✅ Ensure city name is spelled correctly
- ✅ Check OpenWeatherMap API status
- ✅ Verify API key is active

**Enable Debug Logging:**
The application includes comprehensive console logging. Open Developer Tools (F12) to view detailed logs.

---

## 📱 Browser Support

| Browser | Version |
|---------|---------|
| Chrome  | Latest  |
| Firefox | Latest  |
| Safari  | Latest  |
| Edge    | Latest  |
| Opera   | Latest  |

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow existing code style
- Add comments for complex logic
- Test on multiple browsers
- Update documentation as needed

---

## 📝 Future Enhancements

- [ ] Add destination suggestions/autocomplete
- [ ] Implement 5-day weather forecast
- [ ] Add map integration
- [ ] Save favorite destinations
- [ ] Dark mode toggle
- [ ] Multiple language support
- [ ] Travel tips and recommendations
- [ ] Social media sharing
- [ ] Print-friendly view
- [ ] Offline mode with service workers

---

## 👨‍💻 Author

**Siddheswar**

- GitHub: [@Igneel-98](https://github.com/Igneel-98)


---

## 🙏 Acknowledgments

- [Unsplash](https://unsplash.com) for providing beautiful, high-quality images
- [OpenWeatherMap](https://openweathermap.org) for reliable weather data
- [Pexels](https://pexels.com) for the hero background image
- All the amazing photographers who contribute to open-source image libraries

---

## 📊 Project Stats

![GitHub repo size](https://img.shields.io/github/repo-size/Igneel-98/Travel-Explorer)
![GitHub stars](https://img.shields.io/github/stars/Igneel-98/Travel-Explorer?style=social)
![GitHub forks](https://img.shields.io/github/forks/Igneel-98/Travel-Explorer?style=social)
![GitHub issues](https://img.shields.io/github/issues/Igneel-98/Travel-Explorer)

---

## 💬 Support

If you like this project, please ⭐ star this repository and share it with others!

For questions or support, please [open an issue](https://github.com/Igneel-98/Travel-Explorer/issues).

---

<div align="center">

**Made with ❤️ by Siddheswar**

[⬆ Back to Top](#-travel-explorer)

</div>