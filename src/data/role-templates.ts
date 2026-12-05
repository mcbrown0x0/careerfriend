/**
 * Reusable descriptive content per role family. Seeds in `jobs.ts` pick a
 * template and add the company, place, pay, and level.
 */
export interface RoleTemplate {
  family: string;
  keywords: string[];
  description: string[];
  responsibilities: string[];
  required: string[];
  preferred: string[];
}

export const roleTemplates = {
  "software-engineer": {
    family: "Software Engineering",
    keywords: ["software", "engineer", "developer", "programming", "coding"],
    description: [
      "You will design, build, and maintain software that real people use every day. You'll work in a small team that reviews each other's code, writes tests, and ships improvements in short cycles.",
      "We care about clear communication and steady, sustainable delivery more than heroics. You will have time to learn the codebase and room to suggest better ways of working.",
    ],
    responsibilities: [
      "Design and implement features from planning through release",
      "Write automated tests and review teammates' code",
      "Investigate and fix defects reported by users and support",
      "Help improve performance, reliability, and developer tooling",
      "Document decisions so the next person can pick up the work",
    ],
    required: [
      "Hands-on experience building software in a team setting",
      "Comfort with at least one mainstream language such as Java, C#, Python, or TypeScript",
      "Working knowledge of Git and code review practices",
      "Clear written and verbal communication",
    ],
    preferred: [
      "Experience with cloud services and continuous integration",
      "Familiarity with SQL and relational database design",
      "A habit of leaving the code a little cleaner than you found it",
    ],
  },
  "frontend-developer": {
    family: "Frontend Development",
    keywords: ["frontend", "front-end", "react", "javascript", "typescript", "ui", "web"],
    description: [
      "As a frontend developer you will turn product designs into fast, accessible, and dependable interfaces. You'll partner with designers and backend engineers to shape how customers experience the product.",
      "Our web app is built with React and TypeScript, with a shared component library and a strong focus on accessibility.",
    ],
    responsibilities: [
      "Build responsive, accessible interfaces with React and TypeScript",
      "Contribute to a shared component library and design system",
      "Work with designers to refine layouts, states, and interactions",
      "Write unit and end-to-end tests for user-facing flows",
      "Monitor performance and fix usability issues",
    ],
    required: [
      "Solid experience with JavaScript or TypeScript and a modern framework such as React",
      "Strong HTML and CSS skills, including responsive layouts",
      "Understanding of web accessibility basics",
      "Experience consuming REST or GraphQL APIs",
    ],
    preferred: [
      "Experience with Next.js and Tailwind CSS",
      "Knowledge of testing tools such as Jest, Vitest, or Playwright",
      "An eye for typography, spacing, and visual detail",
    ],
  },
  "backend-developer": {
    family: "Backend Development",
    keywords: ["backend", "back-end", "api", "server", "java", "python", "node", "microservices"],
    description: [
      "You will build the services and APIs that power our products. The work spans data modeling, integrations, reliability, and security, with plenty of collaboration with frontend and platform teams.",
      "We favor well-tested, readable code and thoughtful design reviews over speed for its own sake.",
    ],
    responsibilities: [
      "Design and build REST APIs and background services",
      "Model data and write efficient, well-tested queries",
      "Integrate with internal systems and third-party providers",
      "Add logging, metrics, and alerts to the services you own",
      "Take part in on-call rotation after a ramp-up period",
    ],
    required: [
      "Professional experience with a backend language such as Java, Go, Python, or Node.js",
      "Good understanding of relational databases and SQL",
      "Experience designing and documenting APIs",
      "Familiarity with unit and integration testing",
    ],
    preferred: [
      "Experience with containers and a major cloud provider",
      "Knowledge of message queues or event-driven systems",
      "Practical awareness of secure coding practices",
    ],
  },
  "full-stack": {
    family: "Full Stack Development",
    keywords: ["full stack", "full-stack", "fullstack", "react", "node", "web", "typescript"],
    description: [
      "This role covers the whole product: you'll move between the user interface, the API, and the database as needed. It's a good fit if you enjoy seeing a feature through from idea to production.",
      "You'll work closely with product and design, and you'll have real ownership over the features you ship.",
    ],
    responsibilities: [
      "Build end-to-end features across the UI, API, and data layers",
      "Collaborate with product and design on scope and trade-offs",
      "Maintain automated tests and deployment pipelines",
      "Triage issues and improve the stability of the application",
      "Share knowledge through documentation and code review",
    ],
    required: [
      "Experience building web applications with a modern JavaScript or TypeScript stack",
      "Working knowledge of a backend framework and a relational database",
      "Comfort with Git, pull requests, and continuous integration",
      "Ability to break down problems and communicate progress",
    ],
    preferred: [
      "Experience with Next.js, Node.js, and PostgreSQL",
      "Exposure to cloud deployment and infrastructure as code",
      "Experience in a small, fast-moving team",
    ],
  },
  qa: {
    family: "Quality Assurance",
    keywords: ["qa", "quality", "tester", "testing", "test automation", "sdet"],
    description: [
      "You will help the team ship with confidence by planning tests, finding issues early, and building automation that runs on every change.",
      "You'll be part of the team from the first conversation about a feature, not just at the end.",
    ],
    responsibilities: [
      "Create test plans and cases from product requirements",
      "Build and maintain automated UI and API tests",
      "Report defects clearly, with steps to reproduce",
      "Run regression tests before each release",
      "Suggest improvements to quality processes",
    ],
    required: [
      "Experience testing web or mobile applications",
      "Understanding of the software development lifecycle",
      "Ability to write clear bug reports",
      "Basic scripting or test automation experience",
    ],
    preferred: [
      "Experience with Cypress, Playwright, or Selenium",
      "Familiarity with API testing tools such as Postman",
      "Interest in accessibility testing",
    ],
  },
  "ai-engineer": {
    family: "AI and Machine Learning",
    keywords: ["ai", "machine learning", "ml", "llm", "data science", "python", "nlp"],
    description: [
      "You will help build and evaluate machine learning features for our products, from data preparation through deployment and monitoring.",
      "This role emphasizes careful measurement: you'll design evaluations, review results with the team, and help decide what is ready to ship.",
    ],
    responsibilities: [
      "Prepare datasets and build training and evaluation pipelines",
      "Prototype and test models and prompts for product features",
      "Measure quality, fairness, and reliability of results",
      "Work with engineers to deploy and monitor models",
      "Write up findings in plain language for the wider team",
    ],
    required: [
      "Strong Python skills and experience with common data libraries",
      "Understanding of machine learning fundamentals and evaluation methods",
      "Experience working with real, imperfect data",
      "Ability to explain technical results to non-specialists",
    ],
    preferred: [
      "Experience with PyTorch or TensorFlow",
      "Experience evaluating language models",
      "Familiarity with MLOps practices",
    ],
  },
  devops: {
    family: "DevOps and Cloud",
    keywords: ["devops", "sre", "cloud", "aws", "azure", "kubernetes", "terraform", "infrastructure", "platform"],
    description: [
      "You will keep our delivery pipelines and cloud infrastructure dependable. The team treats infrastructure as code and aims to make the safe way the easy way for every engineer.",
      "Expect a mix of project work, automation, and occasional incident response.",
    ],
    responsibilities: [
      "Build and maintain CI/CD pipelines",
      "Manage cloud infrastructure with Terraform or similar tools",
      "Improve monitoring, alerting, and incident response",
      "Support engineers with deployments and troubleshooting",
      "Review cost, security, and reliability regularly",
    ],
    required: [
      "Experience with a major cloud platform such as AWS, Azure, or Google Cloud",
      "Hands-on use of Linux, containers, and scripting",
      "Familiarity with infrastructure as code",
      "Experience with monitoring and logging tools",
    ],
    preferred: [
      "Experience running Kubernetes in production",
      "Relevant cloud certifications",
      "Experience with security and compliance reviews",
    ],
  },
  "data-analyst": {
    family: "Data Analysis",
    keywords: ["data", "analyst", "analytics", "sql", "reporting", "bi", "tableau", "power bi"],
    description: [
      "You will turn raw data into clear answers for teams across the organization. Your dashboards and reports will help leaders make everyday decisions with confidence.",
      "You'll work with stakeholders to understand their questions, then build analyses that are accurate, repeatable, and easy to follow.",
    ],
    responsibilities: [
      "Write SQL queries to extract and shape data",
      "Build and maintain dashboards and recurring reports",
      "Check data quality and document definitions",
      "Present findings to non-technical stakeholders",
      "Support ad hoc analysis requests",
    ],
    required: [
      "Strong SQL skills",
      "Experience with a BI tool such as Tableau, Power BI, or Looker",
      "Attention to detail and a habit of validating results",
      "Clear written and verbal communication",
    ],
    preferred: [
      "Experience with Python or R for analysis",
      "Knowledge of basic statistics",
      "Experience in healthcare, finance, or logistics",
    ],
  },
  "it-support": {
    family: "IT Support",
    keywords: ["it support", "help desk", "service desk", "technical support", "desktop support", "sysadmin"],
    description: [
      "You will be the friendly first point of contact for employees who need technical help. You'll solve problems quickly, explain things clearly, and make sure nobody feels talked down to.",
      "This is a great role for building a long-term IT career, with mentoring and training on offer.",
    ],
    responsibilities: [
      "Respond to tickets and walk-up requests with care and patience",
      "Set up, configure, and repair laptops, phones, and peripherals",
      "Manage user accounts and permissions",
      "Document solutions in the knowledge base",
      "Escalate complex issues to the right team",
    ],
    required: [
      "Experience troubleshooting Windows, macOS, and common office software",
      "Good customer service skills",
      "Basic understanding of networking",
      "Ability to prioritize several requests at once",
    ],
    preferred: [
      "CompTIA A+ or similar certification",
      "Experience with Microsoft 365 and Active Directory",
      "Experience with a ticketing system",
    ],
  },
  "project-manager": {
    family: "Project Management",
    keywords: ["project manager", "program", "pmp", "scrum", "agile", "delivery", "coordinator"],
    description: [
      "You will keep projects organized, visible, and moving. You'll work with people across departments to set priorities, track progress, and clear obstacles.",
      "We value calm, clear communication and a practical approach over process for its own sake.",
    ],
    responsibilities: [
      "Plan scope, timelines, and resources with stakeholders",
      "Run regular status meetings and share clear updates",
      "Track risks and help the team resolve blockers",
      "Maintain project documentation and budgets",
      "Lead retrospectives and share lessons learned",
    ],
    required: [
      "Experience managing cross-functional projects",
      "Strong organizational and communication skills",
      "Familiarity with agile or traditional project methods",
      "Comfort with tools like Jira, Asana, or Smartsheet",
    ],
    preferred: [
      "PMP, CSM, or similar certification",
      "Experience in a regulated industry",
      "Experience managing vendors",
    ],
  },
  "customer-support": {
    family: "Customer Support",
    keywords: ["customer support", "customer service", "support specialist", "call center", "help", "customer success"],
    description: [
      "You will help customers get the most from our products, answering questions with patience and clarity. Your feedback will also help shape what we build next.",
      "We provide full training, clear guidelines, and a supportive team that celebrates good service.",
    ],
    responsibilities: [
      "Respond to customer questions by chat, email, and phone",
      "Resolve issues on first contact whenever possible",
      "Record customer feedback and spot recurring problems",
      "Update help articles and canned responses",
      "Work with other teams to resolve complex cases",
    ],
    required: [
      "Experience in customer service or a similar people-focused role",
      "Clear, friendly written communication",
      "Comfort learning new software quickly",
      "Reliable, with a positive attitude",
    ],
    preferred: [
      "Experience with a help desk platform such as Zendesk",
      "Bilingual English and Spanish",
      "Experience supporting software products",
    ],
  },
  "admin-assistant": {
    family: "Administrative Support",
    keywords: ["administrative", "admin", "assistant", "office", "receptionist", "coordinator", "executive assistant"],
    description: [
      "You will keep the office running smoothly, supporting a busy team with scheduling, communication, and day-to-day organization.",
      "This is a role for someone who enjoys being relied on and takes pride in careful, thoughtful work.",
    ],
    responsibilities: [
      "Manage calendars, meetings, and travel arrangements",
      "Prepare documents, presentations, and expense reports",
      "Greet visitors and handle incoming calls and mail",
      "Order supplies and coordinate with vendors",
      "Maintain organized digital and paper records",
    ],
    required: [
      "Experience in an administrative or office support role",
      "Proficiency with Microsoft Office or Google Workspace",
      "Excellent organization and time management",
      "Professional, friendly communication",
    ],
    preferred: [
      "Experience supporting executives",
      "Experience with scheduling or expense software",
      "Associate degree or equivalent experience",
    ],
  },
  "ux-designer": {
    family: "Product Design",
    keywords: ["ux", "ui", "designer", "design", "product design", "figma", "research"],
    description: [
      "You will design clear, usable experiences by understanding what people need and testing ideas early. You'll work side by side with engineers and product managers.",
      "We value thoughtful craft and honest feedback, and we prefer simple solutions to clever ones.",
    ],
    responsibilities: [
      "Create flows, wireframes, and high-fidelity designs in Figma",
      "Run usability tests and summarize what you learn",
      "Maintain and extend the design system",
      "Partner with engineers through implementation",
      "Present your work and rationale to stakeholders",
    ],
    required: [
      "A portfolio showing end-to-end product design work",
      "Proficiency in Figma",
      "Understanding of accessibility and responsive design",
      "Ability to give and receive thoughtful feedback",
    ],
    preferred: [
      "Experience conducting user research",
      "Familiarity with front-end development basics",
      "Experience in B2B or healthcare products",
    ],
  },
  "systems-security": {
    family: "Security and Systems",
    keywords: ["security", "cybersecurity", "analyst", "soc", "compliance", "network", "systems administrator"],
    description: [
      "You will help protect our people and systems by monitoring for threats, improving controls, and teaching good habits across the company.",
      "This is a practical, hands-on role with room to grow into specialized security work.",
    ],
    responsibilities: [
      "Monitor alerts and investigate suspicious activity",
      "Support vulnerability scanning and patching",
      "Help prepare for audits and policy reviews",
      "Run short security awareness sessions",
      "Document incidents and follow-up actions",
    ],
    required: [
      "Understanding of networking, operating systems, and common attack methods",
      "Experience with security tools such as SIEM or endpoint protection",
      "Careful, methodical approach to investigation",
      "Good written communication",
    ],
    preferred: [
      "Security+ or similar certification",
      "Scripting experience in Python or PowerShell",
      "Experience with cloud security",
    ],
  },
} satisfies Record<string, RoleTemplate>;

