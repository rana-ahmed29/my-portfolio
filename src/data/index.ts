export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I build clean, responsive interfaces and keep clients in the loop",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I work remotely, across time zones",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    // Education
    title: "B.Sc. in Computer Science",
    description: "Menoufia University · 2020 - 2024",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    // Experience
    title: "WordPress Web Designer",
    description: "Experience · Al-Rimal Group, UAE (Remote) · 2025 - Present",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "FreshCart - E-commerce Web Application",
    des: "A responsive e-commerce app with product browsing, search, categories, cart, wishlist and product comparison, built with the Next.js App Router.",
    img: "/freshcart.png",
    // Next.js, React, TypeScript, Tailwind CSS
    iconLists: ["/next.svg", "/re.svg", "/ts.svg", "/tail.svg"],
    link: "https://freshcart-rana.vercel.app",
  },
  {
    id: 2,
    title: "Route Posts - Social Media Web App",
    des: "A social media app with a personalized feed, posts, comments, likes, bookmarks, notifications and profile management with photo cropping, built with React, TypeScript and Vite.",
    img: "/route-posts.png",
    // React, TypeScript, Vite
    iconLists: ["/re.svg", "/ts.svg", "/vite.svg"],
    link: "https://route-posts-pink.vercel.app",
  },
  {
    id: 3,
    title: "Diabest - Graduation Project (A+)",
    des: "A mobile app for people with diabetes that receives glucose readings from a non-invasive measuring device. I worked on the UI design and system analysis.",
    img: "/diabest.png",
    // Figma (UI design)
    iconLists: ["/figma.svg"],
    link: "https://github.com/rana-ahmed29", // TODO: replace with the Diabest link
  },
  {
    id: 4,
    title: "Wanderlust - Travel Dashboard",
    des: "A travel dashboard to explore countries, public holidays, events, weather forecasts and live currency conversion, built with HTML, CSS, JavaScript and multiple APIs.",
    img: "/wanderlust.png",
    // HTML, CSS, JavaScript
    iconLists: ["/html5.svg", "/css3.svg", "/js.svg"],
    link: "https://rana-ahmed29.github.io/Wanderlust---Your-Global-Travel-Planner-/",
  },
  {
    id: 5,
    title: "COSMOS - Space Dashboard",
    des: "An interactive space dashboard with NASA's Astronomy Picture of the Day, upcoming launches and missions, and a planetary explorer, using live data from multiple APIs.",
    img: "/cosmos.png",
    // HTML, Tailwind CSS, JavaScript
    iconLists: ["/html5.svg", "/tail.svg", "/js.svg"],
    link: "https://rana-ahmed29.github.io/COSMOS-space-Dashboard/",
  },
  {
    id: 6,
    title: "Contact Management System",
    des: "A JavaScript app to add, edit, delete and search contacts, with favorites and emergency contacts for quick access.",
    img: "/contact-manager.png",
    // HTML, CSS, JavaScript
    iconLists: ["/html5.svg", "/css3.svg", "/js.svg"],
    link: "https://rana-ahmed29.github.io/contact-management-system/",
  },
  {
    id: 7,
    title: "Nordic Biz Hub - WordPress Website",
    des: "A responsive Swedish business website for an AI-powered accounting, marketing and business support company, built with WordPress.",
    img: "/nordic-biz-hub.png",
    // WordPress, Elementor
    iconLists: ["/wordpress.svg", "/elementor.svg"],
    link: "https://nordicbizhub.com",
  },
  {
    id: 8,
    title: "Nadeen Alfahad - Shopify Perfume Store",
    des: "An online store for an Emirati perfume house in Abu Dhabi, with a product collection, multi-currency pricing and a WhatsApp chat button, built with Shopify.",
    img: "/nadeen-alfahad.png",
    // Shopify
    iconLists: ["/shopify.svg"],
    link: "https://nadeenalfahad.com",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "WordPress Web Designer - Al-Rimal Group (Remote, UAE)",
    desc: "Building responsive WordPress sites with Elementor, WooCommerce stores and Shopify shops for clients since 2025.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "React & Next.js Development Diploma - Route Academy",
    desc: "Feb 2026 – Oct 2026. Developed two web applications: FreshCart, an e-commerce platform built with Next.js, TypeScript, Redux Toolkit, and TanStack Query, and Route Posts, a social media application built with React. Focused on responsive UI development, API integration, and efficient state management.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "React Summer Training - ITI Menoufia",
    desc: "Summer 2022 training in React development at the Information Technology Institute.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "HR Co-Leader - ICPC Community, Menoufia",
    desc: "Helped lead the community's team from 2022 to 2024 while studying Computer Science.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    href: "https://github.com/rana-ahmed29",
  },
  {
    id: 2,
    img: "/link.svg",
    href: "https://www.linkedin.com/in/rana-ahmed-30706b234/",
  },
  {
    id: 3,
    img: "/behance.svg", // you need to add this icon to public/
    href: "https://www.behance.net/rana_ahmed303",
  },
];

export const skills = [
  {
    category: "Front-End Development",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Responsive Web Design",
    ],
  },
  {
    category: "UI Libraries & Styling",
    items: ["Tailwind CSS", "Bootstrap", "shadcn/ui", "HeroUI"],
  },
  {
    category: "State Management & Data Fetching",
    items: ["Redux Toolkit", "TanStack Query"],
  },
  {
    category: "API Integration & Tools",
    items: ["RESTful APIs", "Fetch API", "Axios", "Postman", "Git", "GitHub"],
  },
  {
    category: "CMS & E-commerce",
    items: ["WordPress", "Shopify", "WooCommerce", "Theme Customization"],
  },
  {
    category: "UI/UX Design",
    items: [
      "Wireframing",
      "Prototyping",
      "User-Centered Design",
      "Responsive Design",
      "User Research",
    ],
  },
  {
    category: "Programming Languages & Databases",
    items: ["C++", "Java", "Python", "SQL Server", "Oracle", "MongoDB"],
  },
];
