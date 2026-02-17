import { Github, Linkedin, Mail, ExternalLink, FileText } from 'lucide-react'

// ============================================
// EDIT YOUR INFO HERE
// ============================================
const DATA = {
  name: "Luis Guzman",
  title: "Full Stack Software Engineer",
  location: "Leicester, MA",
  email: "luis.guzman_jr@yahoo.com",
  github: "https://www.github.com/antilou86",
  linkedin: "https://www.linkedin.com/in/lou-guzman",
  resumeUrl: "/resume.pdf", // Put resume.pdf in the /public folder
  
  about: `
    Hi, I'm Luis! A full stack software engineer with a passion for building scalable, user-centered applications 
    and an enthusiasm for AI-driven development. When I'm not crafting accessible websites and 
    cloud-native solutions, you'll find me teaching my daughter new things or engaged in lifelong 
    learning. I bring a product mindset to every project—building for users around the world as 
    though I were building for my own family.
  `,
  
  skills: [
    { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS"] },
    { category: "Frontend", items: ["React", "React Native", "Redux", "HTML/CSS"] },
    { category: "Backend", items: ["Node.js", "Express", "Java", "Spring", "PostgreSQL", "MongoDB"] },
    { category: "Tools", items: ["Git", "Jest", "Agile/Scrum", "OOP", "Docker", "Vercel"] },
  ],
  
  experience: [
    {
      company: "Microsoft",
      role: "Software Engineer II",
      period: "Apr 2023 - Jul 2025",
      description: "Work with other engineers, project mentor, and managers to contribute meaningfully to a long standing Microsoft software product with millions of active users as well as newer cloud focused large scale systems management product meant to service corporate networks with machines distributed across a global locale. Build on and maintain large scale distributed system for program and file sharing, system update tracking, validation, logging, client health data, systems cataloging, and end-node client machine status updates. Create robust scalable web pages that can handle massive numbers of multinational, enterprise level traffic per day using React TypeScript with a MS Graph backend, powered through the Azure cloud services. Scale up on new technologies as part of company wide AI initiatives, agent coding, integrating AI work streams into existing projects.",
      tech: ["React", "TypeScript", "Azure", "MS Graph"],
    },
    {
      company: "Microsoft",
      role: "Software Engineer",
      period: "Feb 2021 - Apr 2023",
      description: "Work with other engineers, project mentor, and managers to contribute meaningfully to a long standing Microsoft software product with millions of active users as well as newer cloud focused large scale systems management product meant to service corporate networks with machines distributed across a global locale. Build on and maintain large scale distributed system for program and file sharing, system update tracking, and end-node client machine status updates. Identify areas for professional growth and personal interest in order to pursue knowledge as a means of bettering myself as an engineer.",
      tech: ["React", "TypeScript", "Azure"],
    },
    {
      company: "Microsoft",
      role: "Software Engineer Intern",
      period: "Aug 2020 - Dec 2020",
      description: "Attended daily and weekly syncs and standups with project mentors and managers to assure high quality code production. Adapted to new standards and coding languages within a three month time-frame and provide quality code with a strong customer focus while growing as an engineer. Worked with senior engineers, project mentor, and managers to contribute meaningfully to a long standing Microsoft product with millions of active users. Participated in code reviews, accept follow up on feedback as a part of ongoing learning and professional growth.",
      tech: ["JavaScript", "React"],
    },
    {
      company: "BloomTech",
      role: "Section Leader",
      period: "Jun 2020 - Aug 2020",
      description: "Guide and train team leads and their teams of 5-15 student developers to create impressive and successful software applications. Provide iterative and actionable feedback on PRs, assisting with debugging and testing to ensure quality of both the software products and related documentation meet deliverables. Adhere and monitor project requirements with regard to both schedule & completion milestones to ensure the success of the project. Attend daily management meetings to address concerns and any hindrances to ensure healthy product completion times for student dev teams.",
      tech: ["React", "Node.js", "Python"],
    },
    {
      company: "BloomTech",
      role: "Team Leader",
      period: "Jan 2020 - Jun 2020",
      description: "Completing daily live code reviews to help students improve their understanding of the Computer Science curriculum. Emphasizing the use of George Polya's effective problem-solving principles when encountering data structures & algorithms problems. Providing written feedback for students, via weekly sprint reviews, to help students reach mastery of the covered material. Hosting efficient daily stand-up meetings to help identify blockers and to help improve students' collaborative problem-solving skills.",
      tech: ["JavaScript", "Python", "Data Structures"],
    },
  ],
  
  projects: [
    {
      name: "Lupibelle Ceramics",
      description: "A craft website designed for hobby ceramicists to showcase and manage their ceramic artwork and creations. This website has full user auth with JWT, a custom CMS for managing artwork, and a public gallery for sharing work with the world, Stripe Checkout, Resend email notifications for order confirmation and shipment, and easyPost shipping integration for quick and simple shipping creation.",
      tech: ["React", "TypeScript", "Node.js", "Stripe", "Resend", "easyPost"],
      github: "https://github.com/antilou86/lupibelle-ui",
      demo: "https://www.lupibelle.art",
    },
    {
      name: "Amoo-Xing",
      description: "An assistant website for Animal Crossing players to help manage and enhance their gaming experience.",
      tech: ["React", "Node.js"],
      github: "https://github.com/antilou86/AmooXing-FE",
      demo: "https://amoo-xing-fe.vercel.app/",
    },
    {
      name: "Coin Flipper",
      description: "A randomizer and coin flipper tool to help with decision making when you just can't choose.",
      tech: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/antilou86/coinflipper",
      demo: "https://antilou86.github.io/coinflipper/",
    },
  ],
}

// ============================================
// SKILL ICONS (SVG paths from Simple Icons)
// ============================================
const SKILL_ICONS = {
  JavaScript: { color: '#F7DF1E', path: 'M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z' },
  TypeScript: { color: '#3178C6', path: 'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z' },
  Python: { color: '#3776AB', path: 'M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z' },
  SQL: { color: '#4479A1', path: 'M12 0C5.373 0 0 2.69 0 6v12c0 3.31 5.373 6 12 6s12-2.69 12-6V6c0-3.31-5.373-6-12-6zm0 2c5.523 0 10 1.79 10 4s-4.477 4-10 4S2 8.21 2 6s4.477-4 10-4zm0 20c-5.523 0-10-1.79-10-4v-3.5c2.133 1.54 5.857 2.5 10 2.5s7.867-.96 10-2.5V18c0 2.21-4.477 4-10 4zm0-7c-5.523 0-10-1.79-10-4V7.5C4.133 9.04 7.857 10 12 10s7.867-.96 10-2.5V11c0 2.21-4.477 4-10 4z' },
  HTML: { color: '#E34F26', path: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z' },
  CSS: { color: '#1572B6', path: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z' },
  React: { color: '#61DAFB', path: 'M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z' },
  'React Native': { color: '#61DAFB', path: 'M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z' },
  Redux: { color: '#764ABC', path: 'M16.634 16.504c.87-.075 1.543-.818 1.5-1.705-.043-.903-.758-1.605-1.652-1.605h-.061c-.903.03-1.618.79-1.575 1.694.029.451.209.855.479 1.148-1.012 1.998-2.546 3.462-4.85 4.693-1.56.834-3.179 1.126-4.805.886-1.352-.194-2.396-.792-3.083-1.722-.994-1.378-1.114-2.887-.36-4.411.539-1.093 1.384-1.899 1.969-2.321-.104-.359-.283-1.003-.359-1.468-4.347 3.102-3.907 7.295-2.635 9.283.961 1.484 2.904 2.41 5.046 2.41.541 0 1.097-.045 1.653-.165 3.533-.676 6.21-2.787 7.732-5.717zm5.29-3.587c-2.291-2.681-5.665-4.156-9.516-4.156h-.495c-.271-.584-.872-.99-1.561-.99h-.061c-.903.03-1.618.789-1.575 1.693.043.903.758 1.605 1.651 1.605h.061c.719-.03 1.335-.51 1.575-1.139h.541c2.291 0 4.462.66 6.436 1.949 1.516 1.003 2.605 2.306 3.223 3.881.527 1.32.496 2.612-.09 3.77-.885 1.8-2.381 2.787-4.372 2.787-1.275 0-2.49-.39-3.119-.66-.27.24-.764.614-1.109.839 1.514.675 3.058 1.051 4.537 1.051 3.329 0 5.801-1.844 6.737-3.672 1.003-1.979.929-5.399-1.863-8.958zm-15.09 5.132c.044.903.759 1.605 1.652 1.605h.06c.904-.03 1.619-.79 1.576-1.694-.044-.902-.759-1.604-1.652-1.604h-.06c-.061 0-.15 0-.226.029-1.392-2.321-1.979-4.846-1.771-7.595.149-2.041.839-3.808 2.053-5.251 1.003-1.199 2.936-1.789 4.227-1.819 3.632-.06 5.171 4.457 5.276 6.271l1.411.421c-.345-4.965-3.329-7.552-6.808-7.552-3.298 0-6.346 2.396-7.559 5.928-1.619 4.76-.629 9.331 1.621 12.976-.15.21-.241.495-.226.81z' },
  'Node.js': { color: '#339933', path: 'M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339a.29.29 0 0 0 .272 0l8.795-5.076a.277.277 0 0 0 .134-.238V6.921a.28.28 0 0 0-.137-.242l-8.791-5.072a.278.278 0 0 0-.271 0L3.075 6.68a.284.284 0 0 0-.139.241v10.15a.27.27 0 0 0 .139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 18.675a1.851 1.851 0 0 1-.922-1.603V6.921c0-.659.353-1.275.922-1.603L11.075.242a1.904 1.904 0 0 1 1.846 0l8.794 5.076c.57.329.924.944.924 1.603v10.15a1.86 1.86 0 0 1-.924 1.604l-8.794 5.078a1.854 1.854 0 0 1-.923.247zm2.715-6.997c-3.857 0-4.664-1.772-4.664-3.261 0-.142.114-.253.256-.253h1.137c.127 0 .233.092.253.216.172 1.161.686 1.748 3.018 1.748 1.858 0 2.648-.42 2.648-1.404 0-.567-.224-.988-3.11-1.271-2.41-.238-3.901-.771-3.901-2.701 0-1.778 1.5-2.837 4.013-2.837 2.823 0 4.219.979 4.395 3.082a.261.261 0 0 1-.066.196.256.256 0 0 1-.187.082h-1.143a.253.253 0 0 1-.247-.199c-.275-1.22-.942-1.611-2.752-1.611-2.027 0-2.264.707-2.264 1.236 0 .642.279.829 3.013 1.191 2.708.358 3.998.866 3.998 2.767 0 1.92-1.6 3.019-4.397 3.019z' },
  Express: { color: '#000000', path: 'M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z' },
  Java: { color: '#007396', path: 'M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639' },
  Spring: { color: '#6DB33F', path: 'M21.8175 2.4326c-1.4853 1.9764-2.3881 4.1935-3.4482 6.2903-.8524 1.6943-1.6214 3.4319-2.5944 5.0619-.5944.996-1.3076 1.9276-2.0927 2.7742-1.569 1.6937-3.5976 3.0637-5.9263 3.5576-2.8174.5969-5.8082-.1624-8.0952-1.7842-.1632-.1158-.3086-.2317-.4551-.3559l-.002.002c.9494.6598 1.6428 1.0269 2.6969 1.3759 1.4028.4644 2.9261.5961 4.393.3809 1.4577-.214 2.8502-.7427 4.0762-1.5119 1.0797-.678 1.9848-1.5764 2.8263-2.5066.9698-1.0722 1.7652-2.2759 2.5061-3.4956.6949-1.1449 1.3348-2.3223 1.9655-3.5037.6494-1.2169 1.2892-2.439 1.9614-3.6449.5548-1.1614 1.2044-2.2738 1.9508-3.3193-1.4755 3.2813-2.9542 6.5495-4.7102 9.6897-.2969.531-.5981 1.0597-.9121 1.5797a12.0166 12.0166 0 01-1.0396 1.5283c-1.1315 1.4207-2.5499 2.5782-4.1629 3.3685-.4015.1967-.8148.3681-1.2374.5147-.0057.002-.0114.0037-.0171.0055-.7172.2426-1.4662.4124-2.2274.5028-.9033.1072-1.8221.1067-2.7216-.0067l-.0022.0013c.5945.1138 1.1914.1921 1.7876.2239.8974.0477 1.7993.0038 2.6846-.1318.6691-.1025 1.3298-.2496 1.9795-.4298a11.8635 11.8635 0 003.5582-1.6228c1.4074-.9418 2.6143-2.1652 3.5388-3.5756.4637-.7072.8732-1.4473 1.2509-2.2038.366-.7336.7008-1.4825 1.0288-2.2346.627-1.4377 1.1839-2.9079 1.6945-4.3917.4655-1.3521.9023-2.7188 1.3818-4.0665.2427-.6825.4977-1.3609.7747-2.0298.2742-.6622.5741-1.3127.9043-1.9478.15-.2894.3062-.5764.4697-.8585l-.4313.5647zM22.5618 1.0176c-.2296.2838-.4402.5855-.6381.8977-.1918.3022-.3712.6129-.5437.9273-.7008 1.278-1.229 2.6492-1.7008 4.0283-.6296 1.8428-1.2295 3.6973-1.8955 5.5267-.8037 2.2087-1.7132 4.3761-2.8598 6.4269-.5733.9749-1.1932 1.9168-1.8927 2.7936-1.2178 1.526-2.6947 2.8287-4.4199 3.768-1.7081.9298-3.6322 1.5183-5.5941 1.6362-.854.0514-1.6833-.0039-2.5159-.1537-.3888-.0699-.7737-.1619-1.1525-.2734 1.3938.4907 2.8773.7635 4.3647.7468a11.8562 11.8562 0 003.2469-.4609c1.0621-.2939 2.0872-.7241 3.0373-1.2777 1.0136-.591 1.9413-1.3178 2.7617-2.1482.7847-.7951 1.4876-1.6702 2.1128-2.5975 1.1626-1.7253 2.1047-3.5781 2.9461-5.4693 1.1256-2.532 2.0816-5.1312 3.0096-7.7384.4295-1.2071.8577-2.4176 1.2868-3.6271.1861-.5242.3766-1.0467.5821-1.5626.0911-.2287.1861-.4559.2864-.6804.0467-.1048.0954-.209.1457-.3119l-.0659.0826z' },
  PostgreSQL: { color: '#4169E1', path: 'M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316-.1447-.2583-.4706-.7568-1.1346-.8498-.3816-.0535-.8196.0094-1.2098.1732-.0001 0 .152-.0772.1519-.0772-.3516-.1827-.7754-.2103-1.3579-.0603-.6167.1588-1.396.537-2.1908 1.0626-.9068-.2586-1.8621-.3989-2.8402-.4176-.8832-.017-1.7382.0917-2.5466.3221-.002-.001-.0045-.0018-.0065-.0027-1.4222-.9372-2.8678-1.5628-3.8282-1.297-.5765.1595-.9827.5366-1.227 1.0044-.5765 1.1035-.1376 2.9942.6099 5.0004.0551.1478.1251.3114.2003.484-.2082.2143-.4035.4378-.5836.6717-.7313.9536-1.2732 2.0312-1.5914 3.1753-.5438 1.9557-.476 4.0382.1873 5.5765.6077 1.4089 1.5595 2.4657 2.7555 3.0575.8331.4122 1.7289.5961 2.6485.5511l.0023.0024c.7448.8207 1.4817 1.3147 2.5822 1.4294a2.5775 2.5775 0 0 0 .2666.0137c1.0206 0 2.0334-.4465 2.9387-1.2987l.3799.0535c.3491.049.6953.0737 1.0379.0737.8174 0 1.6165-.1375 2.2957-.4233.6647-.2799 1.2268-.6917 1.6469-1.2088.2515-.3094.3872-.5413.4377-.7055.0541-.176.0403-.3667-.0417-.5264' },
  MongoDB: { color: '#47A248', path: 'M17.18 9.518c-.2-3.958-1.893-5.35-2.272-6.03-.457-.68-.713-1.323-.713-1.323l-.046 1.162c0 .6-.24 1.164-.684 1.591-1.02.906-2.335 2.143-2.393 6.034-.063 3.891 2.393 5.677 2.393 5.677s.15.257.358.703l.19.444.192-.445c.207-.446.344-.703.344-.703s2.63-1.786 2.63-7.11zM11.93 16.48s-.026.027-.034.05c-.012-.042-.019-.086-.019-.086s.009.012.053.036z' },
  Git: { color: '#F05032', path: 'M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187' },
  Jest: { color: '#C21325', path: 'M22.251 11.82a3.117 3.117 0 0 0-2.328-3.01L22.911 0H8.104L11.1 8.838a3.116 3.116 0 0 0-2.244 2.988c0 1.043.52 1.967 1.313 2.536a8.279 8.279 0 0 1-1.084 1.244 8.14 8.14 0 0 1-2.55 1.647c-.834-.563-1.195-1.556-.869-2.446a3.11 3.11 0 0 0-.91-6.08 3.117 3.117 0 0 0-3.113 3.113c0 .848.347 1.626.903 2.182-.048.097-.097.195-.146.299-.465.959-.993 2.043-1.195 3.259-.403 2.432.257 4.384 1.849 5.489A5.093 5.093 0 0 0 5.999 24c1.827 0 3.682-.917 5.475-1.807 1.279-.636 2.468-1.234 3.435-1.487.07-.018.138-.045.207-.064 2.139-.658 3.986-2.097 4.881-3.858a3.109 3.109 0 0 0 2.253-2.964z' },
  Docker: { color: '#2496ED', path: 'M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.185-.186h-2.119a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 0 0 3.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z' },
  Vercel: { color: '#000000', path: 'M24 22.525H0l12-21.05 12 21.05z' },
  'HTML/CSS': { color: '#E34F26', path: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z' },
  'Agile/Scrum': { color: '#009FDA', path: 'M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.824a9.176 9.176 0 1 1 0 18.352 9.176 9.176 0 0 1 0-18.352zM8.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-7 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-3.5-3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z' },
  OOP: { color: '#6B7280', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z' },
}

// Get all unique skills as a flat array
const ALL_SKILLS = DATA.skills.flatMap(group => group.items)

// ============================================
// COMPONENTS
// ============================================

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-emerald-100 z-50">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="font-bold text-lg text-emerald-600">{DATA.name.split(' ')[0]}</a>
        <div className="flex gap-6 text-sm text-gray-600">
          <a href="#about" className="hover:text-emerald-600 transition">About</a>
          <a href="#experience" className="hover:text-emerald-600 transition">Experience</a>
          <a href="#projects" className="hover:text-emerald-600 transition">Projects</a>
          <a href="#contact" className="hover:text-emerald-600 transition">Contact</a>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="pt-32 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="inline-block px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
          Available for opportunities
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-emerald-800 to-emerald-600 bg-clip-text text-transparent">
          {DATA.name}
        </h1>
        <p className="text-xl text-gray-600 mb-6">{DATA.title} · {DATA.location}</p>
        <div className="flex flex-wrap gap-4">
          <a 
            href={DATA.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-emerald-100 text-gray-700 hover:text-emerald-600 transition"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a 
            href={DATA.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-emerald-100 text-gray-700 hover:text-emerald-600 transition"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a 
            href={`mailto:${DATA.email}`}
            className="p-2 rounded-lg hover:bg-emerald-100 text-gray-700 hover:text-emerald-600 transition"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
          <a 
            href={DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition text-sm font-medium shadow-lg shadow-emerald-200"
          >
            <FileText size={16} />
            Resume
          </a>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Featured Intro Paragraph */}
        <div className="mb-12">
          <div className="w-[95%] bg-emerald-50 border border-emerald-200 rounded-2xl px-8 py-6 shadow-sm">
            <p className="font-casual text-xl md:text-2xl lg:text-3xl text-gray-900 leading-relaxed text-center">
              {DATA.about}
            </p>
          </div>
        </div>
        
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <span className="w-8 h-1 bg-emerald-600 rounded"></span>
          Skills
        </h2>
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          {/* Scrolling Skill Icons */}
          <div className="relative overflow-hidden py-4 mb-8">
            <div className="skill-scroll flex gap-8">
              {/* First set of icons */}
              {ALL_SKILLS.map((skill, index) => (
                <div 
                  key={`first-${index}`}
                  className="flex flex-col items-center gap-2 min-w-[80px]"
                >
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md transition-transform hover:scale-110"
                    style={{ backgroundColor: SKILL_ICONS[skill]?.color + '15' || '#f3f4f6' }}
                  >
                    {SKILL_ICONS[skill] ? (
                      <svg 
                        viewBox="0 0 24 24" 
                        className="w-6 h-6"
                        fill={SKILL_ICONS[skill].color}
                      >
                        <path d={SKILL_ICONS[skill].path} />
                      </svg>
                    ) : (
                      <span className="text-lg font-bold text-gray-400">{skill.charAt(0)}</span>
                    )}
                  </div>
                  <span className="text-xs text-gray-600 font-medium whitespace-nowrap">{skill}</span>
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {ALL_SKILLS.map((skill, index) => (
                <div 
                  key={`second-${index}`}
                  className="flex flex-col items-center gap-2 min-w-[80px]"
                >
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md transition-transform hover:scale-110"
                    style={{ backgroundColor: SKILL_ICONS[skill]?.color + '15' || '#f3f4f6' }}
                  >
                    {SKILL_ICONS[skill] ? (
                      <svg 
                        viewBox="0 0 24 24" 
                        className="w-6 h-6"
                        fill={SKILL_ICONS[skill].color}
                      >
                        <path d={SKILL_ICONS[skill].path} />
                      </svg>
                    ) : (
                      <span className="text-lg font-bold text-gray-400">{skill.charAt(0)}</span>
                    )}
                  </div>
                  <span className="text-xs text-gray-600 font-medium whitespace-nowrap">{skill}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {DATA.skills.map((skillGroup) => (
              <div key={skillGroup.category}>
                <h4 className="text-sm font-medium text-gray-500 mb-2">{skillGroup.category}</h4>
                <ul className="space-y-1">
                  {skillGroup.items.map((skill) => (
                    <li key={skill} className="text-sm text-gray-700">{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
          <span className="w-8 h-1 bg-emerald-600 rounded"></span>
          Experience
        </h2>
        <div className="space-y-6">
          {DATA.experience.map((job, index) => (
            <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                <div>
                  <h3 className="font-semibold text-lg">{job.role}</h3>
                  <p className="text-emerald-600 font-medium">{job.company}</p>
                </div>
                <span className="text-sm text-gray-500 mt-1 md:mt-0 bg-gray-100 px-3 py-1 rounded-full">{job.period}</span>
              </div>
              <p className="text-gray-600 text-sm mt-3 mb-4">{job.description}</p>
              <div className="flex flex-wrap gap-2">
                {job.tech.map((t) => (
                  <span key={t} className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
          <span className="w-8 h-1 bg-emerald-600 rounded"></span>
          Projects
        </h2>
        <div className="grid gap-8">
          {DATA.projects.map((project, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              {/* Iframe Preview */}
              {project.demo && (
                <a 
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block project-iframe-container"
                >
                  <div className="relative w-full h-64 md:h-80 overflow-hidden bg-gray-100">
                    <iframe
                      src={project.demo}
                      title={`${project.name} preview`}
                      className="w-full h-full scale-100 origin-top-left"
                      loading="lazy"
                      sandbox="allow-scripts allow-same-origin"
                    />
                    <div className="project-iframe-overlay flex items-end justify-center pb-6">
                      <span className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-medium text-gray-800">
                        <ExternalLink size={16} />
                        View Live Site
                      </span>
                    </div>
                  </div>
                </a>
              )}
              
              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-xl">{project.name}</h3>
                  <div className="flex gap-2">
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-emerald-50 text-gray-600 hover:text-emerald-600 transition"
                        title="View Code"
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project.demo && (
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-emerald-50 text-gray-600 hover:text-emerald-600 transition"
                        title="View Demo"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Let's Connect</h2>
          <p className="text-emerald-100 mb-6 max-w-md mx-auto">
            I'm always open to discussing new opportunities, interesting projects, or just having a chat.
          </p>
          <a 
            href={`mailto:${DATA.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition font-medium shadow-lg"
          >
            <Mail size={18} />
            Say Hello
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-gray-500">© 2026 {DATA.name}. All rights reserved.</p>
        <div className="flex gap-4">
          <a href={DATA.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-emerald-600 transition">
            <Github size={20} />
          </a>
          <a href={DATA.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-emerald-600 transition">
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}

// ============================================
// MAIN PAGE
// ============================================
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
