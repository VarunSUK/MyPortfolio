const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const axios = require('axios');
const nodemailer = require('nodemailer');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Projects data
const projects = [
  {
    id: 1,
    title: "AI Safety Evaluation",
    description: "Tests how well an AI notices when someone is in crisis or asking for something dangerous, and catches it when the AI gets it wrong.",
    techStack: ["Python", "SQL", "GitHub Actions"],
    githubUrl: "https://github.com/VarunSUK/AI-Safety-SelfHarm",
    liveUrl: "https://varunsuk.github.io/AI-Safety-SelfHarm/",
    featured: true
  },
  {
    id: 2,
    title: "Real-Time Fraud Detection",
    description: "Scores transactions in real time, turns each score into a credit risk decision, and queues uncertain cases for human review.",
    techStack: ["Python", "Go", "React", "Kubernetes"],
    githubUrl: "https://github.com/VarunSUK/fraud-detector",
    featured: true
  },
  {
    id: 3,
    title: "Customer Churn Prediction",
    description: "Predicts which customers are likely to leave, explains why, and suggests retention strategies.",
    techStack: ["Python", "LightGBM", "FastAPI", "Streamlit"],
    githubUrl: "https://github.com/VarunSUK/customer-churn-llm",
    featured: true
  },
  {
    id: 4,
    title: "Sickle Cell Detection",
    description: "Deep learning that classifies microscopic blood smear images to help detect sickle cell disease.",
    techStack: ["Python", "TensorFlow", "OpenCV"],
    githubUrl: "https://github.com/VarunSUK/Sickle-Cell-Detector",
    featured: false
  },
  {
    id: 5,
    title: "F1 Grand Prix Predictor",
    description: "Predicts Grand Prix winners and podiums from qualifying and race data.",
    techStack: ["Python", "FastAPI", "LightGBM", "React"],
    githubUrl: "https://github.com/VarunSUK/F1-Grand-Prix-Predictor",
    featured: false
  }
];

// Routes
app.get('/api/projects', (req, res) => {
  res.json(projects);
});

app.get('/api/projects/:id', (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id));
  if (!project) {
    return res.status(404).json({ message: 'Project not found' });
  }
  res.json(project);
});

// API root
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to the Neural Portfolio API!',
    availableEndpoints: [
      'GET /api/projects',
      'GET /api/projects/:id',
      'GET /api/spotify/playlist',
      'POST /api/contact',
      'GET /api/health'
    ]
  });
});

// Spotify token helper function
async function getSpotifyAccessToken() {
  try {
    const response = await axios.post('https://accounts.spotify.com/api/token', 
      'grant_type=client_credentials',
      {
        headers: {
          'Authorization': `Basic ${Buffer.from(
            `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
          ).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );
    return response.data.access_token;
  } catch (error) {
    console.error('Failed to get Spotify access token:', error);
    throw error;
  }
}

// Spotify API proxy
app.get('/api/spotify/playlist', async (req, res) => {
  try {
    const playlistId = process.env.SPOTIFY_PLAYLIST_ID || '37i9dQZF1DX5Vy6DFOcx00'; // Default coding playlist
    const accessToken = await getSpotifyAccessToken();
    
    const response = await axios.get(`https://api.spotify.com/v1/playlists/${playlistId}`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });

    const playlist = {
      name: response.data.name,
      description: response.data.description,
      coverImage: response.data.images[0]?.url,
      tracks: response.data.tracks.items.slice(0, 10).map(item => ({
        name: item.track.name,
        artist: item.track.artists[0].name,
        album: item.track.album.name,
        duration: item.track.duration_ms,
        previewUrl: item.track.preview_url
      }))
    };

    res.json(playlist);
  } catch (error) {
    console.error('Spotify API error:', error);
    res.status(500).json({ message: 'Failed to fetch playlist' });
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error('Contact form: EMAIL_USER and EMAIL_PASS are not set, message not sent');
      return res.status(503).json({ message: 'The contact form is not available right now. Please reach out on LinkedIn instead.' });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL || process.env.EMAIL_USER,
      subject: `Portfolio Contact: ${name}`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`
    });

    res.json({ message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ message: 'Failed to send message' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api`);
}); 