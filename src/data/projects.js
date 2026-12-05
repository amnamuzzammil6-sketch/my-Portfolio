// Screenshots go in /public/work using the file names below.
// Until a screenshot exists, the card shows a simple placeholder frame.

export const projects = [
  {
    slug: "flora",
    tag: "UX case study",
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
  {
    slug: "website-auditor-pro",
    tag: "Full-stack",
    title: "Website Auditor Pro",
    summary:
      "Enter a website, and optionally a competitor, and get a performance, SEO and UX/UI report. A React front end talks to a Flask API that pulls live data from Google PageSpeed Insights and turns it into a downloadable PDF.",
    role: "Design and full-stack build",
    stack: ["React", "Python", "Flask", "PageSpeed Insights API"],
    image: "/work/website-auditor-pro.png",
    links: {
      live: "https://website-auditor-pro.vercel.app",
      code: "",
    },
  },
  {
    slug: "naam-coffee",
    tag: "Brand and front end",
    title: "NAAM Coffee",
    summary:
      "A landing page for a new café brand with the line \"Every cup has a story.\" I took the cream and espresso look from its social media and turned it into a one-page site with signature drinks, a tabbed menu and gentle scroll animations.",
    role: "Web design and front end",
    stack: ["React", "Vite", "CSS", "Responsive design"],
    image: "/work/naam-coffee.png",
    links: {
      live: "https://naam-coffee.vercel.app",
      code: "",
    },
  },
  {
    slug: "koffiracha",
    tag: "Front end",
    title: "Koffiracha",
    summary:
      "A neo-brutalist product landing page built around scroll. Sections move at different speeds, and the type scales fluidly from phone to desktop.",
    role: "Visual design and front end",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    image: "/work/koffiracha.jpg",
    links: {
      live: "https://spicy-sauce.vercel.app",
      code: "",
    },
  },
  {
    slug: "vibe-station",
    tag: "Brand and front end",
    title: "Vibe Station",
    summary:
      "A student startup stall at IBIT, University of the Punjab, built around games, bread pudding and customer engagement. I led it from sourcing and budgeting to marketing, and built this site as its digital hub.",
    role: "Project lead, brand and front end",
    stack: ["React", "CSS", "Branding", "Marketing"],
    image: "/work/vibe-station.jpg",
    links: {
      live: "https://vibestation-five.vercel.app",
      code: "",
    },
  },
  {
    slug: "customer-segmentation",
    tag: "Data analysis",
    title: "Customer Segmentation",
    summary:
      "An analysis of a public online-retail dataset with over 500,000 transactions. I cleaned the data in R, scored every customer on how recently, how often and how much they buy (RFM), and grouped them into five segments. The result recommends a win-back campaign for at-risk customers and a rewards programme for the best ones.",
    role: "Data analysis with SQL and R",
    stack: ["SQL", "R", "RFM analysis", "ggplot2"],
    image: "/work/customer-segmentation.png",
    links: {
      code: "https://github.com/amnamuzzammil6-sketch/Retail-Customer-Segmentation-Analysis",
      sql: "https://github.com/amnamuzzammil6-sketch/Retail-Customer-Segmentation-Analysis/blob/main/RFM_Query.sql",
    },
  },
];
