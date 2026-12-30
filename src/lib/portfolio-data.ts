import electricityImage from "@/assets/project-electricity.jpg.asset.json";
import floodImage from "@/assets/project-flood.jpg.asset.json";
import hybridCloudImage from "@/assets/project-hybridcloud.jpg.asset.json";
import modelHubImage from "@/assets/project-modelhub.jpg.asset.json";
import resume from "@/assets/resume.pdf.asset.json";

// All portfolio content lives here. A link is optional: its button only shows when it is set,
// so never add a placeholder URL.

export const profile = {
  name: "Durga Vaishnavi Seshapu",
  initials: "DVS",
  title: "Aspiring Software Developer | AWS Cloud & DevOps Enthusiast",
  footerTitle: "Aspiring Software Developer | Cloud & DevOps Enthusiast",
  tagline: "Building Practical Solutions Through Code, Cloud & Innovation.",
  intro:
    "I am a final-year Computer Science and Engineering student passionate about software development, cloud computing, DevOps, and data analytics. I enjoy exploring new technologies and transforming technical knowledge into practical projects.",
  roles: [
    "Aspiring Software Developer",
    "AWS Cloud Enthusiast",
    "DevOps Learner",
    "Python Developer",
    "Data Analytics Enthusiast",
  ],
  location: "Narsapur, Andhra Pradesh, India",
  email: "seshapuvaishnavi@gmail.com",
  phone: "+91 8688926939",
  phoneHref: "tel:+918688926939",
  linkedin: "https://www.linkedin.com/in/durga-vaishnavi-seshapu",
  github: "https://github.com/vaishnavi2211-hash",
  resumeUrl: resume.url,
  resumeFileName: "Durga_Vaishnavi_Seshapu_Resume.pdf",
  // Set to the photo's URL once one is provided; the initials show until then.
  photoUrl: undefined as string | undefined,
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I am Durga Vaishnavi Seshapu, a final-year B.Tech Computer Science and Engineering student at Swarnandhra College of Engineering and Technology, Narsapur, with a CGPA of 8.85/10.",
    "I have gained practical exposure through internships in AWS Cloud & DevOps, Artificial Intelligence and Machine Learning, React Development, and Data Analytics.",
    "My technical interests include Python programming, web development, cloud infrastructure, databases, and software engineering.",
    "I enjoy learning emerging technologies, solving problems, and developing applications that combine functionality with user-friendly experiences.",
    "I am actively seeking an entry-level IT opportunity where I can apply my technical knowledge, grow professionally, and contribute to meaningful software solutions.",
  ],
  stats: [
    { value: 8.85, decimals: 2, suffix: "/10", label: "CGPA" },
    { value: 4, decimals: 0, suffix: "", label: "Internship Experiences" },
    { value: 4, decimals: 0, suffix: "", label: "Technical Projects" },
    { value: 3, decimals: 0, suffix: "", label: "Professional Certifications" },
  ],
} as const;

export const education = {
  degree: "B.Tech – Computer Science & Engineering",
  institution: "Swarnandhra College of Engineering and Technology",
  location: "Narsapur, Andhra Pradesh",
  duration: "September 2023 – July 2027",
  cgpa: "8.85",
  cgpaScale: "/10",
} as const;

export type Internship = {
  role: string;
  company: string;
  duration: string;
  mode: string;
  points: readonly string[];
  tech: readonly string[];
};

export const internships: readonly Internship[] = [
  {
    role: "AWS Cloud & DevOps Intern",
    company: "Codomax Digital Solutions",
    duration: "October 2026 – November 2026",
    mode: "Virtual",
    points: [
      "Completed a one-month internship focused on practical learning in AWS and DevOps.",
      "Worked on assigned technical tasks and project-based activities.",
      "Developed foundational exposure to cloud and DevOps concepts.",
    ],
    tech: ["AWS", "DevOps"],
  },
  {
    role: "AI/ML Intern",
    company: "SmartBridge",
    duration: "May 2026 – July 2026",
    mode: "Virtual",
    points: [
      "Trained and compared five machine learning models.",
      "Worked with Decision Tree, Random Forest, KNN, Gradient Boosting, and XGBoost.",
      "Evaluated models using performance metrics to identify the best model for flood-risk prediction.",
      "Integrated the selected model into a Flask web application for real-time predictions.",
    ],
    tech: ["Python", "Machine Learning", "XGBoost", "Flask"],
  },
  {
    role: "React Developer Intern",
    company: "WebDezn",
    duration: "February 2026 – April 2026",
    mode: "Virtual",
    points: [
      "Developed responsive and reusable React.js components.",
      "Used Tailwind CSS for frontend development.",
      "Connected frontend workflows with Node.js REST API routes.",
      "Developed and deployed the AI Model Hub web application with interactive workflows and dashboards.",
    ],
    tech: ["React.js", "Tailwind CSS", "Node.js", "REST APIs"],
  },
  {
    role: "Data Analytics Intern",
    company: "SmartBridge",
    duration: "September 2025 – March 2026",
    mode: "Virtual",
    points: [
      "Analyzed India's electricity consumption data using Python and SQL.",
      "Identified regional electricity usage patterns and trends.",
      "Created interactive Tableau dashboards and data stories to communicate analytical findings.",
    ],
    tech: ["Python", "SQL", "Tableau"],
  },
];

