import { FaqItem, ProcessStep, ServiceItem } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    id: "video-editing",
    number: "01",
    title: "Video Editing",
    description: "Facecam edits, voiceovers, high-quality animations, AI-powered visuals — built to actually position your product, not just look good.",
    iconName: "Video",
    highlights: ["Retention-driven pacing & sound design", "Custom motion graphics & kinetic text", "Color grading & AI visual enhancements", "Optimized for Reels, Shorts & YouTube"],
  },
  {
    id: "script-writing",
    number: "02",
    title: "Script Writing",
    description: "Scripts written the way people actually talk. Simple, sharp, and made to hold attention till the last second.",
    iconName: "PenTool",
    highlights: ["Hook psychology & scroll-stopping intros", "Clear value storytelling without fluff", "Conversational, human tone of voice", "Strong call-to-actions that convert"],
  },
  {
    id: "content-strategy",
    number: "03",
    title: "Content Creation & Strategy",
    description: "I've been a content creator myself — self-taught, learned everything by doing and failing first. I know what stops the scroll because I've tested it on my own content.",
    iconName: "Sparkles",
    highlights: ["End-to-end editorial execution", "Topic research & trend leverage", "Format ideation (short-form & long-form)", "Zero hand-holding needed after alignment"],
  },
  {
    id: "graphic-design",
    number: "04",
    title: "Graphic Design & Social Creatives",
    description: "Posters, ad creatives, social visuals — designed to look like your brand, not a template someone downloaded.",
    iconName: "Layout",
    highlights: ["High-CTR YouTube & Reel thumbnails", "Social carousels & infographics", "Brand-aligned poster & ad assets", "Minimalist, editorial visual style"],
  },
];


export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    description: "I learn your brand, your audience, and what you're actually trying to achieve — before touching anything.",
    detail: "No template approach. We clarify your target persona, tone of voice, product position, and key metric before writing or editing a single second.",
  },
  {
    number: "02",
    title: "Plan",
    description: "I map out the content direction — script, structure, visual style — and get your sign-off before production.",
    detail: "You receive script outlines, visual moodboards, and hook variations so you know exactly what will be created before rendering begins.",
  },
  {
    number: "03",
    title: "Create",
    description: "I build the actual content — writing, editing, designing — with full attention to detail.",
    detail: "Every frame, sound effect, graphic placement, and transition is crafted with precision to hold viewers and communicate your message clearly.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Final review, quick revisions if needed, and delivery in the format you need — ready to post.",
    detail: "Direct exports ready for YouTube, X, Instagram, or TikTok, with clean captions and thumbnail files included for instant publishing.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What exactly do you do?",
    answer: "I handle content end-to-end — strategy, scripts, video editing, and design — so you don't need to hire separate people for each.",
  },
  {
    id: "faq-2",
    question: "Do you work with creators or businesses?",
    answer: "Both. Creators who need consistent content, and founders/brands who need their story told right.",
  },
  {
    id: "faq-3",
    question: "How fast is turnaround?",
    answer: "Depends on scope — I'll give you a clear timeline before we start, no surprises.",
  },
  {
    id: "faq-4",
    question: "Can I request revisions?",
    answer: "Yes, revisions are part of the process until it's right.",
  },
  {
    id: "faq-5",
    question: "How do I get started?",
    answer: "Message me directly — tell me what you need, and I'll tell you honestly if I'm the right fit.",
  },
  {
    id: "faq-6",
    question: "What's the cost?",
    answer: "Depends on the project. Message me your requirement and I'll quote you directly — no fixed packages.",
  },
];

export const COMPARISON_POINTS = [
  {
    feature: "Point of Contact",
    solo: "Directly with Subhash (One person who actually builds it)",
    agency: "Account manager, project manager, editor, writer (4 middle-men)",
  },
  {
    feature: "Turnaround Speed",
    solo: "Fast & direct — feedback implemented in hours, not days",
    agency: "Slow feedback loops & multi-level review queues",
  },
  {
    feature: "Brand Voice Alignment",
    solo: "Deep understanding — I learn your style and execute end-to-end",
    agency: "Fragmented — writer and video editor rarely talk to each other",
  },
  {
    feature: "Pricing & Overhead",
    solo: "Transparent direct project rates — pay only for execution",
    agency: "High retainers paying for agency offices and account rep salaries",
  },
];
