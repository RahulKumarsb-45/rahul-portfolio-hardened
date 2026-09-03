export type Project = {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  image: string;
  gallery: string[];
  technologies: string[];
  features: string[];
  architecture: string[];
  result?: string;
  github: string;
  live: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "quick-ai",
    slug: "quick-ai",
    number: "01",
    title: "Quick.ai",
    category: "AI SAAS / GENERATIVE AI",
    description:
      "An AI-powered content creation platform featuring 9 AI tools and media-processing workflows.",
    overview:
      "Quick.ai brings content generation and media-processing workflows together in a single SaaS platform.",
    problem:
      "Creators and small teams needed multiple separate tools for writing, image generation, background/object removal, and video content, making content creation slow and fragmented across platforms.",
    solution:
      "The platform combines AI integrations, tiered access control, usage tracking, media processing, and a community feed in one application.",
    image: "/screenshots/quick-ai.jpg",
    gallery: [],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "NeonDB",
      "Clerk",
      "Cloudinary",
      "Gemini AI",
      "Replicate AI",
      "Tailwind CSS",
    ],
    features: [
      "AI-powered platform featuring 9 AI tools",
      "Article and blog-title generation",
      "Image generation",
      "Background and object removal",
      "Resume review",
      "Text-to-video workflows",
      "Authentication",
      "Free and premium usage limits",
      "Usage tracking",
      "Community feed",
    ],
    architecture: [
      "React.js frontend",
      "Node.js and Express.js backend",
      "PostgreSQL database hosted on NeonDB",
      "Clerk authentication and access control",
      "Cloudinary media processing",
      "External AI service integrations",
    ],
    result: "Verified scope: platform featuring 9 AI tools.",
    github: "https://github.com/RahulKumarsb-45/QUICKAI",
    live: "https://quickai-pi-one.vercel.app/",
    featured: true,
  },
  {
    id: "ecommerce-platform",
    slug: "ecommerce-platform",
    number: "02",
    title: "E-Commerce Platform",
    category: "FULL-STACK E-COMMERCE",
    description:
      "A full-stack online shopping platform with user and admin experiences, payments, and order workflows.",
    overview:
      "The platform supports the main workflows required by an online shopping experience, from product management to checkout and order tracking.",
    problem:
      "Small online sellers needed a complete shopping system with separate user and admin control, multiple payment options, and reliable order tracking, instead of stitching together disconnected tools.",
    solution:
      "A full-stack application with separate user and admin dashboards, secure APIs, role-based authorization, multiple payment workflows, and persistent product data.",
    image: "/screenshots/ecommerce.jpg",
    gallery: [],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Razorpay",
      "Stripe",
      "Cloudinary",
      "Docker",
    ],
    features: [
      "User dashboard",
      "Admin dashboard",
      "Product management",
      "Cart and checkout",
      "Razorpay payments",
      "Stripe payments",
      "Cash on delivery",
      "Order tracking",
      "JWT authentication",
      "Role-based authorization",
      "Cloudinary uploads",
    ],
    architecture: [
      "React.js client application",
      "Node.js and Express.js REST APIs",
      "MongoDB persistence layer",
      "JWT-based authentication",
      "Role-based access control",
      "Docker containerization",
    ],
    github: "https://github.com/RahulKumarsb-45/ecommerce-app",
    live: "https://ecommerce-frontend-dusky-ten.vercel.app/",
    featured: true,
  },
  {
    id: "coffeeblend",
    slug: "coffeeblend",
    number: "03",
    title: "CoffeeBlend",
    category: "FULL-STACK ORDERING & BOOKING",
    description:
      "A coffee ordering and table-booking platform with authentication, payments, guest booking, and backend APIs.",
    overview:
      "CoffeeBlend combines a coffee menu, ordering workflow, table reservations, authentication, and payment functionality.",
    problem:
      "Small coffee shops needed a single platform to handle online ordering, table booking, and payments for both registered and guest customers, without relying on multiple disconnected systems.",
    solution:
      "A modular REST API architecture supports menu browsing, cart workflows, authenticated and guest bookings, and PayPal checkout.",
    image: "/screenshots/coffeeblend.jpg",
    gallery: [],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "JWT",
      "PayPal SDK",
      "Render",
      "Vercel",
    ],
    features: [
      "Coffee menu",
      "Ordering",
      "Cart",
      "Table booking",
      "Authentication",
      "Guest booking",
      "PayPal payment",
      "Order workflows",
      "Modular REST API architecture",
    ],
    architecture: [
      "HTML, CSS, and JavaScript frontend",
      "Node.js and Express.js backend",
      "MongoDB Atlas database",
      "JWT authentication",
      "PayPal checkout integration",
      "Render and Vercel deployment configuration",
    ],
    github: "https://github.com/RahulKumarsb-45/coffeeblend",
    live: "https://coffeeblend-rho.vercel.app/",
    featured: false,
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);