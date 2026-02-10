// src/data/resumeData.js

const sharedHistory = [
  {
    company: "GRC Tech LLC.",
    role: "Technical Architect",
    year: "2023 – Current",
    description: "As the lead technical architect and strategist for a new, ground-up Transportation Management System (TMS), I am responsible for setting the overall technical direction and guiding the development team in building a scalable, reliable, and future-proof system. My role emphasizes high-level strategy, focusing on architectural design, technical leadership, and infrastructure decisions.",
    keyAchievements: [
      "Architecting a Microservices-Based System: Designed and implemented a modern microservices architecture leveraging cloud technologies.",
      "Event Sourcing / CQRS Implementation: Integrated advanced patterns to enhance system reliability, traceability, and scalability.",
      "Technical Leadership: Provided strategic direction and established coding standards and infrastructure design.",
      "Code Reviews & Mentorship: Conducted regular reviews to foster growth and ensure high-quality delivery."
    ]
  },
  {
    company: "ProTrans International Inc.",
    role: "Vice President, Global Application Development",
    year: "2021 – 2023",
    description: "Following a consultation with an Protrans, they offered me the role of Vice President to oversee and modernize their systems and teams. The team was approximately thirty people spread over the U.S., Mexico, Canada, and India. The team was a mix of developers, DBAs, and EDI specialists.",
    keyAchievements: [
      "Modernized legacy infrastructure with a staggered, low-risk deployment strategy.",
      "SDLC Overhaul: Introduced mandatory code reviews, automated deployments, and proactive monitoring.",
      "Database Modernization: Consolidated SQL servers using IaC, reducing licensing and maintenance costs."
    ],
    projects: [
      { title: "SDLC Initiatives", detail: "Standardized life-cycle processes across global teams." },
      { title: "Microservice Initiative", detail: "Transitioned legacy monoliths to scalable microservices." },
      { title: "EDI Improvements", detail: "Enhanced reliability and monitoring for critical EDI workflows." },
      { title: "Database Cleanup Initiative", detail: "Consolidated infrastructure and reduced VM costs." },
      { title: "Technical Debt Initiative", detail: "Systematically addressed performance issues within every sprint." },
      { title: "Major Microservices / Cycled Training", detail: "Upskilled internal teams through structured mentorship." },
      { title: "Infrastructure as Code", detail: "Automated environment provisioning using Terraform." },
      { title: "Application Health Monitoring", detail: "Established proactive alerting and resolution workflows." }
    ]
  },
  {
    company: "Solidhouse Inc.",
    role: "Owner/Consultant",
    year: "2006 – Current",
    description: "I have owned my own consulting firm since 2006 and have worked with a broad array of clients ranging from small businesses up to large government organizations. With this assortment of clients, I have acted in a multitude of capacities. For smaller clients I am the Business Analyst, Architect, Project Manager, Developer, and Tester. With larger clients I am typically only in one role but I find that my experience with other roles gives me insight into the bigger picture of the project and enables me to work well with other members of the team.",
    projects: [
      { title: "Full-Stack Consulting", detail: "Acted as BA, Architect, and Lead Developer for various clients." },
      { title: "Government Systems", detail: "Designed and implemented scalable public-sector solutions." }
    ]
  },
  {
    company: "Devstudios Inc.",
    role: "Team Lead / Instructor",
    year: "2003 - 2006",
    description: "Devstudios was both a school and a consulting firm. After attending their .NET training the organization hired me to be a consultant and be a part time instructor. My role as an instructor was very rewarding in learning how to structure topics and ideas in a way that was easy to consume, learn, and build upon. My time consulting also quickly grew into me managing a team of developers to ensure several projects were completed to meet the governments year end cut off deadline."
  },
  {
    company: "Techweavers Inc.",
    role: "Lead Developer / System Administrator",
    year: "1999 - 2003",
    description: "My first information technology job was with a four person shop that did HTML websites, hosting, and networking. My role was to help build HTML websites. When our temporary programmer quit in the middle of a project, I applied my skills to take over the project. I introduced PHP to the business which revolutionized what we could offer to clients and our programming department grew. Later, it was decided for me to take over the management of our website hosting operations as well. When I left the organization was in charge of two programmers, two network technicians, several mission critical servers, and had a great portfolio of clients."
  }
];

