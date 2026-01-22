/**
 * 📸 Image Assets Guide
 * 
 * 🟦 Thumbnail (Grid)
 *    - Size: 800x500px (approx 16:10 ratio)
 *    - Style: Device mockup or clean UI crop (Top-aligned)
 *    - Note: The bottom ~15% may be cropped on wider screens due to 'cover' fit.
 * 
 * 🟨 Detail Hero (Main View)
 *    - Size: 1280x720px (16:9 ratio)
 *    - Style: Full laptop/dashboard view
 *    - Fit: Contained fully within the viewer.
 */

export const projectsData = [
    // --- 🚀 SaaS Product (Own Build) ---
    {
        id: "flowpos",
        title: "FlowPOS - Complete Point of Sale System",
        category: "SaaS Product",
        description: "Cloud-connected Point of Sale system built for Indian retail businesses, restaurants, and small businesses. Full-stack SaaS application with real-time cloud synchronization and subscription-based features.",
        detailedOverview: "FlowPOS is a comprehensive billing and POS ecosystem with intelligent caching, multi-device session management, and advanced business analytics. Features WhatsApp invoice sharing, email automation with OTP verification, and tiered subscription plans. Built with React Native (Expo) for cross-platform mobile experience, Node.js/Express backend, and Supabase PostgreSQL database with Row-Level Security policies.",
        features: [
            "Product inventory management with low stock alerts",
            "Multi-payment support (Cash, Card, UPI/QR) with PDF invoices",
            "WhatsApp invoice sharing & email automation",
            "Real-time analytics dashboard with revenue tracking",
            "Cloud synchronization with intelligent caching",
            "Multi-device session management & subscription tiers",
            "Secure authentication with OTP verification",
            "Advanced reports with CSV & PDF export",
            "Comprehensive API documentation"
        ],
        techDetails: "Built with React Native (Expo) for mobile, featuring React Navigation and AsyncStorage for local data persistence. Backend powered by Node.js and Express with secure authentication and Nodemailer for email automation. Supabase PostgreSQL database with Row-Level Security. Implements intelligent caching with write-through synchronization and comprehensive error handling. Tested with Jest and fast-check frameworks.",
        stack: ["React Native", "Expo", "Node.js", "Express.js", "PostgreSQL", "Supabase", "Nodemailer"],
        links: {
            code: "https://github.com/abishab77/flowpos"
        },
        images: [
            "/assets/flowpos/0abb191e-c159-4272-a58f-526475f87399.png",
            "/assets/flowpos/2d6135b4-d97c-4db3-93e4-e14305e72d2f.png",
            "/assets/flowpos/69790236-48da-4b19-89fa-381ac7ced96c.png",
            "/assets/flowpos/c15571e4-6cb1-4747-a10a-187472347d79.png",
            "/assets/flowpos/c3318b33-e4cd-4b70-8973-edeb94931758.png",
            "/assets/flowpos/cfdf5af0-9ce9-496d-88ef-edd33a0a2684.png",
            "/assets/flowpos/e724025b-17e0-423b-a5b3-e20b44097e46.png",
            "/assets/flowpos/eed39573-7e47-4377-99a9-7f7343bafff8.png",
            "/assets/flowpos/f4b61e5a-7357-4b51-814b-a4864b51342e.png"
        ],
        isFreelance: true,
        badge: "SaaS Product"
    },

    // --- ⭐ Featured Freelance Projects ---
    /*
    {
        id: "humanlly",
        title: "Humanlly Textile",
        category: "Freelance Project",
        description: "A high-end, production-ready website for a premium knitted garment manufacturer based in Tiruppur. Focused on sustainability branding and international appeal.",
        detailedOverview: "This project required a complete brand overhaul for a textile manufacturer. The challenge was to create a digital presence that felt 'premium' and 'organic' simultaneously. I utilized React 18 and TypeScript to ensure type safety and performance, while Tailwind CSS allowed for a rapid, custom design system.",
        features: [
            "Custom design system with purple & yellow branding",
            "Smooth scroll animations using Intersection Observer",
            "Advanced responsive navigation",
            "WCAG AA accessibility compliance"
        ],
        techDetails: "Leveraged React 18's concurrency features for smooth transitions. TypeScript was essential for maintaining the large codebase of garment catalogs.",
        stack: ["React 18", "TypeScript", "Tailwind CSS"],
        links: { code: "#", live: "#" },
        images: ["/assets/detail-ui.png", "/assets/detail-mobile.png"],
        isFreelance: true,
        badge: "Freelance"
    },
    {
        id: "autointelli",
        title: "AutoIntelli",
        category: "Freelance (Frontend Contribution)",
        description: "Contributed to the frontend implementation of AutoIntelli’s business website, ensuring UI consistency and responsiveness across devices.",
        detailedOverview: "AutoIntelli needed a frontend specialist to translate their Figma designs into pixel-perfect code. My role focused on the layout structure, ensuring that the complex service grids and information architecture looked good on mobile and desktop screens.",
        features: [
            "Responsive UI implementation",
            "Cross-device compatibility checks",
            "Collaboration with backend teams"
        ],
        techDetails: "Pure HTML/CSS/JS was chosen for maximum performance and SEO control. CSS Grid was heavily used for the layout.",
        stack: ["HTML", "CSS", "JavaScript"],
        links: { code: "#", live: "http://autointelli.com/" },
        images: ["/assets/detail-code.png", "/assets/detail-ui.png"],
        isFreelance: true
    },
    */
    {
        id: "blacmelo",
        title: "Blacmelo Clothing",
        category: "Freelance (Shopify)",
        description: "Managed and customized a Shopify-based e-commerce store. Handled theme customizations, product updates, and UI/UX improvements.",
        detailedOverview: "For Blacmelo, the goal was to keep the store fresh and functional. This involved diving into Shopify's Liquid template language to make customizations that the default theme editor couldn't handle, such as specific product page layouts.",
        features: [
            "Custom Shopify theme development",
            "Inventory and product management",
            "UX performance optimizations"
        ],
        techDetails: "Shopify Liquid templating language and standard web technologies.",
        stack: ["Shopify", "Liquid", "E-commerce"],
        links: { live: "https://blacmelo.com/" },
        images: [
            "/assets/Blacmelo/Screenshot (387).png",
            "/assets/Blacmelo/Screenshot (388).png",
            "/assets/Blacmelo/Screenshot (389).png",
            "/assets/Blacmelo/Screenshot (390).png",
            "/assets/Blacmelo/Screenshot (391).png",
            "/assets/Blacmelo/Screenshot (392).png",
            "/assets/Blacmelo/Screenshot (240).png",
            "/assets/Blacmelo/Screenshot (291).png"
        ],
        isFreelance: true
    },
    {
        id: "blesty",
        title: "Blesty Studio – Music Studio Portfolio",
        category: "Freelance Project (Nov 2024 - Jan 2025)",
        description: "Developed a responsive portfolio website for Blesty Studio, featuring a clean user interface, smooth animations, and email subscription functionality.",
        detailedOverview: "Built primarily with HTML, CSS, and JavaScript to create an immersive portfolio experience with smooth animations and transitions. Designed custom layouts and interactive elements from scratch. Integrated PHPMailer for the email subscription system to help the studio build their audience. Focused on performance optimization and cross-browser compatibility.",
        features: [
            "Responsive portfolio showcase",
            "Smooth animations and transitions",
            "PHPMailer email subscription system",
            "Custom subscription form with real-time validation",
            "Secure email confirmations",
            "Cross-browser compatibility",
            "Mobile-responsive design"
        ],
        techDetails: "Built using HTML, CSS, and JavaScript for the frontend with smooth animations. PHPMailer integration provides secure email subscription functionality. MySQL database stores subscriber information. Optimized for performance and cross-browser compatibility.",
        stack: ["HTML", "CSS", "JavaScript", "PHP", "PHPMailer", "MySQL"],
        links: { code: "https://github.com/abishab77/blestystudio", live: "https://blestystudio.com/" },
        images: [
            "/assets/Blestystudio/Screenshot (376).png",
            "/assets/Blestystudio/Screenshot (377).png",
            "/assets/Blestystudio/Screenshot (378).png",
            "/assets/Blestystudio/Screenshot (379).png",
            "/assets/Blestystudio/Screenshot (380).png",
            "/assets/Blestystudio/Screenshot (381).png",
            "/assets/Blestystudio/Screenshot (382).png",
            "/assets/Blestystudio/Screenshot (383).png",
            "/assets/Blestystudio/Screenshot (384).png",
            "/assets/Blestystudio/Screenshot (385).png",
            "/assets/Blestystudio/Screenshot (386).png"
        ],
        isFreelance: true
    },
    {
        id: "shantha",
        title: "Shantha Aluminium",
        category: "Freelance (Rapid Dev)",
        description: "Delivered a complete business website within 24 hours using Lovable AI. Features a modern, professional design showcasing the company's aluminium products and services.",
        detailedOverview: "When Shantha Aluminium needed an online presence urgently, I leveraged AI-assisted development with Lovable to rapidly design and deploy a production-ready website. The challenge was to create a professional corporate identity that highlighted their product catalog, company values, and contact information while maintaining visual appeal and responsive design—all within an extremely tight deadline.",
        features: [
            "Rapid 24-hour delivery from concept to deployment",
            "Professional corporate branding and layout",
            "Comprehensive product and service showcase",
            "Mobile-responsive design",
            "Contact forms and business information sections",
            "Optimized for performance and SEO"
        ],
        techDetails: "Rapidly prototyped using Lovable AI platform with custom refinements. Fine-tuned styling with custom CSS to match brand requirements. Deployed on Lovable's hosting infrastructure for reliability and speed.",
        stack: ["Lovable", "HTML", "CSS"],
        links: { live: "https://shantha-aluminum-website.lovable.app/" },
        images: [
            "/assets/ShanthaAlumunium/Screenshot (69).png",
            "/assets/ShanthaAlumunium/Screenshot (70).png",
            "/assets/ShanthaAlumunium/Screenshot (71).png",
            "/assets/ShanthaAlumunium/Screenshot (72).png",
            "/assets/ShanthaAlumunium/Screenshot (73).png",
            "/assets/ShanthaAlumunium/Screenshot (74).png",
            "/assets/ShanthaAlumunium/Screenshot (75).png",
            "/assets/ShanthaAlumunium/Screenshot (76).png",
            "/assets/ShanthaAlumunium/Screenshot (77).png",
            "/assets/ShanthaAlumunium/Screenshot (78).png",
            "/assets/ShanthaAlumunium/Screenshot (79).png",
            "/assets/ShanthaAlumunium/Screenshot (80).png",
            "/assets/ShanthaAlumunium/Screenshot (81).png",
            "/assets/ShanthaAlumunium/Screenshot (82).png",
            "/assets/ShanthaAlumunium/Screenshot (83).png"
        ],
        isFreelance: true
    },

    // --- 🎓 Academic / Professional ---
    {
        id: "donorhub",
        title: "DonorHub - Online Donation Management System",
        category: "Academic Project (Dec 2024 - Mar 2025)",
        description: "Collaborated on building a donation platform supporting blood, food, and cloth donations with role-based functionalities.",
        detailedOverview: "Developed backend logic for managing user requests, donor responses, and real-time updates. Implemented automated email notifications to alert recipients when a donor accepts their request, enhancing communication efficiency. Built as part of academic curriculum with real-world application focus.",
        features: [
            "Role-based access control (Donor, NGO, Admin)",
            "Real-time request and response management",
            "Automated email notifications for donor-recipient matching",
            "Multi-donation type support (Blood, Food, Cloth)",
            "REST API architecture for scalability",
            "WAMP stack deployment"
        ],
        techDetails: "Backend built with Node.js and Express.js for robust API logic. MySQL database manages relational data between users, donations, and requests. Automated email system enhances communication workflow. Deployed on WAMP stack for development and testing.",
        stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MySQL", "REST APIs", "WAMP"],
        links: { code: "https://github.com/abishab77/DonorHub" },
        images: [
            "/assets/Donorhub/Home-1.png",
            "/assets/Donorhub/Home-2.png",
            "/assets/Donorhub/Home-3.png",
            "/assets/Donorhub/Home-4.png",
            "/assets/Donorhub/Donation category.png",
            "/assets/Donorhub/Blood request.png",
            "/assets/Donorhub/Food donation.png",
            "/assets/Donorhub/Food request.png",
            "/assets/Donorhub/Cloth donation.png",
            "/assets/Donorhub/Cloth request.png",
            "/assets/Donorhub/Admin.png",
            "/assets/Donorhub/Donor.png",
            "/assets/Donorhub/Ngo.png",
            "/assets/Donorhub/Recipient.png",
            "/assets/Donorhub/Volunteer.png",
            "/assets/Donorhub/Post-1.png",
            "/assets/Donorhub/Post-2.png",
            "/assets/Donorhub/Category selection.png",
            "/assets/Donorhub/Contactus.png"
        ],
        isFreelance: false
    },

    // --- 🧠 Productive Side Projects ---
    {
        id: "prompt-gen",
        title: "Prompt Generator",
        category: "Productivity Tool (Aug 2025)",
        description: "Built a Personal Prompt Generator using React, TailwindCSS, Cursor AI, Gemini API, and Claude to create, customize, and reuse AI prompts across multiple platforms.",
        detailedOverview: "Provides creators, coders, and teams with a seamless, organized, and creative workspace for managing prompts without the hassle. Built with modern tooling including Cursor AI for development acceleration and Claude for enhanced AI capabilities.",
        features: [
            "Gemini-powered prompt generation",
            "Categories & tone adjustments",
            "Export options (PDF)",
            "Reusable templates",
            "Multi-platform compatibility"
        ],
        techDetails: "Built with React for a dynamic UI, TailwindCSS for rapid styling, integrated Gemini API and Claude for AI-powered prompt generation. Cursor AI was used throughout development for enhanced productivity and code quality.",
        stack: ["React", "TailwindCSS", "Gemini API", "Claude", "Cursor AI"],
        links: { code: "https://github.com/abishab77/Promptgenerator", live: "https://promptgenerator-one.vercel.app/" },
        images: [
            "/assets/Prompt generator/Screenshot (393).png",
            "/assets/Prompt generator/Screenshot (394).png",
            "/assets/Prompt generator/Screenshot (395).png",
            "/assets/Prompt generator/Screenshot (396).png",
            "/assets/Prompt generator/Screenshot (397).png",
            "/assets/Prompt generator/Screenshot (398).png",
            "/assets/Prompt generator/Screenshot (399).png",
            "/assets/Prompt generator/Screenshot (400).png",
            "/assets/Prompt generator/Screenshot (401).png"
        ],
        isFreelance: false
    },

    // --- 🛠 Practice Projects ---
    {
        id: "weather",
        title: "Weather App",
        category: "Practice Project",
        description: "Developed a dynamic and user-friendly weather application using HTML, CSS, and JavaScript.",
        detailedOverview: "This project showcases the ability to design and implement a clean and intuitive user interface, integrate weather data through an API to provide real-time information, utilize JavaScript for dynamic content updates and interactive features, and optimize the application for responsiveness across different devices. Enhanced front-end development skills while creating a practical tool for everyday use.",
        features: [
            "Clean and intuitive user interface",
            "Real-time weather data via API integration",
            "Dynamic content updates with JavaScript",
            "Interactive features and animations",
            "Responsive design for all devices",
            "Error handling for invalid locations"
        ],
        stack: ["HTML", "CSS", "JavaScript", "Weather API"],
        links: { code: "https://github.com/abishab77/Projects/tree/main/Weather-App", live: "https://abishab77.github.io/Projects/Weather-App/" },
        images: [
            "/assets/weather/thumbnail.png",
            "/assets/weather/Screenshot_20260119-220614_DuckDuckGo.jpg",
            "/assets/weather/Screenshot_20260119-220626_DuckDuckGo.jpg",
            "/assets/weather/Screenshot_20260119-220642_DuckDuckGo.jpg",
            "/assets/weather/Screenshot_20260119-220657_DuckDuckGo.jpg",
            "/assets/weather/Screenshot_20260119-220710_DuckDuckGo.jpg"
        ],
        isFreelance: false,
        galleryLayout: "mobile"
    },
    {
        id: "form-valid",
        title: "Form Validation with Real-time Feedback",
        category: "Practice Project",
        description: "Developed a dynamic form with validation functionalities using HTML, CSS, and JavaScript. The form includes fields for name, email, password, and password confirmation.",
        detailedOverview: "Enhanced user experience with real-time feedback using JavaScript, providing immediate error messages for invalid entries. Implemented HTML5 validation attributes (required, pattern, etc.) for basic validation. Ensured data integrity by preventing form submission with incomplete or incorrect information.",
        features: [
            "HTML5 validation attributes (required, pattern)",
            "Real-time JavaScript validation",
            "Immediate error feedback for invalid entries",
            "Name, email, password, and confirmation fields",
            "Data integrity enforcement",
            "User-friendly error messages"
        ],
        stack: ["HTML", "CSS", "JavaScript"],
        links: { code: "https://github.com/abishab77/Projects/tree/main/Form%20validation", live: "https://codepen.io/Abinash-S-the-sans/details/PovpPpZ" },
        images: [
            "/assets/form-validation/thumbnail.png",
            "/assets/form-validation/Screenshot_20260119-220851_DuckDuckGo.jpg",
            "/assets/form-validation/Screenshot_20260119-220910_DuckDuckGo.jpg",
            "/assets/form-validation/Screenshot_20260119-220926_DuckDuckGo.jpg",
            "/assets/form-validation/Screenshot_20260119-221119_DuckDuckGo.jpg"
        ],
        isFreelance: false,
        galleryLayout: "mobile"
    },
    {
        id: "calculator",
        title: "Interactive Calculator",
        category: "Practice Project",
        description: "Built a functional calculator web application using HTML, CSS, and JavaScript. This calculator performs basic mathematical operations like addition, subtraction, multiplication, and division.",
        detailedOverview: "Developed to practice core JavaScript logic and state management without relying on frameworks. Implements clean arithmetic operations with an intuitive user interface. Focus on vanilla JavaScript fundamentals and DOM manipulation.",
        features: [
            "Addition, subtraction, multiplication, division",
            "Keyboard support for input",
            "Clear and responsive UI",
            "Vanilla JavaScript implementation",
            "State management without frameworks"
        ],
        stack: ["HTML", "CSS", "JavaScript"],
        links: { code: "https://github.com/abishab77/Projects/tree/main/Calculator", live: "https://codepen.io/Abinash-S-the-sans/details/MWdpKbL" },
        images: [
            "/assets/calculator/thumbnail.png",
            "/assets/calculator/Screenshot_20260119-220756_DuckDuckGo.jpg",
            "/assets/calculator/Screenshot_20260119-220804_DuckDuckGo.jpg",
            "/assets/calculator/Screenshot_20260119-220810_DuckDuckGo.jpg",
            "/assets/calculator/Screenshot_20260119-220823_DuckDuckGo.jpg"
        ],
        isFreelance: false,
        galleryLayout: "mobile"
    }
];
