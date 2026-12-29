export interface ProgramDetail {
  slug: string;
  title: string;
  shortTitle: string;
  emoji: string;
  tagline: string;
  overview: string;
  heroImage: string;
  secondaryImage?: string;
  borderColor: string;
  contentHeading: string;
  contentItems: string[];
  objectivesHeading: string;
  objectives: string[];
  demoVideoEmbed: string;
  ctaLabel: string;
  ctaHref: string;
  trainer?: {
    name: string;
    subtitle: string;
    bio: string[];
    slides: string[];
  };
  extraCards?: {
    title: string;
    description: string;
    image: string;
  }[];
}

export const ALL_PROGRAMS: ProgramDetail[] = [
  {
    slug: "communication",
    title: "English Communication Skills",
    shortTitle: "Communication",
    emoji: "💬",
    tagline:
      "Boost fluency, perfect pronunciation, expand vocabulary, and master real-world conversations with confidence.",
    overview:
      "Our Expressive English Communication program builds confidence, clarity, and natural expression—helping students feel comfortable in the classroom, social events, and future career endeavors.",
    heroImage: "/images/ij5wowdw4jbi-strengthen-your-stage-presence-and-public-speaking-skills-to-garner-more-influence-YD0Brw5Kl1Hn68Z6.webp",
    secondaryImage: "/images/commemorative-speech-podium_1021d7864b-YX4a2x5EWRcj9EXP.jpg",
    borderColor: "border-[#F23D75]",
    contentHeading: "Content of the Program",
    contentItems: [
      "Fundamentals of fluency, clarity, and vocabulary building.",
      "Interactive speaking activities like debates, storytelling, and group discussions.",
      "Grammar and sentence construction for effective communication.",
      "Contextual learning through real-world scenarios (school, social events, and future workplaces).",
      "Digital literacy in communication (email etiquette, presentations).",
    ],
    objectivesHeading: "Objectives of the Program",
    objectives: [
      "Build communication skills through verbal and non-verbal expression.",
      "Enhance collaboration skills by engaging in group activities.",
      "Develop critical thinking by participating in discussions and problem-solving activities.",
      "Promote confidence in public speaking and everyday interactions.",
    ],
    demoVideoEmbed: "https://www.youtube.com/embed/c8aFcHFu8QM",
    ctaLabel: "Join Communication Program",
    ctaHref: "/contact",
    extraCards: [
      {
        title: "Communication Skills",
        description:
          "Enhance fluency, pronunciation, and vocabulary for real-world conversations in our English program.",
        image: "/images/photo-1573894998033-c0cef4ed722b.jpg",
      },
      {
        title: "Vocabulary & Clarity",
        description:
          "Structured reading, writing, and speaking exercises that eliminate hesitation.",
        image: "/images/photo-1578845182524-5f1172c8afed.jpg",
      },
      {
        title: "Classroom Practice",
        description:
          "Interactive, supportive sessions where every learner speaks and grows.",
        image: "/images/photo-1694757283921-aefccec06443.jpg",
      },
    ],
  },
  {
    slug: "soft-skills",
    title: "Soft Skills Mastery for Life",
    shortTitle: "Soft Skills",
    emoji: "🤝",
    tagline:
      "Enhance communication and soft skills for success in life and career with Emote Academy's programs.",
    overview:
      "Our Soft Skills Mastery Program for Life equips students with essential interpersonal skills—including teamwork, leadership, emotional intelligence, and problem-solving—to navigate social and professional settings with ease.",
    heroImage: "/images/full-shot-kids-painting-school-min-m5KLPn2O98FGpRJP.jpg",
    secondaryImage: "/images/photo-1616089804390-b2daa80dbf02.jpg",
    borderColor: "border-[#1CA7C9]",
    contentHeading: "Contents of the Program",
    contentItems: [
      "Teamwork and leadership through role-playing scenarios.",
      "Emotional intelligence: understanding and managing emotions.",
      "Problem-solving and decision-making techniques.",
      "Etiquette training for personal and professional interactions.",
      "Resilience and adaptability through situational exercises.",
    ],
    objectivesHeading: "Objectives of the Program",
    objectives: [
      "Cultivate social and cultural awareness in various settings.",
      "Encourage self-management and effective time management.",
      "Strengthen leadership skills for school, college, and life challenges.",
      "Prepare students for real-world challenges with confidence and adaptability.",
    ],
    demoVideoEmbed: "https://www.youtube.com/embed/c8aFcHFu8QM",
    ctaLabel: "Enroll in Soft Skills",
    ctaHref: "/contact",
    extraCards: [
      {
        title: "Leadership Skills",
        description:
          "Develop your leadership abilities to inspire others, make decisions, and drive positive change in teams.",
        image: "/images/photo-1679579664878-2c025e3f87b0.jpg",
      },
      {
        title: "Teamwork Essentials",
        description:
          "Learn to collaborate effectively, fostering strong relationships and achieving common goals with peers.",
        image: "/images/photo-1616089804390-b2daa80dbf02.jpg",
      },
    ],
  },
  {
    slug: "drama",
    title: "Drama Dynamics: Theatre for Communication",
    shortTitle: "Drama",
    emoji: "🎭",
    tagline:
      "Explore drama techniques to enhance communication, confidence, and collaboration in personal and professional settings.",
    overview:
      "Our Drama Dynamics program isn't just about acting—it's about understanding communication from a transformative perspective through role-play, improvisation, voice modulation, and stage presence.",
    heroImage: "/images/photo-1587825140708-dfaf72ae4b04.jpg",
    secondaryImage:
      "/images/male-mime-artist-holding-white-rose-front-female-mime-mnlq04kgD2Cvn6p7.jpg",
    borderColor: "border-[#FFB800]",
    contentHeading: "Content of the Program",
    contentItems: [
      "Role-playing, improvisation, and monologue practice.",
      "Body language, facial expressions, and gestures for effective communication.",
      "Listening and empathy-building exercises.",
      "Scriptwriting and group performances to enhance storytelling skills.",
      "Confidence-building through stage performances and constructive critiques.",
    ],
    objectivesHeading: "Objectives of the Program",
    objectives: [
      "Develop creativity and authentic artistic expression.",
      "Foster team collaboration through group projects and live performances.",
      "Enhance self-confidence and stage presence in personal and public settings.",
      "Improve communication by mastering tone, pitch, and expressive delivery.",
    ],
    demoVideoEmbed: "https://www.youtube.com/embed/c8aFcHFu8QM",
    ctaLabel: "Join Drama Dynamics",
    ctaHref: "/contact",
  },
  {
    slug: "ielts",
    title: "IELTS Preparation",
    shortTitle: "IELTS",
    emoji: "🎓",
    tagline:
      "A structured IELTS training program focusing on reading, writing, listening, and speaking for comprehensive skill development.",
    overview:
      "With our IELTS Success Pathway, students gain the strategies, vocabulary, and test-taking confidence needed to achieve their desired band scores across all four IELTS modules.",
    heroImage: "/images/ielts4_20200821214143-AQED3xgLN4sva5O7.webp",
    secondaryImage:
      "/images/cute-stylish-children-dark-studio-beautiful-teen-girls-boy-standing-together-AE0a97rVoWuE46ZW.jpg",
    borderColor: "border-[#7BC950]",
    contentHeading: "Content of the Program",
    contentItems: [
      "Comprehensive preparation for all four test sections: Listening, Reading, Writing, and Speaking.",
      "Vocabulary enrichment with a focus on academic and formal usage.",
      "Practice with full mock tests and real-time personalized feedback sessions.",
      "Strategies for managing time and exam stress effectively.",
      "Interactive speaking sessions to polish fluency and coherence.",
    ],
    objectivesHeading: "Objectives of the Program",
    objectives: [
      "Strengthen reading and comprehension skills for academic success.",
      "Boost analytical skills by structuring coherent written responses.",
      "Build natural confidence in speaking and presenting in formal interviews.",
      "Achieve global literacy by meeting international English proficiency standards.",
    ],
    demoVideoEmbed: "https://www.youtube.com/embed/c8aFcHFu8QM",
    ctaLabel: "Start IELTS Prep",
    ctaHref: "/contact",
  },
  {
    slug: "art-and-craft",
    title: "Art and Craft",
    shortTitle: "Art & Craft",
    emoji: "🎨",
    tagline: "Discover creativity, express passion, and craft your imagination.",
    overview:
      "Creative Hands: Craftwork for Expression and Innovation blends tactile art-making with presentation and teamwork—helping learners express ideas visually and verbally.",
    heroImage: "/images/art-craft-class-1-AwvDJZMzWoUgpJ28.jpeg",
    secondaryImage: "/images/littleleos-1-2048x2048-dOq87x8Vl1uLv7Xl.jpg",
    borderColor: "border-[#F23D75]",
    contentHeading: "Content of the Program",
    contentItems: [
      "Creating functional and decorative items using recycled and eco-friendly materials.",
      "Exploring colors, textures, and patterns to enhance artistic appeal.",
      "Collaborative projects like group murals, collages, and themed installations.",
      "Showcasing and presenting finished crafts to develop confident presentation skills.",
    ],
    objectivesHeading: "Objectives of the Program",
    objectives: [
      "Foster creativity and innovation by experimenting with diverse craft techniques.",
      "Build fine motor skills and attention to detail through hands-on activities.",
      "Encourage teamwork and collaboration in group craft projects.",
      "Boost confidence by presenting and explaining creations to an audience.",
      "Cultivate sustainability and environmental awareness through eco-friendly crafting.",
    ],
    demoVideoEmbed: "https://www.youtube.com/embed/c8aFcHFu8QM",
    ctaLabel: "Join Art & Craft",
    ctaHref: "/contact",
  },
  {
    slug: "hypnotism",
    title: "Hypnotism, Mentalism & Street Magic",
    shortTitle: "Hypnotism",
    emoji: "🧠",
    tagline:
      "A structured training program in Hypnotism, Mentalism, and Street Magic, designed to enhance mind reading and comprehensive skill development.",
    overview:
      "Master sleight-of-hand, psychological observation, audience engagement, and commanding stage presence under the mentorship of South India's renowned mentalist Arjun Satheesh.",
    heroImage:
      "/images/health-wellness_balanced-living_wellness-therapies_hypnosis-and-hypnotherapy_1440x1080_487455766-m6LjDK1bKnhDPpG7.jpeg",
    secondaryImage: "/images/13efdd1ffd8ce476a534a2accc57-YX4alnoNkGF5XgOn.jpeg",
    borderColor: "border-[#A78BFA]",
    contentHeading: "Content of the Program",
    contentItems: [
      "Mastering sleight-of-hand techniques and quick illusions.",
      "Learning how to engage and captivate a live audience.",
      "Practice sessions for audience engagement and performance finesse.",
      "Ethical considerations and responsible use of hypnotism and mentalism skills.",
    ],
    objectivesHeading: "Objectives of the Program",
    objectives: [
      "Develop focus and precision in communication and body language.",
      "Build confidence in performing hypnotism and mentalism for diverse audiences.",
      "Enhance critical thinking and problem-solving skills in real-time scenarios.",
      "Improve hand-eye coordination and precision with sleight-of-hand techniques.",
      "Develop commanding stage presence through live street performances.",
    ],
    demoVideoEmbed: "https://www.youtube.com/embed/c8aFcHFu8QM",
    ctaLabel: "Join Mentalism & Hypnotism",
    ctaHref: "/contact",
    trainer: {
      name: "Arjun Satheesh",
      subtitle: 'Widely recognized as "The Psychic Wizard"',
      bio: [
        "With over eight years of experience as a mentalist, hypnotist, illusionist, and magician, Arjun Satheesh has earned a stellar reputation across South India, particularly in Kerala.",
        "Known for blending psychology, suggestion, and perception, he delivers awe-inspiring street acts and grand stage shows featuring mind-reading, telepathy, and illusionist feats.",
        "Beyond live stages, he connects with global audiences on YouTube (34K+ subscribers) and Instagram (@the_psychic_wizard_) with virtual mentalism shows.",
      ],
      slides: [
        "/images/img_6477-mP42OWKyVyTLz9wK.JPG",
        "/images/img_6491-Yg2qjQV82xiJnbzv.JPG",
        "/images/img_3161-AoPqWbVjLOsD7GqQ.JPG",
        "/images/img_3732-YZ9x8QKePyCk6B9n.JPG",
      ],
    },
  },
  {
    slug: "story-telling",
    title: "Story Telling",
    shortTitle: "Story Telling",
    emoji: "📖",
    tagline: "Master the art of emotive storytelling.",
    overview:
      "Storytelling Mastery: Crafting Compelling Narratives helps learners harness narrative structure, vocal modulation, and emotional connection to captivate any audience.",
    heroImage: "/images/lovepik-mom-tells-a-story-to-her-daughter-png-image_401720880_wh1200-A85EZNJ4rETW4XqP.png",
    borderColor: "border-[#1CA7C9]",
    contentHeading: "Content of the Program",
    contentItems: [
      "Exploring narrative structures, themes, and character development.",
      "Voice modulation, tone, and pitch to captivate an audience.",
      "Techniques for creating vivid imagery and emotional connections.",
      "Group storytelling sessions to practice collaborative creativity.",
      "Individual storytelling performances with constructive feedback.",
    ],
    objectivesHeading: "Objectives of the Program",
    objectives: [
      "Foster creativity and imaginative thinking through storytelling.",
      "Build confidence in delivering engaging narratives in public settings.",
      "Enhance communication skills by mastering voice and expression.",
      "Develop teamwork and collaboration through shared storytelling projects.",
    ],
    demoVideoEmbed: "https://www.youtube.com/embed/c8aFcHFu8QM",
    ctaLabel: "Join Story Telling",
    ctaHref: "/contact",
  },
];