export type RoleTemplateKey = keyof typeof roleTemplates;

export const benefitSets = {
  standard: [
    "Health, dental, and vision insurance",
    "401(k) with company match",
    "Paid time off and paid holidays",
    "Paid parental leave",
    "Learning and development budget",
  ],
  flexible: [
    "Flexible working hours",
    "Home office stipend",
    "Health, dental, and vision insurance",
    "401(k) with company match",
    "Generous paid time off",
    "Annual learning budget",
  ],
  hourly: [
    "Weekly pay",
    "Paid time off after 90 days",
    "Health insurance for eligible employees",
    "Employee discount",
    "Paid training",
  ],
  startup: [
    "Competitive salary with equity options",
    "Health, dental, and vision insurance",
    "Flexible time off",
    "Team off-sites twice a year",
    "Conference and training budget",
  ],
  contract: [
    "Weekly pay with timesheet support",
    "Possibility of extension or conversion",
    "Flexible scheduling",
    "Remote-friendly collaboration tools provided",
  ],
  internship: [
    "Paid internship",
    "Dedicated mentor",
    "Weekly learning sessions",
    "Possible full-time offer after graduation",
    "Flexible schedule around classes",
  ],
} satisfies Record<string, string[]>;

export type BenefitSetKey = keyof typeof benefitSets;
