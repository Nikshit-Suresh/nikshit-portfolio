
const experience = [
  {
    id: 1,
    role: "Research Intern - Code Generation with LLMs",
    company: "Syracuse University",
    location: "Syracuse, New York, USA",
    duration: "June 2025 - June 2026",
    type: "Research Experience",

    description:
      "Research focused on the correctness, reliability, and security of AI-generated software.",

    achievements: [
      "Researched LLM-based code generation using GPT-4, Codex, and CodeT5, focusing on functional correctness, reliability, and security.",
      "Studied HumanEval and MBPP benchmarking methodologies, including test-case evaluation and prompt engineering techniques.",
      "Explored approaches to identifying logical errors, hallucinations, and potential security vulnerabilities in AI-generated code.",
      "Prepared periodic technical research reports on code quality, static analysis, and evaluation methodologies."
    ],

    technologies: [
      "Large Language Models",
      "GPT-4",
      "Codex",
      "CodeT5",
      "HumanEval",
      "MBPP",
      "Prompt Engineering",
      "Static Analysis"
    ],

    metrics: []
  },

  {
    id: 2,
    role: "Senior Systems Engineer",
    company: "Infosys Limited",
    location: "Bangalore, India",
    duration: "July 2021 – August 2023",
    type: "Industry Experience",
    client: "Citibank",

    description:
      "Developed and enhanced enterprise banking applications with a focus on backend engineering, application security, performance optimization, and production reliability.",

    achievements: [
      "Developed and enhanced Java and Spring Boot microservices and REST APIs, modifying controller and repository layers to support enterprise banking workflows.",
      "Owned security vulnerability remediation and dependency modernization, upgrading Log4j, Jackson Databind, Spring Security, Netty, and other libraries.",
      "Contributed to a 90% reduction in security findings through vulnerability analysis, dependency upgrades, and weekly security checks using Checkmarx and Black Duck.",
      "Optimized SQL queries and database indexes, improving application response times by approximately 40%.",
      "Supported CI/CD workflows using TeamCity and Bitbucket, performing builds, local deployments, and regression testing while resolving 15+ application and production issues.",
      "Served as a technical point of contact for dependency remediation, independently resolving complex issues and guiding two teammates through vulnerability fixes and compatibility problems."
    ],

    technologies: [
      "Java",
      "Spring Boot",
      "Microservices",
      "REST APIs",
      "SQL",
      "Spring Security",
      "Checkmarx",
      "Black Duck",
      "TeamCity",
      "Bitbucket",
      "CI/CD"
    ],

    metrics: [
      {
        value: "90%",
        label: "Reduction in security findings contributed to"
      },
      {
        value: "~40%",
        label: "Improvement in response times"
      },
      {
        value: "15+",
        label: "Application and production issues resolved"
      },
      {
        value: "2",
        label: "Teammates guided"
      }
    ]
  }
];

export default experience;