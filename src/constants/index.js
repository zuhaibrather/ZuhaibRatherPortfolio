import project1 from "../assets/projects/project-1.png";
import imdb from "../assets/projects/imdbclone.png";
import project3 from "../assets/projects/project-3.png";
import project4 from "../assets/projects/project-4.png";

export const HERO_CONTENT = `I am a passionate full stack developer with a knack for crafting robust and scalable web applications. I have honed my skills in front-end technologies like React and Next.js, as well as back-end technologies like Node.js, Express.js and MongoDB. My goal is to leverage my expertise to create innovative solutions that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT = `I am a dedicated and versatile full stack developer with a passion for creating efficient and user-friendly web applications. I have worked with a variety of technologies, including React, Next.js, Express.js,  and MongoDB. My journey in web development began with a deep curiosity for how things work, and it has evolved into a career where I continuously strive to learn and adapt to new challenges. I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions. Outside of coding, I enjoy staying active, exploring new technologies, and contributing to open-source projects.`;

export const EXPERIENCES = [
  {
    year: "2024 - 2025",
    role: " Full Stack Developer Trainee",
    company: "Tsi Learning",
    description: `Maintaining web applications using JavaScript, React.js, Express,js and Node.js. Implemented RESTful APIs and integrated with MongoDB databases.`,
    technologies: ["Javascript", "React.js", "Next.js", "mongoDB"],
  },
  // {
  //   year: "2022 - 2023",
  //   role: "Frontend Developer",
  //   company: "Adobe",
  //   description: `Designed and developed user interfaces for web applications using Next.js and React. Worked closely with backend developers to integrate frontend components with Node.js APIs. Implemented responsive designs and optimized frontend performance.`,
  //   technologies: ["HTML", "CSS", "Vue.js", "mySQL"],
  // },
  // {
  //   year: "2021 - 2022",
  //   role: "Full Stack Developer",
  //   company: "Facebook",
  //   description: `Developed and maintained web applications using JavaScript, React.js, and Node.js. Designed and implemented RESTful APIs for data communication. Collaborated with cross-functional teams to deliver high-quality software products on schedule.`,
  //   technologies: ["Python", "Svelte", "Three.js", "Postgres"],
  // },
  // {
  //   year: "2020 - 2021",
  //   role: "Software Engineer",
  //   company: "Paypal",
  //   description: `Contributed to the development of web applications using JavaScript, React.js, and Node.js. Managed databases and implemented data storage solutions using MongoDB. Worked closely with product managers to prioritize features and enhancements.`,
  //   technologies: ["Ruby", "Rails", "PHP", "Sqlite"],
  // },
];

export const PROJECTS = [
  {
    title: "Video Call App",
    image: project1,
    description:
      "Developed a React-based video conferencing app using ZEGOCLOUD UIKit with dynamic room management.",
    technologies: ["HTML", "CSS", "React", "React Router", "ZEGOCLOUD"],
    link: "https://video-call-app-git-main-zuhaibrathers-projects.vercel.app/",
  },
  {
    title: "IMDB Clone Website",
    image: imdb,
    description:
      "Built an IMDb clone using React and TMDb API, featuring dynamic movie lists, detailed pages, and responsive UI with skeleton loaders and reusable components.",
    technologies: [
      "HTML",
      "CSS",
      "React",
      "React Router",
      "JavaScript",
      "TMDb API",
    ],
    link: "https://imdb-clone-git-main-zuhaibrathers-projects.vercel.app/",
  },
  {
    title: "Portfolio Website",
    image: project3,
    description:
      "A personal portfolio website showcasing projects, skills, and contact information.",
    technologies: ["React", "TailwindCSS", "JavaScript", "Bootstrap"],
    link: "https://zuhaib-rather-portfolio-git-main-zuhaibrathers-projects.vercel.app/",
  },
  {
    title: "Realtime Device Tracker",
    image: project4,
    description:
      "Developed a real-time location tracking web application using Node.js, Express, Socket.IO, and Leaflet.js. Implemented live device tracking on interactive maps with EJS templating and custom frontend (HTML, CSS, JS). Deployed and optimized for scalability.",
    technologies: [
      "HTML",
      "CSS",
      "Node.js",
      "Express",
      "Socket.IO",
      "Leaflet.js",
    ],
    link: "https://realtime-tracking-device-production.up.railway.app/",
  },
];

export const CONTACT = {
  address: "Mehjoor-Nagar ,Srinagr,Jammu & Kashmir, India ",
  phoneNo: "+91 9541984176 ",
  email: "zuhaibrather2@gmail.com",
};
