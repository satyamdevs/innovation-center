import {
  Rocket, Zap, Users, Brain, Palette, Package,
  CircuitBoard, Cpu, Cog, Radio, PencilRuler,
} from "lucide-react";

export interface TeamMember {
  name: string;
  year: string;
  branch: string;
}

export interface CoreMember extends TeamMember {
  role: string;
}

export interface EventItem {
  title: string;
  description: string;
  image?: string;
}

export interface FocusDomain {
  name: string;
  memberCount: number;
  description: string;
  icon: string;
}

export interface Activity {
  title: string;
  date: string;
  venue: string;
  participants: number;
  description: string;
}

export interface AchievementMember {
  name: string;
  branch: string;
  year: string;
}

export interface Achievement {
  title: string;
  event: string;
  venue: string;
  date: string;
  institution: string;
  position: string;
  prize?: string;
  category: string;
  description: string;
  members: AchievementMember[];
}

export interface Vertical {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  about: string;
  coordinator: { name: string; email: string; phone?: string };
  description: string;
  color: string;
  gradient: string;
  icon: string;
  president?: string;
  brand?: string;
  socialLinks?: { instagram?: string };
  objectives?: string[];
  focusDomains?: FocusDomain[];
  coreTeam?: CoreMember[];
  team: TeamMember[];
  members?: TeamMember[];
  activities?: Activity[];
  achievements?: Achievement[];
  events: EventItem[];
  galleryCount: number;
}