export const skillGroups = [
  { title: "Programming Languages", skills: ["Python", "Java (Basics)"] },
  { title: "Web Development", skills: ["HTML", "CSS", "JavaScript", "React.js", "REST APIs"] },
  { title: "Databases & Data Analytics", skills: ["SQL", "Tableau"] },
  {
    title: "Cloud & Infrastructure",
    skills: ["AWS EC2", "AWS S3", "AWS IAM", "AWS VPC", "AWS ALB", "Cloud Fundamentals"],
  },
  { title: "Operating Systems & Scripting", skills: ["Linux Commands", "Bash Scripting"] },
  { title: "Tools & Version Control", skills: ["Git", "GitHub", "CI/CD Fundamentals"] },
] as const;

export type ProjectLink = { label: string; url: string };

export type Project = {
  title: string;
  description: string;
  tech: readonly string[];
  features: readonly string[];
  image: string;
  imageAlt: string;
  links: readonly ProjectLink[];
};

// Links below are the ones in the owner's resume.
export const projects: readonly Project[] = [
  {
    title: "Flood Risk Prediction System",
    description:
      "Developed a machine learning-based flood-risk prediction system using historical weather data.",
    tech: ["Python", "scikit-learn", "HTML", "CSS"],
    features: [
      "Historical weather data preprocessing.",
      "Feature engineering.",
      "Machine learning-based flood-risk prediction.",
      "User-friendly HTML and CSS interface.",
      "Prediction results displayed through the interface.",
    ],
    image: floodImage.url,
    imageAlt: "Abstract river basin map with glowing water levels",
    links: [{ label: "Live Demo", url: "https://ai-flood-prediction-khaki.vercel.app/" }],
  },
  {
    title: "AI Model Hub",
    description:
      "Developed a web platform that allows users to explore AI models through an interactive interface.",
    tech: ["React.js", "Tailwind CSS", "REST APIs"],
    features: [
      "AI model search functionality.",
      "Model filtering.",
      "Detailed model information.",
      "REST API integration.",
      "Interactive workflows and dashboards.",
    ],
    image: modelHubImage.url,
    imageAlt: "Grid of connected glass cards representing AI models",
    links: [{ label: "Live Demo", url: "https://final-project-eosin-phi.vercel.app/" }],
  },
  {
    title: "Electricity Consumption Analysis",
    description:
      "Analyzed India's electricity consumption data to understand regional usage patterns and communicate insights through interactive dashboards.",
    tech: ["Python", "SQL", "Tableau"],
    features: [
      "Data analysis using Python and SQL.",
      "Identification of regional electricity consumption patterns.",
      "Interactive Tableau dashboards.",
      "Data storytelling and visualization.",
    ],
    image: electricityImage.url,
    imageAlt: "Glowing bar and line charts above power lines",
    links: [
      {
        label: "View Website",
        url: "https://vaishnavi2211-hash.github.io/plugging-into-the-future-an-exploration-of-electricity/",
      },
      {
        label: "View Dashboard",
        url: "https://public.tableau.com/app/profile/vaishnavi.seshapu/viz/finalproject_1_17704597953820/Dashboard1",
      },
    ],
  },
  {
    title: "Secure Hybrid Cloud Data Center",
    description:
      "Designed a hybrid data-center and public-cloud architecture with separate VLANs for faculty, students, and guests.",
    tech: ["AWS", "Networking", "IAM"],
    features: [
      "Hybrid data-center and public-cloud architecture.",
      "Separate VLANs for different user groups.",
      "AWS IAM configuration.",
      "Security groups for controlled access.",
      "Cloud resource access management.",
    ],
    image: hybridCloudImage.url,
    imageAlt: "Server racks linked to a cloud through a security shield",
    links: [
      {
        label: "View Project",
        url: "https://drive.google.com/file/d/1hbf_E-PLJEXxbyO4sU9snwX3PIaS2UXW/view",
      },
    ],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  code?: string;
  year?: string;
  credentialUrl?: string;
};

export const certifications: readonly Certification[] = [
  {
    name: "AWS Certified CloudOps Engineer – Associate",
    issuer: "Amazon Web Services (AWS)",
    code: "SOA-C03",
    year: "2026",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    code: "CLF-C02",
  },
  {
    name: "OCI Certified AI Foundations Associate",
    issuer: "Oracle",
  },
];

export const activities = [
  {
    title: "Event Leadership",
    points: [
      "Organized and hosted college events.",
      "Prepared event scripts.",
      "Coordinated event execution.",
    ],
  },
  {
    title: "Volunteering",
    points: ["Volunteer with NSS (National Service Scheme).", "Volunteer with Acharana."],
  },
] as const;

export const contact = {
  heading: "Let's Connect",
  paragraphs: [
    "I am open to entry-level opportunities in software development, cloud computing, DevOps, and related IT domains.",
    "Feel free to connect with me for professional opportunities, collaborations, or technical discussions.",
  ],
} as const;

export const footerTagline = "Designed with passion. Built with curiosity. Driven by innovation.";
