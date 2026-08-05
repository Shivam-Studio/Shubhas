import fs from "fs";
import path from "path";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";

let firestoreDb: any = null;
try {
  const configPath = path.join(process.cwd(), "firebase-applet-config.json");
  if (fs.existsSync(configPath)) {
    const firebaseConfig = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    firestoreDb = firebaseConfig.firestoreDatabaseId
      ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
      : getFirestore(app);
    console.log("Firebase Firestore initialized on server.");
  }
} catch (e) {
  console.warn("Firebase Firestore server initialization notice:", e);
}

export interface MediaFile {
  id: string;
  name: string;
  filename: string;
  url: string;
  mimeType: string;
  size: number;
  type: "image" | "video" | "pdf" | "zip" | "svg" | "other";
  folder?: string;
  dateUploaded: string;
  dimensions?: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  featuredImage: string;
  status: "published" | "draft";
  seoTitle?: string;
  seoDescription?: string;
  author: string;
  datePublished: string;
}

export interface ClientRecord {
  id: string;
  name: string;
  company: string;
  logo: string;
  email: string;
  phone?: string;
  website?: string;
  notes?: string;
  status: "active" | "lead" | "past";
  projectIds?: string[];
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  brand: string;
  budget: string;
  service: string;
  message: string;
  date: string;
  status: "new" | "responded" | "archived" | "spam";
  notes?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "admin" | "editor" | "manager" | "viewer";
  status: "active" | "suspended";
  createdAt: string;
  lastLogin?: string;
}

export interface SiteSettings {
  title: string;
  description: string;
  logo: string;
  favicon: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    youtube?: string;
    github?: string;
  };
  footerText: string;
  themeAccent: string;
  seo: {
    seoTitle: string;
    seoDescription: string;
    keywords: string;
    ogImage: string;
    canonicalUrl: string;
    robots: string;
  };
  viewerDefaults: {
    videoAutoplay: boolean;
    videoLoop: boolean;
    videoMute: boolean;
    posterZoom: boolean;
  };
  homepageCarouselCategoryIds: string[];
}

export interface AnalyticsEvent {
  id: string;
  path: string;
  visitorIp?: string;
  device: string;
  browser: string;
  country: string;
  timestamp: string;
  eventType: "pageview" | "click" | "inquiry";
  targetId?: string;
}

export interface ActivityLog {
  id: string;
  userName: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface DBData {
  projects: any[];
  categories: any[];
  media: MediaFile[];
  blogs: BlogArticle[];
  clients: ClientRecord[];
  inquiries: Inquiry[];
  users: AdminUser[];
  settings: SiteSettings;
  analytics: AnalyticsEvent[];
  activityLogs: ActivityLog[];
}

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "db.json");