export const GALLERY_ALL_IMAGES = [
  "/images/img-20260407-wa0000.jpg-ZjBtXLhpKivQzOBU.jpeg",
  "/images/img-20260428-wa0022.jpg-dhhdWcubnnROcyfZ.jpeg",
  "/images/img-20260428-wa0008.jpg-2PCue8irrWnG0vwh.jpeg",
  "/images/img-20260325-wa0055.jpg-ygYiPLr32wC3b60f.jpeg",
  "/images/img-20260407-wa0003.jpg-RG7six1N2dIeMVOy.jpeg",
  "/images/img-20260304-wa0020.jpg-ekcRhZKV3umykjcI.jpeg",
  "/images/img-20260428-wa0015.jpg-0lMDtY5umRmZNcdo.jpeg",
  "/images/img-20260325-wa0049.jpg-avwaA9iT4XgVBqPL.jpeg",
  "/images/img-20260304-wa0016.jpg-S8ZFjWb4qz39SeKu.jpeg",
  "/images/img-20260124-wa0018.jpg-a5qdMX56p28D37Cs.jpeg",
  "/images/img-20260428-wa0021.jpg-Dd18t20wNDiZ48LJ.jpeg",
  "/images/img-20260324-wa0068.jpg-PGh7T2ZuJJSdeuMg.jpeg",
  "/images/img-20260324-wa0038.jpg-r2cDj4TRt7fBay9g.jpeg",
  "/images/img-20260325-wa0024.jpg-2suRl6qA9HAvcVx1.jpeg",
  "/images/img-20260304-wa0012.jpg-G0IKJ3TOXU2mDWmA.jpeg",
  "/images/img-20260324-wa0069.jpg-j3TgMYPUpyuLeByF.jpeg",
  "/images/img-20260324-wa0033.jpg-qmSxQGpoYpkVpedl.jpeg",
  "/images/img-20260428-wa0020.jpg-GIvLOXyvA9FhiOKM.jpeg",
  "/images/img-20260428-wa0017.jpg-qBFzblaj3ocMTWMa.jpeg",
];
