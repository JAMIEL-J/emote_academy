export interface ProgramItem {
  title: string;
  tag: string;
  description: string;
  image: string;
  accentBg: string;
  accentBorder: string;
  href: string;
}

export interface LeaderItem {
  name: string;
  role: string;
  quote: string;
  image: string;
  badgeColor: string;
}

export interface ActivityItem {
  number: string;
  title: string;
  description: string;
  accentColor: string;
  iconBg: string;
  emoji: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    title: "English Communication Skills",
    tag: "Fluency & Clarity",
    description:
      "Designed to build confidence, clarity, and expression—helping learners feel comfortable in the classroom, at home, and in future career endeavors.",
    image: "/images/10782704_19197907-YyvZaDnvWNfRE6pX.jpg",
    accentBg: "bg-[#FFF3D6]",
    accentBorder: "border-[#FFD166]",
    href: "#contact",
  },
  {
    title: "Soft Skills for Life",
    tag: "Leadership & Teamwork",
    description:
      "Empowers students with essential interpersonal skills—teamwork, leadership, and problem-solving—to navigate social situations with ease and confidence.",
    image: "/images/20289409_6272286-m2WayqkgNXfj5GwB.jpg",
    accentBg: "bg-[#E6F7FA]",
    accentBorder: "border-[#1CA7C9]",
    href: "#contact",
  },
  {
    title: "Drama & Theatre Techniques",
    tag: "Stage & Expression",
    description:
      "Not just about acting—understanding communication from a new perspective through role-play, mime, and improvisation to express freely and confidently.",
    image: "/images/male-mime-artist-holding-white-rose-front-female-mime-mnlq04kgD2Cvn6p7.jpg",
    accentBg: "bg-[#FFE8F0]",
    accentBorder: "border-[#F23D75]",
    href: "#contact",
  },
  {
    title: "IELTS Preparation",
    tag: "Global Readiness",
    description:
      "Gain the strategies and proficiency needed to achieve your desired scores across all test areas while building a strong foundation in English.",
    image: "/images/cute-stylish-children-dark-studio-beautiful-teen-girls-boy-standing-together-AE0a97rVoWuE46ZW.jpg",
    accentBg: "bg-[#ECF9DF]",
    accentBorder: "border-[#7BC950]",
    href: "#contact",
  },
];

export const SPECIAL_PROGRAMS = [
  { label: "Art & Craft", color: "bg-[#FFF0D4] text-[#9A5B00] border-[#FFD166]" },
  { label: "Story Telling", color: "bg-[#FFE6EF] text-[#A61B4D] border-[#F23D75]" },
  { label: "Hypnotism & Mind Mastery", color: "bg-[#EFE6FF] text-[#5B21B6] border-[#A78BFA]" },
];

export const VISION_PILLARS = [
  {
    title: "Creative Learning",
    detail: "Make learning enjoyable with theater techniques, building confidence and communication skills.",
    icon: "🎭",
    bg: "bg-[#FFE8F0]",
  },
  {
    title: "Everyday Progress",
    detail: "Ensure visible growth in personal and professional skills across every session.",
    icon: "🌱",
    bg: "bg-[#ECF9DF]",
  },
  {
    title: "Career Readiness",
    detail: "Equip learners with tools for success—presentations, interviews, and language proficiency.",
    icon: "🚀",
    bg: "bg-[#E6F7FA]",
  },
  {
    title: "Leadership & Collaboration",
    detail: "Foster teamwork, empathy, and critical thinking for modern real-world challenges.",
    icon: "🤝",
    bg: "bg-[#FFF3D6]",
  },
];

export const OUR_PROMISE = [
  {
    title: "Learn the Language of Success",
    description: "Communicate with clarity, precision, and natural fluency in any room.",
    bg: "bg-[#FFF3D6]",
    emoji: "💬",
  },
  {
    title: "Build a Personality That Stands Out",
    description: "Develop authentic stage presence, body language, and social poise.",
    bg: "bg-[#E6F7FA]",
    emoji: "✨",
  },
  {
    title: "Present Your Ideas Powerfully",
    description: "Turn hesitation into applause-worthy performances and persuasive pitches.",
    bg: "bg-[#FFE8F0]",
    emoji: "🎤",
  },
  {
    title: "Seize Real-World Opportunities",
    description: "Achieve academic and career goals through strategic communication.",
    bg: "bg-[#ECF9DF]",
    emoji: "🏆",
  },
];

