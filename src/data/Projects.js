
// {
//     id: "",
//     title: "",
//     description: "",
//     overview: "",
//     motivation: "",
//     github:"",
//     demo:"",
//     technologies:[],
//     image:[],
//   },

// Css, C, CPlusplus, Python, Javascript, Html5, Handlebars, Mongodb
const projects = [
    {
        id: "gone-phishing",
        title: "Gone Phishing",
        description: "A second opinion on suspicious links and emails, helping users identify potential phishing attempts.",
        overview: "Gone Phishing is a collaborative phishing detection platform developed through CUNY Tech Prep. It allows users to check suspicious URLs and email content against a database of over 700,000 known malicious entries. The application helps users make more informed decisions before interacting with potentially harmful content.",
        motivation: "When first coming up with this project idea, we did some research regarding the severity of phishing scams and realized how much of a problem it is in today's day and age, costing over 250 million dollars in the USA and billions world-wide. So we decided to create something that could help mitigate the number of potential victims.",
        github: "https://github.com/Phish-Killer/gone-phishing",
        demo: "https://gone-phishing.happybay-733dee2c.northcentralus.azurecontainerapps.io/urlChecker",
        technologies: ["Typescript", "Css", "Docker", "Javascript", "Prisma"],
        image: ["/projects/gone-phishing/gp-email.jpg", "/projects/gone-phishing/gp-landing.jpg"],
        cover: "/projects/gone-phishing/gp-landing.jpg"
    },
    {
        id: "e-paper-calendar",
        title: "ESP32 E-paper Calendar",
        description: "An e-paper display that brings important information into view at a glance, combining a clean, low-power display with real-time updates to keep your schedule, weather, and daily priorities accessible without constantly reaching for your phone.",
        overview: "A low-power, always-on e-paper display designed to make everyday information more accessible. Built using an ESP32, the project integrates Google Calendar and weather APIs to display upcoming events, current weather conditions, and other useful information at a glance. The goal is to create a simple, distraction-free alternative to constantly checking your phone, keeping important information visible right where you need it.",
        motivation: "I wanted a simple way for people to know whether I was busy in my room before walking in and interrupting me. To solve this, I built a door-mounted e-paper display that shows my upcoming Google Calendar events and availability at a glance. This allows others to see when I'm occupied without having to knock or interrupt, while giving me a practical way to communicate my schedule. What started as a small personal convenience turned into an interesting project combining hardware, software, and API integration.",
        github: "https://github.com/Brian-Zhg/E-Paper-Project/tree/main",
        demo: "",
        technologies: ["C", "C++", "Google Calendar", ],
        image: ["/projects/e-paper/epaper.png"],
        cover: "/projects/e-paper/epaper.png"
    },
    {
        id: "locked-in",
        title: "LockedIn",
        description: "A productivity tool designed to help you stay focused by blocking distracting websites, minimizing interruptions, and creating a distraction-free environment when you need to lock in and get work done.",
        overview: "LockedIn is a Chrome extension designed to help you eliminate distractions and stay focused while working. By blocking distracting websites, it helps you build better habits, maintain productivity, and dedicate your time to what matters most. Whether you're studying, working on a project, or preparing for an important deadline, LockedIn helps you stay on track when it's time to lock in.",
        motivation: "I noticed that I was spending too much time doomscrolling on my phone, so I downloaded an app to help limit my screen time. However, I soon realized that I was simply shifting those distractions to my computer instead. That got me thinking: while there are plenty of tools to limit phone usage, I wanted to create something that addressed distractions on the desktop. That's what inspired me to build LockedIn: a Chrome extension designed to help people eliminate distractions and focus on what matters when it's time to lock in.",
        github: "https://github.com/Brian-Zhg/TimeLens",
        demo: "https://chromewebstore.google.com/detail/lockedin-%E2%80%94-website-blocke/lkncbmllphbkdjkgbjgfcajcfbnmmlle?hl=en",
        technologies: ["Javascript", "Html5", "Css"],
        image: ["/projects/LockedIn/lockedin-mode.jpg", "/projects/LockedIn/lockedin-blocked.jpg",  "/projects/LockedIn/lockedin-start.jpg"],
        cover: "/projects/LockedIn/lockedin-start.jpg",
    },
    {
        id: "web-prod-1",
        title: "Survive the forest",
        description: "Web game created in JS, HTML, and CSS, make it out of the forest and back to your car",
        overview: "This was the first project I created in my Web Production class, where I wanted to mimic an early 2000's flash game that depicts someone stuck in a forest amidst a zombie apocolypse.",
        motivation: "I always loved zombie games and wanted to bring my vision of a simple zombie survival to life in a nostolgic flash game.",
        github: "https://github.com/Brian-Zhg/project-1",
        demo: "https://brian-zhg.github.io/project-1/",
        technologies: ["Javascript", "Html5", "Css"],
        image: ["/projects/webprod-1/stf-start.jpg", "/projects/webprod-1/stf-car.jpg", "/projects/webprod-1/stf-win.jpg"],
        cover: "/projects/webprod-1/stf-win.jpg"
    },
    {
        id: "web-prod-3",
        title: "Quotes That Stuck",
        description: "A wall of quotes that makes you view life just a tad bit differently",
        overview: "A collection of thought-provoking quotes designed to inspire reflection and offer new perspectives on everyday life. Built as an interactive space where users can share, discover, and revisit words that resonate with them, the project aims to remind us that sometimes, all it takes is a different perspective to see things in a new light.",
        motivation: "I'm known to all my friends as someone who'll dump random quotes with no context and so I wanted to create something that allows other people to share what quotes they find to be life altering or maybe shifted a narrative they originally had.",
        github: "https://github.com/Brian-Zhg/final-project",
        demo: "https://final-project-alpha-navy.vercel.app/",
        technologies: ["Css","Javascript","Handlebars","Mongodb"],
        image: ["/projects/webprod-3/qts-start.jpg", "/projects/webprod-3/quotesnobg.png"],
        cover: "/projects/webprod-3/quotesnobg.png" 
    },

];

export default projects;