export const verticals: Vertical[] = [
  {
    id: "drone-technology",
    name: "Centre for Drone Technology",
    shortName: "Drone Tech",
    tagline: "Soaring Beyond Boundaries",
    brand: "AUTODRAG",
    socialLinks: { instagram: "https://instagram.com/cfdt.kiet" },
    about:
      "AUTODRAG is a premier centre for excellence in drone technology, dedicated to pushing the boundaries of autonomous aerial systems. We serve as a collaborative hub where engineering meets innovation, focusing on the design, development, and deployment of advanced Unmanned Aerial Vehicles (UAVs). From mastering flight dynamics and hardware integration to exploring cutting-edge AI for autonomous navigation, AUTODRAG empowers students to transform theoretical concepts into high-performance aerial solutions.",
    description:
      "A premier centre for excellence in drone technology, dedicated to pushing the boundaries of autonomous aerial systems through design, development, and deployment of advanced UAVs.",
    color: "var(--color-drone)",
    gradient: "from-cyan-500 to-blue-600",
    icon: "Rocket",
    president: "Ashish Kumar Singh",
    coordinator: { name: "Prof. Salim", email: "salim@kiet.edu", phone: "9891913083" },
    objectives: [
      "Advance Autonomous Flight Intelligence — Develop sophisticated algorithms for obstacle avoidance, path planning, and GPS-denied navigation.",
      "Foster Hands-on Engineering Excellence — Provide a collaborative environment for mastering drone design, PCB soldering, and firmware tuning.",
      "Promote Interdisciplinary Innovation — Bridge the gap between electronics, communication, and AI to create smart aerial platforms.",
      "Solve Real-World Challenges — Design specialized UAV prototypes for applications like precision agriculture and automated industrial inspections.",
      "Cultivate a Competitive Tech Culture — Represent the institution in national drone competitions while advocating for safe and ethical flight standards.",
    ],
    focusDomains: [
      { name: "Electronics & Avionics", memberCount: 16, description: "Flight controllers, PCBs, sensors, and power systems", icon: "CircuitBoard" },
      { name: "CAD & Design", memberCount: 6, description: "3D modelling, structural design, and prototyping", icon: "PencilRuler" },
      { name: "Automation", memberCount: 7, description: "Embedded systems, firmware, and flight software", icon: "Cog" },
      { name: "IoT & Robotics", memberCount: 8, description: "Connected systems, rovers, and ground stations", icon: "Radio" },
      { name: "Rover Development", memberCount: 7, description: "Autonomous ground vehicles and robotic platforms", icon: "Cpu" },
    ],
    coreTeam: [
      { name: "Ashish Kumar Singh", year: "3rd", branch: "ECE", role: "President" },
      { name: "Harshit", year: "3rd", branch: "CSE", role: "Vice President" },
      { name: "Aditya Kumar Singh", year: "2nd", branch: "EEE", role: "Technical Head" },
      { name: "Saksham Agrawal", year: "2nd", branch: "ECE", role: "Electronics Head" },
      { name: "Ujjval", year: "2nd", branch: "ELCE", role: "IoT, Robotics & Rover Head" },
      { name: "Anubhav Mittal", year: "2nd", branch: "ECE", role: "Automation Head" },
      { name: "Akarshi Srivastava", year: "2nd", branch: "CSEAI", role: "Core Member" },
      { name: "Abhay Shukla", year: "2nd", branch: "ECE", role: "Core Member" },
    ],
    team: [
      { name: "Ashish Kumar Singh", year: "3rd", branch: "ECE" },
      { name: "Harshit", year: "3rd", branch: "CSE" },
      { name: "Aditya Kumar Singh", year: "2nd", branch: "EEE" },
      { name: "Saksham Agrawal", year: "2nd", branch: "ECE" },
      { name: "Ujjval", year: "2nd", branch: "ELCE" },
      { name: "Anubhav Mittal", year: "2nd", branch: "ECE" },
      { name: "Akarshi Srivastava", year: "2nd", branch: "CSEAI" },
      { name: "Abhay Shukla", year: "2nd", branch: "ECE" },
    ],
    members: [
      { name: "Ish Dev Sharma", year: "4th", branch: "EEE" },
      { name: "Priyanshu Giri", year: "4th", branch: "ECE" },
      { name: "Ashish Kumar", year: "3rd", branch: "ECE" },
      { name: "Ayush Kumar", year: "3rd", branch: "ECE" },
      { name: "Harshit", year: "3rd", branch: "CSE" },
      { name: "Kunal Thakur", year: "2nd", branch: "ECE" },
      { name: "Aditya Singh", year: "2nd", branch: "EEE" },
      { name: "Ujjval", year: "2nd", branch: "ELCE" },
      { name: "Anubhav Mittal", year: "2nd", branch: "ECE" },
      { name: "Saksham Agrawal", year: "2nd", branch: "ECE" },
      { name: "Abhay Shukla", year: "2nd", branch: "ECE" },
      { name: "Ayush", year: "2nd", branch: "EEE" },
      { name: "Aakarshi Srivastava", year: "2nd", branch: "AIML" },
      { name: "Bani Agrawal", year: "1st", branch: "CSEAI" },
      { name: "Ananya Chaturvedi", year: "1st", branch: "ECE(VLSI)" },
      { name: "Chahat Srivastava", year: "1st", branch: "ECE" },
      { name: "Srishti Prajapati", year: "1st", branch: "ECE(VLSI)" },
      { name: "Archita Srivastava", year: "1st", branch: "ECE" },
      { name: "Sanskriti Singh", year: "1st", branch: "CSIT" },
      { name: "Soumya Gupta", year: "1st", branch: "EEE" },
      { name: "Tooba Ashfaque", year: "1st", branch: "CSEAI" },
      { name: "Mahak Dhuriya", year: "1st", branch: "CSE" },
      { name: "Archana", year: "1st", branch: "ECE" },
      { name: "Yatharth Kumar", year: "1st", branch: "ECE" },
      { name: "Adarsh Bhushan", year: "1st", branch: "ECE" },
      { name: "Varun Gupta", year: "1st", branch: "ME" },
      { name: "Devendra", year: "1st", branch: "ECE" },
      { name: "Yatin", year: "1st", branch: "ECE" },
      { name: "Anurag Yadav", year: "1st", branch: "ECE" },
      { name: "Anshuman Gupta", year: "1st", branch: "CSIT" },
      { name: "Krish Tiwari", year: "1st", branch: "ECE(VLSI)" },
      { name: "Shivansh Jalan", year: "1st", branch: "ECE" },
      { name: "Harshit Kumar", year: "1st", branch: "ECE" },
      { name: "Prashant Dev", year: "1st", branch: "ECE" },
      { name: "Prashant Tiwari", year: "1st", branch: "ECE" },
      { name: "Shivang Agrawal", year: "1st", branch: "ECE" },
      { name: "Divyanarayan", year: "1st", branch: "CSEAI" },
      { name: "Shubh Singh", year: "1st", branch: "EEE" },
      { name: "Sankit", year: "1st", branch: "ECE" },
      { name: "Tanishq Bajpai", year: "1st", branch: "ECE" },
      { name: "Pankaj Maurya", year: "1st", branch: "ECE" },
      { name: "Harshvardhan", year: "1st", branch: "ME" },
      { name: "Siddhant Chaudhary", year: "1st", branch: "EEE" },
      { name: "Parth Gupta", year: "1st", branch: "ECE" },
    ],
    activities: [
      {
        title: "Recruitment Drive",
        date: "Sep 2025",
        venue: "KIC, KIET",
        participants: 350,
        description: "CFDT conducted its annual recruitment drive for first and second yearites, attracting over 350+ applicants. Interviews were held for 150+ students to assess their interest and potential.",
      },
      {
        title: "Training & Orientation Program",
        date: "Oct 2025",
        venue: "KIC, KIET",
        participants: 70,
        description: "A one-week training program for shortlisted students covering foundational knowledge across all domains — Electronics & Avionics, CAD, Automation, IoT, Robotics, and Rover Development.",
      },
      {
        title: "Ideathon",
        date: "Nov 2025",
        venue: "TBI, KIET",
        participants: 45,
        description: "An innovation-driven event with cross-domain teams working on drone-based solutions. Encouraged teamwork and creative problem-solving across Electronics, CAD, Automation, and IoT domains.",
      },
      {
        title: "IEEE DELCON Participation & Exhibition",
        date: "Dec 2025",
        venue: "JMI University",
        participants: 11,
        description: "The team's drone hosted the event flag at IEEE DELCON 2025. Presented ongoing projects and current research to judges and industry experts at Jamia Millia Islamia University.",
      },
      {
        title: "School Workshop Program",
        date: "Jan 2026",
        venue: "TBI, KIET",
        participants: 35,
        description: "A 3-day workshop for classes 11-12 students visiting the campus. Provided exposure to drone technology, IoT, and robotics, inspiring young students to pursue technical fields.",
      },
      {
        title: "Competition Preparation & Skill Development",
        date: "Feb 2026",
        venue: "TBI, KIET",
        participants: 40,
        description: "Focused preparation for Technoxian World Cup 10.0 across multiple competition domains — LFR, Maze Solver, Drone Rescue, Drone Racing, RC Racing, Robo Soccer, and Water Rocket.",
      },
    ],
    achievements: [
      {
        title: "Technoxian World Robotics Championship",
        event: "Drone Rescue Challenge",
        venue: "Noida Indoor Stadium",
        date: "03 Sep 2025",
        institution: "International Event",
        position: "1st",
        prize: "₹60,000 + Trophy + Medals",
        category: "A",
        description: "1st Place in Drone Rescue Challenge at Technoxian World Cup 9.0, competing against 52 elite teams from Russia, Nepal, Egypt, Nigeria, Azerbaijan, and Dubai.",
        members: [
          { name: "Priyanshu Giri", branch: "ECE", year: "4th" },
          { name: "Harshit", branch: "CSE", year: "3rd" },
          { name: "Ashish Kumar Singh", branch: "ECE", year: "3rd" },
          { name: "Ayush Kumar", branch: "ECE", year: "3rd" },
          { name: "Akarshi Srivastava", branch: "AI ML", year: "2nd" },
          { name: "Aditya Kumar Singh", branch: "EEE", year: "2nd" },
          { name: "Ujjval", branch: "ELCE", year: "2nd" },
          { name: "Kunal Singh Thakur", branch: "ECE", year: "2nd" },
          { name: "Saksham Agarwal", branch: "ECE", year: "2nd" },
          { name: "Anubhav Mittal", branch: "ECE", year: "2nd" },
          { name: "Abhay Shukla", branch: "ECE", year: "2nd" },
        ],
      },
      {
        title: "NIDAR — Drone Federation India",
        event: "National Competition",
        venue: "Gautam Buddha University, Greater Noida",
        date: "10-16 Jan 2026",
        institution: "Drone Federation India (DFI)",
        position: "1st",
        prize: "₹1,00,000",
        category: "A",
        description: "Secured AIR 6 overall and won the prestigious Ignite Prize AIR 1. Team Autodrag completed the entire mission in the second least time, reflecting exceptional efficiency and precision.",
        members: [
          { name: "Priyanshu Giri", branch: "ECE", year: "4th" },
          { name: "Ashish Kumar Singh", branch: "ECE", year: "3rd" },
          { name: "Ayush Kumar", branch: "ECE", year: "3rd" },
          { name: "Harshit", branch: "CSE", year: "3rd" },
          { name: "Aditya Kumar Singh", branch: "EEE", year: "2nd" },
          { name: "Kunal Singh Thakur", branch: "ECE", year: "2nd" },
          { name: "Ujjval", branch: "ELCE", year: "2nd" },
          { name: "Saksham Agrawal", branch: "ECE", year: "2nd" },
          { name: "Anubhav Mittal", branch: "ECE", year: "2nd" },
        ],
      },
      {
        title: "Saturnalia — Drone Circuit",
        event: "Drone Circuit",
        venue: "K Lawns, Thapar University",
        date: "16 Nov 2025",
        institution: "Thapar Institute, Patiala",
        position: "1st",
        prize: "Winner",
        category: "B",
        description: "1st position in Drone Circuit. Participants navigated their drones through a challenging obstacle-based track with precision and control.",
        members: [
          { name: "Aditya Kumar Singh", branch: "EEE", year: "2nd" },
          { name: "Kunal Singh Thakur", branch: "ECE", year: "2nd" },
          { name: "Tejashvi Shah", branch: "EEE", year: "2nd" },
          { name: "Nimisha Agarwal", branch: "IT", year: "2nd" },
          { name: "Ayush Kumar", branch: "ECE", year: "3rd" },
        ],
      },
      {
        title: "Saturnalia — Drone Circuit",
        event: "Drone Circuit",
        venue: "K Lawns, Thapar University",
        date: "16 Nov 2025",
        institution: "Thapar Institute, Patiala",
        position: "2nd",
        category: "B",
        description: "2nd position secured by a second team from AUTODRAG, demonstrating the club's depth of talent.",
        members: [
          { name: "Saksham Agarwal", branch: "ECE", year: "2nd" },
          { name: "Abhay Shukla", branch: "ECE", year: "2nd" },
          { name: "Ayush Pandey", branch: "EEE", year: "2nd" },
          { name: "Akarshi Srivastava", branch: "AI ML", year: "2nd" },
          { name: "Ashish Kumar Singh", branch: "ECE", year: "3rd" },
          { name: "Aviral Bhadoria", branch: "ECE", year: "3rd" },
        ],
      },
      {
        title: "TechNavya 2.0 — Rising Fighters",
        event: "Rising Fighters Drone Challenge",
        venue: "GLA University, Mathura",
        date: "31 Jan 2026",
        institution: "GLA University",
        position: "1st",
        prize: "₹20,000",
        category: "B",
        description: "Team AUTODRAG secured 1st position in precision maneuvering and payload delivery task through a series of obstacles and hurdles.",
        members: [
          { name: "Kunal Singh Thakur", branch: "ECE", year: "2nd" },
          { name: "Shivansh", branch: "ECE", year: "1st" },
          { name: "Ayushman Pathak", branch: "CSEAI", year: "1st" },
          { name: "Srishti", branch: "ECE(VLSI)", year: "1st" },
          { name: "Prashant", branch: "ECE", year: "1st" },
        ],
      },
      {
        title: "Maze Runner — IIT Delhi",
        event: "Maze Runner",
        venue: "IIT Delhi",
        date: "28 Feb 2026",
        institution: "IIT Delhi",
        position: "1st",
        prize: "₹10,000",
        category: "A",
        description: "Team Autodrag secured 1st position by outperforming all competitors including teams from multiple IITs with exceptional accuracy and speed.",
        members: [
          { name: "Ayush", branch: "EEE", year: "2nd" },
          { name: "Bani Agrawal", branch: "CSEAI", year: "1st" },
          { name: "Yatin", branch: "ECE", year: "1st" },
          { name: "Yatharth Kumar", branch: "ECE", year: "1st" },
        ],
      },
      {
        title: "TechNavya — Rising Fighters",
        event: "Rising Fighters Drone Challenge",
        venue: "GLA University, Mathura",
        date: "10 Feb 2025",
        institution: "GLA University",
        position: "2nd",
        prize: "₹20,000",
        category: "B",
        description: "1st Runner-up in Rising Fighters Drone Challenge at Tech Navya 2025.",
        members: [
          { name: "Ashish Kumar Singh", branch: "ECE", year: "3rd" },
          { name: "Ayush Kumar", branch: "ECE", year: "3rd" },
          { name: "Shashwat Singh", branch: "ME", year: "3rd" },
          { name: "Harshit", branch: "CSE", year: "3rd" },
          { name: "Priyanshu Giri", branch: "ECE", year: "4th" },
        ],
      },
      {
        title: "Vayudoot — ABES Engineering College",
        event: "Disaster Management UAS",
        venue: "ABES Engineering College, Ghaziabad",
        date: "19 Apr 2025",
        institution: "ABES Engineering College",
        position: "1st",
        prize: "₹25,000",
        category: "B",
        description: "1st Prize — successfully designed and built a disaster-management UAS and completed the required flight missions.",
        members: [
          { name: "Priyanshu Giri", branch: "ECE", year: "4th" },
          { name: "Aditya Kumar Singh", branch: "EEE", year: "2nd" },
          { name: "Kunal Singh Thakur", branch: "ECE", year: "2nd" },
          { name: "Harshit", branch: "CSE", year: "3rd" },
        ],
      },
      {
        title: "Business Plan — Vayudoot",
        event: "Business Plan Competition",
        venue: "ABES Engineering College, Ghaziabad",
        date: "20 Apr 2025",
        institution: "ABES Engineering College",
        position: "2nd",
        category: "B",
        description: "2nd Runner-up — presented a professional business proposal showcasing innovation, feasibility, and impact of their drone solution.",
        members: [
          { name: "Priyanshu Giri", branch: "ECE", year: "4th" },
          { name: "Aditya Kumar Singh", branch: "EEE", year: "2nd" },
          { name: "Kunal Singh Thakur", branch: "ECE", year: "2nd" },
          { name: "Harshit", branch: "CSE", year: "3rd" },
        ],
      },
      {
        title: "DRONE4S Hackathon — IIT Roorkee",
        event: "Autonomous Drone for Smart Waste Mapping",
        venue: "Drone4S Lab, IIT Roorkee",
        date: "12 Oct 2025",
        institution: "IIT Roorkee",
        position: "3rd",
        prize: "₹40,000 + $100 MapmyIndia API credit",
        category: "A",
        description: "2nd Runner-up out of 230 participating teams, among 30 shortlisted finalists. Built an Autonomous Drone for Smart Waste Mapping.",
        members: [
          { name: "Aditya Kumar Singh", branch: "EEE", year: "2nd" },
          { name: "Anubhav Mittal", branch: "ECE", year: "2nd" },
          { name: "Kunal Singh Thakur", branch: "ECE", year: "2nd" },
          { name: "Ashish Kumar Singh", branch: "ECE", year: "3rd" },
        ],
      },
      {
        title: "Drone Cargo Challenge — IIT Jodhpur",
        event: "Drone Cargo Challenge",
        venue: "IIT Jodhpur",
        date: "18 Jan 2026",
        institution: "IIT Jodhpur",
        position: "Participation",
        category: "A",
        description: "Designed and operated remote-controlled drones through a complex obstacle course. Evaluated on precision, control, innovation, and speed.",
        members: [
          { name: "Ashish Kumar Singh", branch: "ECE", year: "3rd" },
          { name: "Ayush Kumar", branch: "ECE", year: "3rd" },
          { name: "Aviral Bhadouriya", branch: "ECE", year: "3rd" },
          { name: "Anubhav Mittal", branch: "ECE", year: "2nd" },
          { name: "Aditya Kumar Singh", branch: "EEE", year: "2nd" },
          { name: "Kunal Singh Thakur", branch: "ECE", year: "2nd" },
          { name: "Ujjval", branch: "ELCE", year: "2nd" },
          { name: "Saksham Agrawal", branch: "ECE", year: "2nd" },
          { name: "Abhay Shukla", branch: "ECE", year: "2nd" },
          { name: "Anshuman Gupta", branch: "CSIT", year: "1st" },
        ],
      },
      {
        title: "TechNavya 2.0 — RC Racing",
        event: "RC Racing",
        venue: "GLA University, Mathura",
        date: "30 Jan 2026",
        institution: "GLA University",
        position: "Participation",
        category: "B",
        description: "High-speed RC vehicle competition on a challenging track judged on speed, precision handling, and race strategy.",
        members: [
          { name: "Ujjval", branch: "ELCE", year: "2nd" },
          { name: "Varun Gupta", branch: "ME", year: "1st" },
          { name: "Anshuman Gupta", branch: "CSIT", year: "1st" },
          { name: "Harshvardhan Mukherjee", branch: "ME", year: "1st" },
        ],
      },
      {
        title: "TechNavya 2.0 — Line Following Robot",
        event: "Line Following Robot",
        venue: "GLA University, Mathura",
        date: "30 Jan 2026",
        institution: "GLA University",
        position: "Participation",
        category: "B",
        description: "Autonomous LFR competition evaluated on speed, accuracy, and efficiency in following a track without deviation.",
        members: [
          { name: "Akarshi Srivastva", branch: "AIML", year: "2nd" },
          { name: "Adarsh Bhushan", branch: "ECE", year: "1st" },
          { name: "Yatharth Kumar", branch: "ECE", year: "1st" },
          { name: "Sanskriti Singh", branch: "CSIT", year: "1st" },
        ],
      },
    ],
    events: [
      { title: "Recruitment Drive 2025", description: "Annual recruitment drive attracting 350+ applicants from first and second year." },
      { title: "IEEE DELCON 2025", description: "Participated and exhibited at 4th IEEE DELCON at Jamia Millia Islamia University." },
      { title: "School Outreach Workshop", description: "3-day workshop for classes 11-12 students on drone technology and IoT." },
      { title: "Technoxian World Cup Preparation", description: "Intensive preparation across 7 competition domains for the World Robotics Championship." },
    ],
    galleryCount: 4,
  },
  {
    id: "ecell",
    name: "E-Cell",
    shortName: "E-Cell",
    tagline: "Igniting Entrepreneurial Minds",
    about:
      "E-Cell promotes entrepreneurial thinking, startup culture, idea development, leadership, and interaction with industry experts. It organizes hackathons, pitch sessions, and networking events to help students turn ideas into viable businesses.",
    description:
      "Promotes entrepreneurial thinking, startup culture, idea development, leadership, and interaction with industry experts.",
    color: "var(--color-ecell)",
    gradient: "from-emerald-500 to-green-600",
    icon: "Zap",
    president: "Aryan",
    coordinator: { name: "Dr. Salim", email: "salim@kiet.edu", phone: "9891913083" },
    team: [
      { name: "Aryan", year: "3", branch: "CSE (AI)" },
      { name: "Rohit Sharma", year: "3", branch: "MBA" },
      { name: "Priya Singh", year: "4", branch: "CSE" },
      { name: "Vikas Gupta", year: "3", branch: "ME" },
    ],
    events: [
      { title: "Startup Pitch Fest", description: "10 startups pitched to investors. 3 received seed funding." },
      { title: "Entrepreneurship Summit", description: "Guest lectures from industry leaders and successful alumni." },
    ],
    galleryCount: 3,
  },
  {
    id: "urs-kiet",
    name: "URS KIET",
    shortName: "URS KIET",
    tagline: "Collaborate. Create. Innovate.",
    about:
      "URS KIET encourages student-led creativity, interdisciplinary collaboration, and participation in innovation-based activities and initiatives. It serves as a platform for students to showcase their ideas and work on real-world problems.",
    description:
      "Encourages student-led creativity, interdisciplinary collaboration, and participation in innovation-based activities and initiatives.",
    color: "var(--color-urs)",
    gradient: "from-amber-500 to-orange-600",
    icon: "Users",
    president: "Gourav Joshi",
    coordinator: { name: "Dr. Salim", email: "salim@kiet.edu" },
    team: [
      { name: "Gourav Joshi", year: "3", branch: "CSE (AI)" },
      { name: "Ananya Gupta", year: "3", branch: "IT" },
      { name: "Rahul Verma", year: "4", branch: "ECE" },
    ],
    events: [
      { title: "Innovation Conclave", description: "Inter-disciplinary project exhibition with 20+ teams." },
      { title: "Idea Pitching Session", description: "Students pitched innovative solutions for campus problems." },
    ],
    galleryCount: 3,
  },
  {
    id: "ai-ml-club",
    name: "AI/ML Club",
    shortName: "AI/ML Club",
    tagline: "Intelligence Amplified",
    about:
      "The AI/ML Club provides exposure to artificial intelligence, machine learning, automation, and data-driven problem-solving. Members work on projects involving neural networks, NLP, computer vision, and predictive analytics.",
    description:
      "Provides exposure to artificial intelligence, machine learning, automation, and data-driven problem-solving.",
    color: "var(--color-aiml)",
    gradient: "from-violet-500 to-purple-600",
    icon: "Brain",
    president: "Antas",
    coordinator: { name: "Dr. Salim", email: "salim@kiet.edu" },
    team: [
      { name: "Antas", year: "2", branch: "CSIT" },
      { name: "Sneha Kapoor", year: "3", branch: "CSE" },
      { name: "Arun Mehta", year: "4", branch: "CSE (AI & ML)" },
    ],
    events: [
      { title: "ML Bootcamp", description: "Week-long intensive bootcamp on machine learning fundamentals." },
      { title: "AI Hackathon", description: "24-hour hackathon focused on building AI-powered solutions." },
    ],
    galleryCount: 3,
  },
  {
    id: "ui-ux-club",
    name: "UI/UX Club",
    shortName: "UI/UX Club",
    tagline: "Design That Speaks",
    about:
      "The UI/UX Club promotes design thinking, user interface design, user experience improvement, and digital creativity. Members learn about design principles, prototyping tools, and create stunning user-centered designs.",
    description:
      "Promotes design thinking, user interface design, user experience improvement, and digital creativity.",
    color: "var(--color-uix)",
    gradient: "from-pink-500 to-rose-600",
    icon: "Palette",
    president: "Harshit Srivastava",
    coordinator: { name: "Dr. Salim", email: "salim@kiet.edu" },
    team: [
      { name: "Harshit Srivastava", year: "3", branch: "CS (ML)" },
      { name: "Neha Agarwal", year: "3", branch: "CSE" },
      { name: "Tanmay Jain", year: "2", branch: "IT" },
    ],
    events: [
      { title: "Design Sprint", description: "48-hour design sprint to create mobile app prototypes." },
      { title: "UI/UX Workshop", description: "Workshop on Figma, design systems, and user research." },
    ],
    galleryCount: 3,
  },
  {
    id: "kpic",
    name: "KPIC (Product Innovation)",
    shortName: "KPIC",
    tagline: "Build. Iterate. Impact.",
    about:
      "KPIC focuses on product design, prototyping, concept development, and practical innovation. It provides resources and mentorship for students to develop physical and digital products from concept to market-ready prototypes.",
    description:
      "Focuses on product design, prototyping, concept development, and practical innovation.",
    color: "var(--color-kpic)",
    gradient: "from-blue-500 to-indigo-600",
    icon: "Package",
    president: "Ayush Kumar",
    coordinator: { name: "Dr. Salim", email: "salim@kiet.edu" },
    team: [
      { name: "Ayush Kumar", year: "3", branch: "CSE" },
      { name: "Ravi Shankar", year: "4", branch: "ME" },
      { name: "Pooja Mishra", year: "3", branch: "ECE" },
    ],
    events: [
      { title: "Prototype Expo", description: "Showcased 15 product prototypes to industry experts." },
      { title: "Product Design Workshop", description: "Hands-on session on 3D modeling and rapid prototyping." },
    ],
    galleryCount: 3,
  },
];

export const iconMap: Record<string, React.ElementType> = {
  Rocket, Zap, Users, Brain, Palette, Package,
  CircuitBoard, Cpu, Cog, Radio, PencilRuler,
};