export const resumeData = {
  developer: {
    title: "Senior Software Developer",
    profile: "I have been working in IT for my entire career. I started out learning programming as a hobby and then moving those skills into a career. My first IT job had me programming and managing our website hosting servers and clients Linux based firewalls. While my main work has been software development I have been tasked with also dealing with infrastructure on some projects (the most notable being Alberta.ca). With working in a variety of client sizes and roles I excel at adapting and communication difficult technical concepts into understandable terms and analogies.\n\nMy career has put me in a position of leadership and mentorship which I find very fulfilling. I enjoy problem solving, growing, and learning with my teams and work towards having the team enjoy the work that they do even when thing get challenging. My approach has always been on shared success and shared failure to build a trust within teams as well as between teams and other business units. I feel that the amount of success a co-operative and growing team can bring is both impressive and imperative in today’s software development projects.",
    competencies: [".NET Ecosystem", "Cloud Infrastructure", "DevOps Strategy", "Mentorship", "System Architecture"],
    interests: ["Reading", "Hiking", "Music", "Photography", "Travel"],
    achievements: ["Former Microsoft MVP", "Vice President Edmonton .NET Group", "Co-Founder ALT.NET Canada"],
    history: sharedHistory
  },
  architect: {
    title: "Enterprise and Solution Architect",
    profile: "I have architected many systems of various sizes and complexities throughout my career. From small-scale applications to large, distributed systems, I’ve had the opportunity to design solutions that are scalable, reliable, and adaptable to future business needs. My approach has always been to align technical solutions with the broader goals of the organization, ensuring that every system I design not only meets current requirements but can also grow with the business. I enjoy translating business goals into technical strategies and working closely with teams to bring those strategies to life in a way that is both practical and efficient.\n\nIn recent years, my focus has been on architecting message-based and microservice systems. I specialize in designing event-driven, loosely coupled architectures that enhance scalability, flexibility, and fault tolerance. By leveraging microservices, I ensure that systems can scale and evolve independently, making them easier to maintain over time. My goal is always to build systems that are resilient, responsive, and able to handle the demands of modern software environments while allowing for seamless integration and deployment of new services.",
    competencies: ["System Design", "Microservices", "Event Sourcing", "Cloud Native", "Leadership"],
    interests: ["Reading", "Hiking", "Music", "Photography", "Travel"],
    achievements: ["Former Microsoft MVP", "Strategic Roadmap Lead", "Enterprise Scaling Specialist"],
    history: sharedHistory
  },
  teambuilder: {
    title: "Team Builder",
    profile: "Throughout my twenty five year technology career, I’ve held various leadership positions, from team lead to VP, and I’ve always been passionate about building and maturing strong, collaborative teams. I find great fulfillment in helping teams grow and empowering each member to have a voice in the decision-making process. I believe that when individuals feel heard and valued, they’re more engaged, productive, and innovative. My leadership approach is centered around fostering trust, encouraging open communication, and creating an environment where collaboration thrives. I enjoy helping teams navigate challenges, work through complex problems, and achieve shared goals.\n\nMy extensive technical background plays a significant role in my leadership style, enabling me to work effectively with a wide range of professionals, including infrastructure teams, DBAs, developers, and testers. Understanding the technical aspects of each role allows me to bridge gaps between teams and ensure alignment across various disciplines. I enjoy guiding teams through technical complexities while making sure everyone is empowered to contribute their expertise. Whether it’s streamlining processes, improving collaboration, or driving innovation, my goal is to help teams become more cohesive, resilient, and capable of delivering high-quality results.",
    competencies: ["Team Maturation", "Mentorship", "Collaboration", "Culture Building", "Cross-Functional Ops"],
    interests: ["Reading", "Hiking", "Music", "Photography", "Travel"],
    achievements: ["Managed 30+ person global units", "SDLC Process Transformation", "Cultural Trust Building"],
    history: sharedHistory
  }
};