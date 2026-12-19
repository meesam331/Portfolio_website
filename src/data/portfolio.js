export const profile = {
  name: "Meesam Raza",
  headline: "Data scientist and generative AI developer",
  location: "Khairpur, Sindh, Pakistan",
  email: "meesamraza331@gmail.com",
  github: "https://github.com/meesam331",
  linkedin: "https://www.linkedin.com/in/meesam-raza-295701354/",
  resume: "/Meesam_Raza_Resume.pdf",
  availability: "Open to AI and ML engineer roles",
  intro:
    "I build predictive models, RAG systems and agentic workflows, then deploy them as useful applications. I care as much about data quality and evaluation as I do about the models themselves.",
};

export const impact = [
  { value: "10K+", label: "records cleaned and preprocessed" },
  { value: "20%", label: "less missing data after imputation" },
  { value: "3×", label: "faster automated report delivery" },
  { value: "88%", label: "classification model accuracy" },
];

export const projects = [
  {
    title: "ClimaTwin AI",
    category: "Generative AI",
    art: "climate",
    image: "/images/climatwin-ai.jpg",
    imageAlt: "Rows of solar panels beneath a bright, cloud-filled sky",
    summary:
      "A climate-screening platform for Pakistani buildings, combining local weather and NASA climate data with AI-generated recommendations.",
    details:
      "Produces preliminary LEED-style ratings, carbon estimates, rooftop solar potential, rainwater capture and 2050 climate outlooks.",
    stack: ["Open-Meteo", "NASA POWER", "Groq AI"],
    featured: true,
    links: [
      { label: "Live app", href: "https://climatwinai.vercel.app/" },
      { label: "Source code", href: "https://github.com/meesam331/ClimaTwinAI" },
    ],
  },
  {
    title: "Financial Query Chatbot",
    category: "Generative AI",
    art: "finance",
    image: "/images/financial-query.jpg",
    imageAlt: "Financial analytics and charts displayed on a laptop",
    summary:
      "A prototype for asking questions about 10-K annual reports, built during a GenAI consulting simulation.",
    details:
      "Uses prompt engineering to improve answer accuracy, contextual relevance and token efficiency.",
    stack: ["LangChain", "OpenAI API", "Prompt engineering"],
    links: [],
  },
  {
    title: "Sales Signal",
    category: "Machine learning",
    art: "sales",
    image: "/images/sales-signal.jpg",
    imageAlt: "A laptop displaying colorful web analytics charts",
    summary:
      "A Flask application with a JSON API that predicts product sales from TV, radio and newspaper advertising budgets.",
    details: "A compact, deployable linear-regression workflow built around three advertising inputs.",
    stack: ["Python", "Flask", "Linear regression"],
    links: [
      { label: "Source code", href: "https://github.com/meesam331/sales_prediction_app" },
    ],
  },
  {
    title: "Air Quality Index Prediction",
    category: "Machine learning",
    art: "air",
    image: "/images/air-quality.jpg",
    imageAlt: "A busy city avenue framed by tall buildings",
    summary:
      "A regression pipeline for predicting air quality from environmental indicators in Khairpur.",
    details: "Compares Random Forest and XGBoost models in an interactive Streamlit app.",
    stack: ["Random Forest", "XGBoost", "Streamlit"],
    links: [{ label: "GitHub", href: "https://github.com/meesam331" }],
  },
  {
    title: "Next-Day Stock Price Prediction",
    category: "Machine learning",
    art: "stocks",
    image: "/images/stock-forecast.jpg",
    imageAlt: "A digital display of stock-market data and price movements",
    summary: "A time-series regression model for forecasting daily stock prices.",
    details: "Evaluates forecast error with RMSE and MAE against observed prices.",
    stack: ["Time series", "scikit-learn", "Pandas"],
    links: [{ label: "GitHub", href: "https://github.com/meesam331" }],
  },
  {
    title: "Unemployment in Pakistan",
    category: "Analytics",
    art: "employment",
    image: "/images/employment-data.jpg",
    imageAlt: "Colleagues collaborating around a laptop",
    summary: "An exploration of more than two decades of regional employment data, from 2000 to 2023.",
    details: "Uses interactive heatmaps and visualizations to surface macroeconomic patterns.",
    stack: ["Pandas", "Seaborn", "Data visualization"],
    links: [
      {
        label: "Source code",
        href: "https://github.com/meesam331/-unemployment-in-_Pakistan-from-2000-2023",
      },
    ],
  },
  {
    title: "Car Price Prediction",
    category: "Machine learning",
    art: "cars",
    image: "/images/car-prices.jpg",
    imageAlt: "A polished car photographed outdoors",
    summary: "A supervised-learning project for estimating used-car prices.",
    details: "Builds a regression workflow with scikit-learn.",
    stack: ["Regression", "scikit-learn"],
    links: [
      {
        label: "Source code",
        href: "https://github.com/meesam331/Car-Price-Prediction-Code-",
      },
    ],
  },
  {
    title: "Email Spam Detection",
    category: "Machine learning",
    art: "email",
    image: "/images/spam-detection.jpg",
    imageAlt: "A close-up of a glowing electronic circuit board",
    summary: "A natural-language processing project that classifies suspicious email messages.",
    details: "Explores text preprocessing and machine-learning classification.",
    stack: ["NLP", "Classification", "Python"],
    links: [
      {
        label: "Source code",
        href: "https://github.com/meesam331/-Email-Spam-Project-Title-Sales-Predection-2-Detection-With-ML",
      },
    ],
  },
];

