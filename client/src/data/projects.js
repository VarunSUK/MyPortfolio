import aiSafety from '../assets/projects/ai-safety.webp';
import churn from '../assets/projects/churn.webp';
import f1 from '../assets/projects/f1.webp';
import fraud from '../assets/projects/fraud.webp';
import sickleCell from '../assets/projects/sickle-cell.webp';

export const projects = [
  {
    title: 'AI Safety Evaluation',
    description:
      'Tests every day how well an AI notices when someone is in crisis or asking for something dangerous, and publishes the results to a live dashboard.',
    techStack: ['Python', 'SQL', 'GitHub Actions'],
    githubUrl: 'https://github.com/VarunSUK/AI-Safety-SelfHarm',
    live: { label: 'Live dashboard', url: 'https://varunsuk.github.io/AI-Safety-SelfHarm/' },
    image: aiSafety,
  },
  {
    title: 'Real-Time Fraud Detection',
    description:
      'Scores card transactions as they arrive, turns each score into a credit decision, and queues the uncertain ones for a person to review.',
    techStack: ['Python', 'Go', 'React', 'Kubernetes'],
    githubUrl: 'https://github.com/VarunSUK/fraud-detector',
    image: fraud,
  },
  {
    title: 'Customer Churn Prediction',
    description:
      'Predicts which telecom customers are likely to leave and shows the factors behind each prediction.',
    techStack: ['Python', 'LightGBM', 'FastAPI', 'Streamlit'],
    githubUrl: 'https://github.com/VarunSUK/customer-churn-llm',
    live: { label: 'Live API', url: 'https://customer-churn-llm.onrender.com/docs' },
    image: churn,
  },
  {
    title: 'Sickle Cell Detection',
    description:
      'Classifies microscope photos of blood smears, checks which parts of each image the model relies on, and reports where it could be misled.',
    techStack: ['Python', 'TensorFlow', 'scikit-learn'],
    githubUrl: 'https://github.com/VarunSUK/Sickle-Cell-Detector',
    image: sickleCell,
  },
  {
    title: 'F1 Grand Prix Predictor',
    description: 'Estimates who will win a Grand Prix from the grid, qualifying pace and form so far that season.',
    techStack: ['Python', 'FastAPI', 'LightGBM', 'React'],
    githubUrl: 'https://github.com/VarunSUK/F1-Grand-Prix-Predictor',
    image: f1,
  },
];