export const LEARNING_ACTIVITIES: ActivityItem[] = [
  {
    number: "01",
    title: "Drama, Role-Play & Improvisation",
    description:
      "Every session is a stage and every activity a performance—helping learners shed stage fright and speak spontaneously.",
    accentColor: "text-[#F23D75]",
    iconBg: "bg-[#FFE8F0]",
    emoji: "🎭",
  },
  {
    number: "02",
    title: "Storytelling & Expressive Reading",
    description:
      "Builds voice modulation, active listening, and emotional connection through captivating narrative exercises.",
    accentColor: "text-[#1CA7C9]",
    iconBg: "bg-[#E6F7FA]",
    emoji: "📖",
  },
  {
    number: "03",
    title: "Art, Craft & Creative Thinking",
    description:
      "Sparks imagination and tactile expression while encouraging learners to articulate ideas visually and verbally.",
    accentColor: "text-[#D97706]",
    iconBg: "bg-[#FFF3D6]",
    emoji: "🎨",
  },
  {
    number: "04",
    title: "Confidence, Hypnotism & Mind Focus",
    description:
      "Practical mindset and focus techniques that dissolve hesitation and unlock calm, commanding self-assurance.",
    accentColor: "text-[#7C3AED]",
    iconBg: "bg-[#EFE6FF]",
    emoji: "🧠",
  },
];

export const LEADERS: LeaderItem[] = [
  {
    name: "A Mercy",
    role: "Founder & CEO",
    quote: "Blending creativity with strategy for impactful learning.",
    image: "/images/mercy-mxBMzgOVPOiDoJol.webp",
    badgeColor: "bg-[#FFE8F0] text-[#B81D58]",
  },
  {
    name: "Aneesh",
    role: "Managing Director & Program Director",
    quote: "Curiosity fuels creativity; creativity shapes impact.",
    image: "/images/aneesh-a-Y4LxlroL8WIoQVlj.jpg",
    badgeColor: "bg-[#E6F7FA] text-[#0E7490]",
  },
  {
    name: "Mangaleshwari",
    role: "Director of Content Management & Training",
    quote: "Crafting content that inspires and empowers learners.",
    image: "/images/mangaleshwari-YNqPDGQ8aNt2vD3g.webp",
    badgeColor: "bg-[#FFF3D6] text-[#9A5B00]",
  },
  {
    name: "Priscilla Phebe",
    role: "Head of Operations & Training",
    quote: "Ensuring seamless operations with a passion for impactful training.",
    image: "/images/priscy-dJo5lyQ250SGOLyx.png",
    badgeColor: "bg-[#ECF9DF] text-[#2F6B13]",
  },
  {
    name: "Divya",
    role: "Director of Training & Development",
    quote: "Empowering Growth, Inspiring Excellence.",
    image: "/images/aa-YrDq37blyVH0Q6qq.jpeg",
    badgeColor: "bg-[#EFE6FF] text-[#5B21B6]",
  },
];

export const GALLERY_PHOTOS = [
  {
    src: "/images/img_20230412_145245-A1aB1lBeO1T5vbRj.jpg",
    alt: "Emote Academy interactive classroom session",
    border: "border-[#F23D75]",
  },
  {
    src: "/images/img_20230511_100550-Aq2qeQqZr0IllQR6.jpg",
    alt: "Students practicing communication activities",
    border: "border-[#FFB800]",
  },
  {
    src: "/images/img_20230511_100442-AzG3j03Oq8IL5D22.jpg",
    alt: "Teamwork and stage expression workshop",
    border: "border-[#1CA7C9]",
  },
  {
    src: "/images/img_20230419_093029-YbNqnXqbLyFK58bW.jpg",
    alt: "Emote Academy group training session",
    border: "border-[#7BC950]",
  },
  {
    src: "/images/img_20230414_101055-m5KLlDLp7rIQyyN6.jpg",
    alt: "Drama and theatre confidence workshop",
    border: "border-[#A78BFA]",
  },
  {
    src: "/images/img_20230414_111100-dJo5eO5l5XUREL0D.jpg",
    alt: "Collaborative learning moments at Emote Academy",
    border: "border-[#F23D75]",
  },
];

export const CONTACT_INFO = {
  phone: "+91 99940 66902",
  email: "emote.academy@gmail.com",
  address: "A29/1, East Street Thiruvappur, Pudukkottai - 622 003",
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61569176294874&sk=about_work_and_education",
    instagram: "https://www.instagram.com/emote_academy_pdk/",
    linkedin: "https://www.linkedin.com/in/emote-academy-4b9a84341",
    whatsapp: "https://wa.me/919994066902",
  },
};
