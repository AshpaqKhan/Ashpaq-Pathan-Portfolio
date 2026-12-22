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
    href: null,
    linkLabel: "Private project",
    featured: true,
  },
  {
    name: "AWS Infrastructure Lab",
    category: "Cloud · Infrastructure",
    description:
      "Hands-on AWS networking practice, including a VPC, public subnets, Internet Gateway, EC2 instance and security group configuration.",
    stack: ["AWS", "EC2", "VPC", "Ubuntu"],
    status: "Hands-on lab",
    href: null,
    linkLabel: "Lab notes not published",
    featured: true,
  },
  {
    name: "SUHANA AI Assistant",
    category: "AI · Mobile Concept",
    description:
      "A voice-first conversational assistant concept with a Flutter mobile application foundation and a focus on natural, contextual interactions.",
    stack: ["Flutter", "Dart", "AI"],
    status: "Concept / prototype",
    href: null,
    linkLabel: "Prototype · not publicly linked",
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
    linkLabel: "View repository",
    featured: false,
  },
  {
    name: "Cybersecurity & Instagram Dashboards",
    category: "Cybersecurity · Data Analytics",
    description:
      "A Streamlit application combining web-traffic threat analysis with Instagram influencer analytics, including anomaly detection, classification and engagement prediction.",
    stack: ["Python", "Streamlit", "Pandas", "scikit-learn"],
    status: "Project work",
    href: "https://github.com/AshpaqKhan/Insta-Cyber-Dashboard",
    linkLabel: "View repository",
    featured: false,
  },
  {
    name: "Cybersecurity Threat Detection",
    category: "Cybersecurity · Machine Learning",
    description:
      "Analyses AWS CloudWatch web-traffic logs with anomaly-detection and classification models, then generates PDF and HTML reports of suspicious activity.",
    stack: ["Python", "Pandas", "scikit-learn", "AWS CloudWatch"],
    status: "Project work",
    href: "https://github.com/AshpaqKhan/Cybersecurity-Threat-Detection",
    linkLabel: "View repository",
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
    linkLabel: "Live demo",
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
