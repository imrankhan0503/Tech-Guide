const data = {
  languages: [
    {
      name: "JavaScript",
      slug: "javascript",
      description:
        "JavaScript is a powerful programming language used for building interactive websites and full-stack applications.",
      frontend: [
        "DOM Manipulation",
        "ES6+ Features",
        "React Fundamentals",
        "API Integration",
        "Responsive UI Development"
      ],
      backend: [
        "Node.js",
        "Express.js",
        "REST API Development",
        "Authentication (JWT)",
        "Database Integration"
      ],
      image: "/images/javascript.jpg" 
    },
    {
      name: "React",
      slug: "react",
      description:
        "React is a frontend library for building modern, component-based user interfaces.",
      frontend: [
        "Components & Props",
        "Hooks (useState, useEffect)",
        "Routing",
        "State Management",
        "Performance Optimization"
      ],
      backend: [
        "Connecting to APIs",
        "Authentication Flow",
        "Full-stack MERN Applications"
      ],
      image: "/images/react.jpg"
    }
  ],

  concepts: [
    {
      name: "Frontend",
      slug: "frontend",
      description:
        "Frontend development focuses on the visual and interactive part of websites.",
      topics: [
        "HTML Structure",
        "CSS Styling",
        "Responsive Design",
        "Animations",
        "Accessibility"
      ],
      image: "/images/design.jpg"
    },
    {
      name: "Backend",
      slug: "backend",
      description:
        "Backend development handles server logic, databases and APIs.",
      topics: [
        "Routing",
        "Middleware",
        "Database Design",
        "Authentication",
        "Security Best Practices"
      ],
      image: "/images/node.jpg"   
    }
  ]
};

export default data;