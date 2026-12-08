
const projects = [
  {
    id: 1,
    title: "CodeGuard AI - AI-Powered Code Review Platform",
    category: "Backend Engineering & AI",
    status: "In Development",
    featured: true,

    description:
      "An AI-powered code review application designed to analyze source code and provide intelligent feedback on code quality, security, and maintainability.",

    highlights: [
      "Developed a layered backend architecture using Java 21 and Spring Boot.",

      "Implemented and tested a REST API to accept and validate source code submissions.",

      "Integrated the OpenAI Responses API using the OpenAI Java SDK and GPT-4o mini.",

      "Implemented structured prompts and response handling to generate AI-powered code review feedback."
    ],

    technologies: [
      "Java 21",
      "Spring Boot",
      "REST APIs",
      "OpenAI API",
      "GPT-4o mini",
      "Prompt Engineering"
    ],

    github: "https://github.com/Nikshit-Suresh/codeguard-ai",
    demo: ""
  },

  {
    id: 2,
    title: "Employee Promotion Prediction",
    category: "Machine Learning",
    status: "Completed",
    featured: false,

    description:
      "A machine learning project designed to predict employee promotion eligibility using historical HR data.",

    highlights: [
      "Performed data preprocessing, exploratory data analysis, and feature engineering.",

      "Developed and compared SVM, Random Forest, XGBoost, and ensemble learning models.",

      "Evaluated model performance to identify effective approaches for employee promotion prediction."
    ],

    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "SVM",
      "Random Forest",
      "XGBoost"
    ],

    github: "https://github.com/Nikshit-Suresh/Employee-Promotion-Prediction"
  },

  {
    id: 3,
    title: "Personal Portfolio Website",
    category: "Frontend Development",
    status: "Live",
    featured: false,

    description:
      "A responsive professional portfolio showcasing my software engineering experience, technical skills, research, and personal projects.",

    highlights: [
      "Developed a component-based frontend using React and Vite.",

      "Separated application data from presentation logic for improved maintainability.",

      "Implemented interactive animations using Framer Motion.",

      "Deployed the website using Netlify with GitHub integration."
    ],

    technologies: [
      "React.js",
      "Vite",
      "JavaScript",
      "HTML",
      "CSS",
      "Framer Motion",
      "Netlify"
    ],

    github:
      "https://github.com/Nikshit-Suresh/nikshit-portfolio",

    demo:
      "https://nikshitsuresh.netlify.app/"
  }
];

export default projects;