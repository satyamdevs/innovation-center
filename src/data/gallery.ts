export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  gradient: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Drone Workshop",
    category: "Workshop",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    id: 2,
    title: "E-Cell Hackathon",
    category: "Event",
    gradient: "from-indigo-400 to-blue-600",
  },
  {
    id: 3,
    title: "URS Innovation Meet",
    category: "Meetup",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 4,
    title: "AI/ML Bootcamp",
    category: "Workshop",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    id: 5,
    title: "UI/UX Design Sprint",
    category: "Workshop",
    gradient: "from-blue-400 to-purple-500",
  },
  {
    id: 6,
    title: "KPIC Prototype Expo",
    category: "Exhibition",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    id: 7,
    title: "Innovation Summit",
    category: "Conference",
    gradient: "from-blue-600 to-indigo-700",
  },
  {
    id: 8,
    title: "Project Exhibition",
    category: "Exhibition",
    gradient: "from-indigo-400 to-blue-500",
  },
];
