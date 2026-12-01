// Screenshots go in /public/work using the file names below.
// Until a screenshot exists, the card shows a simple placeholder frame.

export const projects = [
  {
    slug: "website-auditor-pro",
    title: "Website Auditor Pro",
    summary:
      "Paste a URL and get a report on its performance, SEO and usability. A React front end talks to a Flask API that pulls live data from Google PageSpeed Insights and turns it into a downloadable PDF.",
    role: "Design and full-stack build",
    stack: ["React", "Python", "Flask", "PageSpeed Insights API"],
    image: "/work/website-auditor-pro.png",
    links: {
      live: "https://website-auditor-pro.vercel.app",
      code: "",
    },
  },
  {
    slug: "koffiracha",
    title: "Koffiracha",
    summary:
      "A neo-brutalist product landing page built around scroll. Sections move at different speeds, and the type scales fluidly from phone to desktop.",
    role: "Visual design and front end",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    image: "/work/koffiracha.png",
    links: {
      live: "https://spicy-sauce.vercel.app",
      code: "",
    },
  },
  {
    slug: "vibe-station",
    title: "Vibe Station",
    summary:
      "An e-commerce landing page with a black-and-gold visual system. Product images are masked to consistent aspect ratios so the grid stays tidy whatever photo is uploaded.",
    role: "Visual design and front end",
    stack: ["React", "CSS"],
    image: "/work/vibe-station.png",
    links: {
      live: "https://vibestation-kappa.vercel.app",
      code: "",
    },
  },
  {
    slug: "flora",
    title: "Flora",
    summary:
      "A floral subscription app for busy creatives who want arrangements that match their space. I took it from user research and wireframes to a high-fidelity Figma prototype.",
    role: "UX research and UI design",
    stack: ["Figma", "User research", "Prototyping"],
    image: "/assets/flora/cover.png",
    links: {
      caseStudy: "/flora",
      prototype:
        "https://www.figma.com/proto/JadvWm5cqbwAqT7e0gaWik/Flora---Google-UX-Capstone?node-id=12-191&p=f&t=ST3FzH0a3u0uCLnc-1&scaling=min-zoom&content-scaling=fixed&page-id=3%3A5",
    },
  },
];
