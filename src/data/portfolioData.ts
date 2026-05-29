// src/data/portfolioData.ts

export const developerProfile = {
  name: "Piyush Gaur",
  title: "Senior Software Engineer",
  company: "InfoEdge (Naukri.com)",
  location: "Ghaziabad, Uttar Pradesh, India",
  summary: "Backend-focused Software Engineer with 3+ years of experience building high-throughput systems, search infrastructure, and applied AI workflows. I engineer LLM-driven search platforms, fault-tolerant data pipelines, and autonomous agentic workflows for scalable data platforms. Flexible across languages, frameworks, and delivery models.",
  resumeUrl: "/resume.pdf", // Place your PDF in the public folder
  socials: {
    email: "gaurpiyush001@gmail.com",
    linkedin: "https://www.linkedin.com/in/pg091",
    github: "https://github.com/gaurpiyush001",
    newsletter: "https://www.linkedin.com/newsletters/tech-threads-7293854289536393218/"
  },
  skills: {
    languages: ["C++", "JavaScript", "TypeScript", "Python", "Java", "SQL"],
    frameworks: ["Node.js", "Express", "NestJS", "Django", "ReactJS", "Redux", "Spring Boot"],
    infrastructure: ["AWS", "Elasticsearch", "Redis", "Docker", "Apache Airflow", "Kubernetes", "CI/CD"],
    aiTools: ["Cursor", "Claude", "Custom Agents"],
    databases: ["PostgreSQL", "MongoDB", "NoSQL", "ClickHouse (OLAP)"]
  },
  experience: [
    {
      role: "Senior Software Engineer",
      company: "InfoEdge (Naukri.com)",
      duration: "Oct 2024 - Present",
      location: "Noida, India",
      highlights: [
        "Architected an AI-assisted Elasticsearch search platform, integrating prompt engineering and context management to abstract complex raw DSL queries; cut manual ES query authoring effort across the engineering team by 90%.",
        "Built a Candidate Manager funnel view featuring dynamic filtered aggregation facets with multi-layer query validation, improving recruiter workflow efficiency while slashing network bandwidth usage by 50%.",
        "Designed and implemented a fault-tolerant Apache Airflow pipeline utilizing ClickHouse for high-performance OLAP processing and AWS S3 for stateful recovery, calculating weighted category scores for 400K+ DAUs.",
        "Containerized and migrated a core legacy chat UI tool across multiple vertical business units to a centralized Docker production environment, boosting cross-organizational business performance."
      ]
    },
    {
      role: "Associate Software Engineer",
      company: "Zopper",
      duration: "Aug 2023 - Nov 2024",
      location: "Noida, India",
      highlights: [
        "Designed and implemented a high-volume Customer Notification microservice handling asynchronous bulk upload plans for extended warranty items on behalf of a major Paytm integration client.",
        "Optimized backend application APIs using advanced Django ORM indexing strategies, producing a 25% computational performance speedup.",
        "Refactored repetitive data logic layers using strict object-oriented design and custom generic database utilities, decreasing total codebase function length by 30%."
      ]
    }
  ],
  projects: [
    {
      title: "Globetrotter Full-Stack App",
      description: "Built a multiplayer geographic trivia platform where users compete in real-time across dynamic question rounds with instant scoreboard updates and fluid state transitions—engineered to handle thousands of concurrent players with zero perceptible lag.",
      architecture: "Architected a Write-Behind caching strategy using Redis TTL to isolate high-frequency mutations (live stats, questions, responses) from the database. Implemented batched snapshots syncing asynchronously to MongoDB, maintaining sub-100ms player interaction latency while protecting disk I/O.",
      tags: ["Node.js", "Redis", "MongoDB", "React", "Session Caching", "System Design"],
      github: "https://github.com/gaurpiyush001/Globetrotter-Full-Stack-Web-App"
    },
    {
      title: "Tours Booking Platform",
      description: "Delivered a complete tours and travel booking marketplace where customers discover, compare, and book adventures—handling seamless checkout with integrated payments, multi-vendor management, and an intelligent location-based discovery system.",
      architecture: "Modeled hierarchical tour/booking schemas with geospatial indexing for location-aware searches. Built custom aggregation pipelines for review scoring, integrated JWT auth for multi-tenant access, Stripe payments for secure transactions, and SendGrid for order confirmations and vendor communication.",
      tags: ["Node.js", "Express", "MongoDB", "Mongoose", "Stripe API", "Geospatial Indexing"],
      github: "https://github.com/gaurpiyush001/Tours-Booking-App"
    }
  ]
};