export const experience = [
  {
    role: "Data Science Virtual Intern",
    organization: "10 Pearls — Shine Virtual Internship Program",
    period: "2026 · Remote",
    details: [
      "Completed a two-month internship under the mentorship of Maheen Sumera Alavi, Director of Talent Strategy and Mobilization.",
      "Worked on advanced analytics, model development and structured project evaluation.",
    ],
  },
  {
    role: "Data Science Intern",
    organization: "Data Zenix Company",
    period: "Remote",
    details: [
      "Cleaned and preprocessed datasets containing 10,000+ records; reduced missing data by 20% using KNN and mean/median imputation.",
      "Automated Python analysis and reporting, helping deliver reports 3× faster.",
    ],
  },
  {
    role: "AI and Machine Learning Intern",
    organization: "DevelopersHub Corporation",
    period: "Remote",
    details: [
      "Built and tuned classification models that achieved 88% accuracy.",
      "Applied PCA and correlation analysis to select features and improve interpretability.",
    ],
  },
  {
    role: "GenAI Consulting Virtual Intern",
    organization: "BCG Simulation",
    period: "Remote",
    details: [
      "Prototyped a financial-report question-answering chatbot with LangChain and the OpenAI API.",
      "Applied prompt-engineering frameworks to improve answer quality and token efficiency.",
    ],
  },
];

export const education = {
  degree: "B.S. Computer Science",
  school: "Benazir Bhutto Shaheed University of Technology and Skill Development",
  location: "Khairpur Mirs",
  expected: "Expected 2027",
};

export const skillGroups = [
  {
    name: "Machine learning",
    items: [
      "Regression",
      "Classification",
      "Clustering",
      "Random Forest",
      "XGBoost",
      "Neural networks",
      "PCA",
      "Feature engineering",
      "Time series",
    ],
  },
  {
    name: "Generative AI and NLP",
    items: [
      "LLM integration",
      "Prompt engineering",
      "LangChain",
      "OpenAI API",
      "Groq",
      "RAG",
      "PEFT and LoRA",
      "Agentic AI",
      "CrewAI",
    ],
  },
  {
    name: "Languages and data",
    items: [
      "Python",
      "SQL",
      "R",
      "Java",
      "PostgreSQL",
      "MySQL",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Seaborn",
    ],
  },
  {
    name: "Deployment and BI",
    items: ["Streamlit", "Flask", "Docker", "AWS", "Railway", "Git", "Power BI"],
  },
];

export const certifications = [
  {
    name: "Google Advanced Data Analytics",
    issuer: "Google · Coursera",
    date: "Feb 2026",
    href: "https://coursera.org/verify/professional-cert/JH9ZAPYPNJ9P",
  },
  {
    name: "Google IT Automation with Python",
    issuer: "Google · Coursera",
    date: "Jan 2026",
    href: "https://coursera.org/verify/professional-cert/GPGVGP12GK69",
  },
  {
    name: "Google Prompting Essentials",
    issuer: "Google · Coursera",
    date: "Sep 2025",
    href: "https://coursera.org/verify/specialization/SE6J2AW8G7SS",
  },
  {
    name: "Certified Python Developer",
    issuer: "Government of Sindh · PITP",
    href: "https://verifypitp.netlify.app/certificate/331117",
  },
  { name: "Introduction to Machine Learning", issuer: "Microsoft" },
  { name: "Foundations of Business Intelligence", issuer: "Google · Coursera" },
  { name: "Data Science and Analytics", issuer: "HP LIFE" },
];
