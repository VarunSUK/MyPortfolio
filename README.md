# 🧠 Neural Portfolio

A modern, fullstack personal portfolio website with a neural network-inspired theme. Built with React, Node.js, and featuring interactive animations powered by Framer Motion.

![Neural Portfolio Preview](https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800)

## ✨ Features

### 🎨 Design & Theme
- **Neural Network Inspired**: Animated background with floating nodes and connecting synapses
- **Futuristic Dark Mode**: Electric blues, neon purples, and glowing gradients
- **Modern Typography**: Orbitron and Oxanium fonts for a sci-fi aesthetic
- **Responsive Design**: Optimized for all screen sizes

### 🚀 Frontend (React)
- **Interactive Animations**: Smooth scroll animations and hover effects
- **Neural Background**: Canvas-based animated neural network visualization
- **Component Architecture**: Modular, reusable components
- **State Management**: React hooks for local state
- **API Integration**: Axios for backend communication

### 🔧 Backend (Node.js/Express)
- **RESTful API**: Clean, documented endpoints
- **Spotify Integration**: Fetch and display coding playlists
- **Contact Form**: Email functionality with validation
- **Security**: Helmet, CORS, rate limiting
- **Project Management**: Dynamic project data serving

### 📱 Sections
1. **Hero**: Animated title, tagline, and call-to-action buttons
2. **About**: Bio, education timeline, and Spotify playlist integration
3. **Skills**: Categorized grid with animated progress bars
4. **Projects**: Dynamic project showcase with filtering
5. **Contact**: Form with validation and success animations
6. **Footer**: Social links and acknowledgments

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Axios** - HTTP client
- **React Icons** - Icon library
- **Lucide React** - Modern icons

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Nodemailer** - Email functionality
- **Axios** - HTTP client

### Development
- **Docker** - Containerization
- **Concurrently** - Run multiple commands
- **Nodemon** - Development server

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Docker (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/neural-portfolio.git
   cd neural-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   ```bash
   # Copy environment example
   cp server/env.example server/.env
   
   # Edit the .env file with your API keys
   nano server/.env
   ```

4. **Start development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

### Docker Setup

1. **Build and run with Docker**
   ```bash
   docker-compose up --build
   ```

2. **Stop containers**
   ```bash
   docker-compose down
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `server` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Spotify API Configuration
SPOTIFY_CLIENT_ID=your_spotify_client_id_here
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret_here
SPOTIFY_PLAYLIST_ID=37i9dQZF1DX5Vy6DFOcx00

# Email Configuration (Optional)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here
CONTACT_EMAIL=your_contact_email@example.com
```

### Spotify API Setup

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new application
3. Get your Client ID and Client Secret
4. Add them to your `.env` file

### Email Setup (Optional)

For contact form functionality:

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password
3. Add your email and app password to `.env`

## 📁 Project Structure

```
neural-portfolio/
├── client/                 # React frontend
│   ├── public/            # Static files
│   │   ├── components/    # React components
│   │   ├── index.css      # Global styles
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── Dockerfile
├── server/                 # Node.js backend
│   ├── index.js           # Main server file
│   ├── package.json
│   ├── env.example        # Environment template
│   └── Dockerfile
├── docker-compose.yml      # Docker configuration
├── package.json           # Root package.json
└── README.md
```

## 🎯 Customization

### Personal Information
- Update personal details in `client/src/components/`
- Modify education timeline in `About.js`
- Add your projects to the backend API
- Update social links in `Hero.js` and `Footer.js`

### Styling
- Customize colors in `client/tailwind.config.js`
- Modify animations in `client/src/index.css`
- Update neural network parameters in `NeuralBackground.js`

### Content
- Replace project images and descriptions
- Update skills and proficiency levels
- Modify contact information
- Customize Spotify playlist

## 🚀 Deployment

### Vercel (Frontend)
1. Connect your GitHub repository to Vercel
2. Set build command: `cd client && npm run build`
3. Set output directory: `client/build`
4. Add environment variables

### Heroku (Backend)
1. Create a new Heroku app
2. Connect your GitHub repository
3. Set buildpacks for Node.js
4. Add environment variables in Heroku dashboard

### Docker Deployment
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy to your server
docker-compose -f docker-compose.prod.yml up -d
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Framer Motion** for amazing animations
- **Tailwind CSS** for utility-first styling
- **Lucide React** for beautiful icons
- **Spotify API** for music integration
- **Unsplash** for placeholder images

## 📞 Contact

- **Email**: your.email@example.com
- **LinkedIn**: [Your LinkedIn](https://linkedin.com/in/yourusername)
- **GitHub**: [Your GitHub](https://github.com/yourusername)

---

Made with ❤️ and 🧠 by [Your Name] 