export const projects = [
  {
    id: "omniserve",
    title: "OmniServe",
    category: "Full-Stack Web App / MERN",
    shortDescription: "A scalable MERN-stack food discovery and ordering platform enabling users to explore dining options with payment gateway integration.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe API"],
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    url: "https://github.com/ersamirsingh/UrbanPiper",
    caseStudy: {
      overview: "OmniServe is a production-ready full-stack MERN food ordering application designed to deliver an intuitive experience for restaurant browsing, cart management, and online payments.",
      challenge: "Managing real-time cart state, handling secure payment gateway webhooks, and optimizing query speeds for large menu databases.",
      approach: "Built a modular REST API backend with Express and MongoDB, integrated Stripe payment workflows, and crafted a high-performance React frontend.",
      solution: "Implemented JWT authentication, optimized MongoDB indexing, and designed responsive UI components with persistent cart management.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Stripe", "Tailwind CSS"],
      outcome: "Delivered a full-stack platform capable of processing seamless end-to-end food orders and secure transactions."
    }
  },
  {
    id: "karigar",
    title: "Karigar",
    category: "Service Marketplace / Inclusive UI",
    shortDescription: "A MERN-stack service marketplace connecting local skilled workers (Karigars) with clients through a voice-first interface.",
    tags: ["React.js", "Node.js", "MongoDB", "Voice API", "Accessibility"],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    url: "https://karigar-frontend.onrender.com",
    githubUrl: "https://github.com/mdyusuf0/Karigar",
    caseStudy: {
      overview: "Karigar was created at Technocrats Innovation Challenge 2K26 to bridge the digital gap for local skilled tradespeople through voice navigation and multi-lingual UI.",
      challenge: "Many skilled local workers face usability barriers with text-heavy smartphone apps.",
      approach: "Designed a voice-first UI enabling workers to accept job requests, manage profiles, and connect with local employers effortlessly.",
      solution: "Integrated Web Speech API for voice search/commands, localized language support, and clean service category filters.",
      technologies: ["React.js", "Web Speech API", "Node.js", "MongoDB", "Express.js"],
      outcome: "Recognized at the Technocrats Innovation Challenge 2K26 for social impact and inclusive design."
    }
  },
  {
    id: "sentiment-analysis",
    title: "AI Sentiment Analysis System",
    category: "AI & Automation Platform",
    shortDescription: "A MERN application analyzing citizen feedback from government e-consultation platforms using automated n8n pipelines.",
    tags: ["React", "Node.js", "MongoDB", "n8n Automation", "AI / NLP"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    url: "https://github.com/mdyusuf0",
    caseStudy: {
      overview: "An automated sentiment intelligence system built to ingest, clean, and analyze public citizen feedback from government consultation portals.",
      challenge: "Processing thousands of raw, unstructured feedback entries efficiently without manually scoring sentiment.",
      approach: "Engineered automated n8n workflow pipelines to extract data, process text through NLP sentiment models, and persist structured insights in MongoDB.",
      solution: "Created interactive React analytics dashboards with real-time sentiment distribution charts and key topic extraction.",
      technologies: ["React.js", "n8n Automation", "Node.js", "MongoDB", "FastAPI"],
      outcome: "Successfully automated citizen feedback sentiment scoring with interactive graphical reporting."
    }
  },
  {
    id: "freelance-portfolios",
    title: "Client Portfolio Platform",
    category: "Full Stack Development / MERN",
    shortDescription: "Designed and delivered 10+ custom portfolio websites and full-stack web applications for clients.",
    tags: ["React.js", "MERN Stack", "Tailwind CSS", "Vite", "REST APIs"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    url: "https://github.com/mdyusuf0",
    caseStudy: {
      overview: "As a freelance web developer, built tailored web applications and personal branding platforms for multiple clients with high performance and responsive design.",
      challenge: "Delivering bespoke, high-converting digital designs while meeting tight client deadlines.",
      approach: "Used reusable React component architectures, modern CSS design systems, and rapid MERN backends.",
      solution: "Optimized mobile responsiveness, SEO metadata, site speed, and custom contact flows.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Node.js", "Git"],
      outcome: "Delivered 10+ successful client deployments with 100% satisfaction."
    }
  }
];
