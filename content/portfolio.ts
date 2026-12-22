export const profile = {
  name: "Ashpaq Khan Pathan",
  shortName: "Ashpaq",
  headline: "Full-Stack Developer · Cloud Enthusiast · AI Builder",
  location: "Aurangabad, Maharashtra, India",
  email: "ashpaqkhan08@gmail.com",
  github: "https://github.com/AshpaqKhan",
  linkedin: "https://www.linkedin.com/in/ashpaq-pathan/",
  resumeUrl: "#contact",
  introduction:
    "I’m a BCA student specialising in Cloud Technology and Information Security. I enjoy building practical software, exploring cloud infrastructure, and connecting application development with reliable, secure systems.",
};

export const education = {
  degree: "Bachelor of Computer Applications",
  specialisation: "Cloud Technology & Information Security",
  institution: "Nath School of Business & Technology, MGM University",
  period: "2024 – 2027",
  status: "Currently pursuing",
};

export const skills = [
  {
    group: "Cloud & Infrastructure",
    items: [
      "AWS",
      "Azure",
      "Linux",
      "Networking",
      "EC2",
      "VPC",
      "Subnets",
      "Security Groups",
    ],
  },
  {
    group: "Development",
    items: ["JavaScript", "TypeScript", "Python", "Java", "Angular", "Node.js"],
  },
  {
    group: "Data & AI",
    items: [
      "MySQL",
      "MongoDB",
      "PostgreSQL",
      "Streamlit",
      "Langflow",
      "Astra DB",
      "RAG",
    ],
  },
  {
    group: "Tools & Platforms",
    items: ["Git", "GitHub", "Docker", "Vercel", "Railway"],
  },
] as const;

export const projects = [
  {
    name: "Restaurant OS",
    category: "Full-Stack · Product Engineering",
    description:
      "A configurable restaurant management platform concept covering billing, GST calculations, orders, inventory and analytics, designed for offline-first operations across devices.",
    stack: ["TypeScript", "PostgreSQL", "Node.js", "Angular"],
    status: "In development",
    href: "https://github.com/AshpaqKhan",
    featured: true,
  },
  {
    name: "AWS Infrastructure Lab",
    category: "Cloud · Infrastructure",
    description:
      "Hands-on AWS networking practice, including a VPC, public subnets, Internet Gateway, EC2 instance and security group configuration.",
    stack: ["AWS", "EC2", "VPC", "Ubuntu"],
    status: "Hands-on lab",
    href: "https://github.com/AshpaqKhan",
    featured: true,
  },
  {
    name: "SUHANA AI Assistant",
    category: "AI · Mobile Concept",
    description:
      "A voice-first conversational assistant concept with a Flutter mobile application foundation and a focus on natural, contextual interactions.",
    stack: ["Flutter", "Dart", "AI"],
    status: "Concept / prototype",
    href: "https://github.com/AshpaqKhan",
    featured: false,
  },
  {
    name: "RAG Agent",
    category: "AI · Retrieval-Augmented Generation",
    description:
      "An experimental retrieval-augmented generation workflow connecting Langflow, Astra DB and IBM watsonx.ai.",
    stack: ["Langflow", "Astra DB", "IBM watsonx.ai"],
    status: "Project work",
    href: "https://github.com/AshpaqKhan/Astra-DB-Rag-langflow",
    featured: false,
  },
  {
    name: "Cyber Threat Dashboard",
    category: "Cybersecurity · Data Visualisation",
    description:
      "A Streamlit dashboard project for exploring and visualising cyber threat data.",
    stack: ["Python", "Streamlit", "Data Visualisation"],
    status: "Project work",
    href: "https://github.com/AshpaqKhan",
    featured: false,
  },
  {
    name: "Vmission Website Redesign",
    category: "Frontend · Web Development",
    description:
      "A website redesign project focused on frontend structure, content presentation and responsive experience.",
    stack: ["Angular", "TypeScript", "Web Design"],
    status: "Project work",
    href: "https://vmission-website-redesign.vercel.app/",
    featured: false,
  },
] as const;

export const certifications = [
  "Introduction to Cybersecurity — Cisco",
  "SQL 101 — Cognizant",
] as const;

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
] as const;