// Default Initial Data
const INITIAL_DB: DBData = {
  projects: [
    {
      id: "video-1",
      title: "SaaS Product Launch Reel & Motion Demo",
      categoryId: "video-editing",
      format: "video",
      category: "Video Editing",
      brandName: "Aether AI",
      imageUrl: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1200&q=80",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      metrics: "480K Organic Reel Views • +320% Signups",
      brandNeed: "Aether AI needed a viral 30-second product demo video that clearly explained their AI agent capabilities without boring corporate buzzwords.",
      whatBuilt: "High-paced kinetic text, sound design with custom impact risers, facecam screen pop-outs, and a 3D interface zoom animation.",
      whyWorked: "Hooked developers in the first 1.8 seconds with a relatable coding frustration clip, leading to 68% retention at the end card.",
      tags: ["Reels", "Motion Design", "SaaS", "Sound Design"],
      featured: true,
      likesCount: "24.5k",
      commentsCount: "812",
      status: "published",
      dateAdded: "2026-07-15T10:00:00Z"
    },
    {
      id: "video-2",
      title: "Developer Workflows - YouTube Deep-Dive Cut",
      categoryId: "video-editing",
      format: "video",
      category: "Video Editing",
      brandName: "Vercel Creators",
      imageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      metrics: "210K Long-Form Views • 14.2 min Avg Watch Time",
      brandNeed: "Raw 45-minute webinar footage needed to be turned into an engaging 12-minute YouTube masterpiece.",
      whatBuilt: "Color grading, custom timeline chapters, animated code snippets, and lower-third typography.",
      whyWorked: "Eliminated dead air, created visual rhythm every 5 seconds, keeping watch time above 60%.",
      tags: ["YouTube", "Editing", "DevRel"],
      featured: true,
      likesCount: "18.1k",
      commentsCount: "540",
      status: "published",
      dateAdded: "2026-07-10T10:00:00Z"
    },
    {
      id: "carousel-1",
      title: "10 AI Prompts That Saved Me 20 Hours a Week",
      categoryId: "carousel",
      format: "carousel",
      category: "Carousel Design",
      brandName: "Indie Hackers Hub",
      imageUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80",
      carouselSlides: [
        "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
      ],
      metrics: "12,400 Saves • 85K Impressions",
      brandNeed: "High-value educational carousel to boost LinkedIn & Instagram follower growth.",
      whatBuilt: "10 custom slide templates with bold dark mode typography, high contrast code blocks, and slide-to-slide visual continuity.",
      whyWorked: "High bookmarkability — structured as a step-by-step cheat sheet that users naturally saved for later.",
      tags: ["Carousel", "Growth", "LinkedIn", "Design"],
      featured: true,
      likesCount: "31.2k",
      commentsCount: "1,120",
      status: "published",
      dateAdded: "2026-07-08T10:00:00Z"
    },
    {
      id: "poster-1",
      title: "Neomorphic Cyberpunk Concert Poster Series",
      categoryId: "poster",
      format: "poster",
      category: "Poster Design",
      brandName: "Arc Light Studio",
      imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80",
      metrics: "Featured on Behance Design Gallery",
      brandNeed: "Bespoke print & digital poster art for an underground music & tech festival.",
      whatBuilt: "Custom typography artwork mixing swiss grid alignment with glossy gradient 3D spheres.",
      whyWorked: "Unique aesthetic contrast that stood out in crowded urban billboards and Instagram feeds.",
      tags: ["Poster", "Editorial", "Print", "Art Direction"],
      featured: true,
      likesCount: "12.8k",
      commentsCount: "290",
      status: "published",
      dateAdded: "2026-07-01T10:00:00Z"
    }
  ],
  categories: [
    {
      id: "video-editing",
      title: "Video Editing",
      subtitle: "High-retention reels, facecam cuts & motion design",
      coverImage: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1000&q=80",
      tag: "Video",
      iconName: "Video",
      viewerType: "video",
      order: 1,
      hidden: false,
      featured: true
    },
    {
      id: "carousel",
      title: "Carousel Design",
      subtitle: "Educational & viral slide decks for social growth",
      coverImage: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1000&q=80",
      tag: "Slider",
      iconName: "Layers",
      viewerType: "carousel",
      order: 2,
      hidden: false,
      featured: true
    },
    {
      id: "poster",
      title: "Poster Design",
      subtitle: "High-impact editorial posters & visual print artwork",
      coverImage: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80",
      tag: "Editorial",
      iconName: "Image",
      viewerType: "poster",
      order: 3,
      hidden: false,
      featured: true
    },
    {
      id: "ads",
      title: "Advertisement Creatives",
      subtitle: "High-conversion performance ad banners & clips",
      coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
      tag: "Ads",
      iconName: "Megaphone",
      viewerType: "ads",
      order: 4,
      hidden: false,
      featured: true
    },
    {
      id: "branding",
      title: "Branding & Identity",
      subtitle: "Luxury monograms, guidelines & identity suites",
      coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      tag: "Identity",
      iconName: "Palette",
      viewerType: "branding",
      order: 5,
      hidden: false,
      featured: true
    },
    {
      id: "script-writing",
      title: "Script Writing",
      subtitle: "Hook-driven viral YouTube & short-form video scripts",
      coverImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
      tag: "Script",
      iconName: "PenTool",
      viewerType: "script",
      order: 6,
      hidden: false,
      featured: true
    }
  ],
  media: [],
  blogs: [
    {
      id: "blog-1",
      title: "How We Scaled Aether AI's Reel Reach to 480K in 14 Days",
      slug: "aether-ai-reel-case-study",
      excerpt: "A breakdown of hook psychology, audio pacing, and visual transitions used to achieve 68% retention on short-form video.",
      content: "# How We Scaled Aether AI's Reel Reach to 480K in 14 Days\n\nWhen Aether AI reached out, they had incredible technology but struggled with video engagement...",
      category: "Case Study",
      tags: ["Video", "Growth", "Case Study"],
      featuredImage: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1200&q=80",
      status: "published",
      author: "Subhash",
      datePublished: "2026-07-20T12:00:00Z"
    }
  ],
  clients: [
    {
      id: "c1",
      name: "Aarav Sharma",
      company: "Aether AI",
      logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80",
      email: "aarav@aetherai.io",
      phone: "+1 415 555 0192",
      website: "https://aetherai.io",
      notes: "SaaS client on active monthly video retainer.",
      status: "active",
      projectIds: ["video-1"]
    },
    {
      id: "c2",
      name: "Elena Rostova",
      company: "Vercel Creators",
      logo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
      email: "elena@vercelcreators.com",
      status: "active",
      projectIds: ["video-2"]
    }
  ],
  inquiries: [
    {
      id: "inq-1",
      name: "Aarav Sharma",
      email: "aarav@techventures.io",
      brand: "TechVentures AI",
      budget: "$3,000 - $5,000 / mo",
      service: "Video Editing + Scripting",
      message: "Hey Subhash! We're launching our AI SaaS next month and need 12 high-retention reels + YouTube scripts. Love your recent case study!",
      date: "2026-07-30T14:20:00Z",
      status: "new"
    }
  ],
  users: [
    {
      id: "usr-1",
      name: "Subhash Admin",
      email: "admin@subhash.design",
      passwordHash: "admin123", // In production, hashed with salt
      role: "admin",
      status: "active",
      createdAt: "2026-01-01T00:00:00Z",
      lastLogin: "2026-07-31T03:00:00Z"
    }
  ],
  settings: {
    title: "Subhash — One Person Content Powerhouse",
    description: "High-retention video editing, viral carousels, editorial posters & high-converting ad creatives.",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80",
    favicon: "/favicon.ico",
    email: "subhash@contentcraft.design",
    phone: "+91 98765 43210",
    address: "Bengaluru / Remote Worldwide",
    socialLinks: {
      twitter: "https://x.com/subhash_design",
      linkedin: "https://linkedin.com/in/subhash-design",
      instagram: "https://instagram.com/subhash.creatives",
      youtube: "https://youtube.com/@subhash_content"
    },
    footerText: "One Person. Every Piece of Content Your Brand Needs.",
    themeAccent: "#10b981",
    seo: {
      seoTitle: "Subhash | Solo Content Studio & Creative Director",
      seoDescription: "High-retention video editing, social carousels, ad creatives, and viral content strategies.",
      keywords: "Video Editing, Content Creator, Carousel Design, Ad Creatives, Motion Graphics",
      ogImage: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1200&q=80",
      canonicalUrl: "https://subhash.design",
      robots: "index, follow"
    },
    viewerDefaults: {
      videoAutoplay: true,
      videoLoop: true,
      videoMute: true,
      posterZoom: true
    },
    homepageCarouselCategoryIds: ["video-editing", "carousel", "poster", "ads", "branding", "script-writing"]
  },
  analytics: [],
  activityLogs: [
    {
      id: "act-1",
      userName: "Subhash Admin",
      action: "System Initialized",
      details: "Admin panel CMS database provisioned and connected.",
      timestamp: "2026-07-31T03:00:00Z"
    }
  ]
};

// Ensure data folder exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Read DB file or initialize
export function getDB(): DBData {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      return { ...INITIAL_DB, ...parsed };
    } else {
      saveDB(INITIAL_DB);
      return INITIAL_DB;
    }
  } catch (err) {
    console.error("Error reading database file, using fallback:", err);
    return INITIAL_DB;
  }
}

// Save DB file atomically and sync to Firestore
export function saveDB(data: DBData): void {
  try {
    const tempFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tempFile, DB_FILE);

    if (firestoreDb) {
      setDoc(doc(firestoreDb, "cms_data", "main"), data).catch((e) => {
        console.error("Firestore sync error:", e);
      });
    }
  } catch (err) {
    console.error("Error saving database file:", err);
  }
}

export function logActivity(userName: string, action: string, details: string) {
  const db = getDB();
  db.activityLogs.unshift({
    id: `act-${Date.now()}`,
    userName,
    action,
    details,
    timestamp: new Date().toISOString()
  });
  // Keep last 100 logs
  if (db.activityLogs.length > 100) {
    db.activityLogs = db.activityLogs.slice(0, 100);
  }
  saveDB(db);
}
