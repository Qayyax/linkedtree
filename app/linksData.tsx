import {
  FaYoutube,
  FaStrava,
  FaInstagram,
  FaTiktok,
  FaGlobe,
  FaImage,
  FaDumbbell,
} from "react-icons/fa6";
import { LinkItem, ShopItem } from "./types";

export const shops: ShopItem[] = [
  {
    title: "IRON ERA posters",
    tag: "Gym posters",
    prompt: "Retro gym posters and workout plan prints for your wall.",
    cta: "Shop posters",
    href: "https://tifelogs.etsy.com",
    bg: "var(--color-sun)",
    icon: FaImage,
  },
  {
    title: "My gear",
    tag: "On Amazon",
    prompt: "The supplements, equipment and gym wear I train with.",
    cta: "See my gear",
    href: "https://qayyax.xyz/gear",
    bg: "var(--color-lilac)",
    icon: FaDumbbell,
  },
];

export const TRAINING_PLAN_URL =
  "https://app.notion.com/p/Training-Plan-40cf4ab2ca6581c68f34f6fbe11b2053?source=copy_link";
export const COFFEE_URL = "https://buymeacoffee.com/qayyax";
export const EMAIL = "qayyax@gmail.com";

export const week = [
  { day: "Mon", focus: "Chest and triceps" },
  { day: "Tue", focus: "Back and biceps" },
  { day: "Wed", focus: "Legs" },
  { day: "Thu", focus: "Shoulders" },
  { day: "Fri", focus: "Chest and arms" },
  { day: "Sat", focus: "Back and hamstrings" },
  { day: "Sun", focus: "Rest", rest: true },
];

export const links: LinkItem[] = [
  {
    title: "TifeLogs on YouTube",
    prompt: "A new gym log every day. Watch the whole journey.",
    cta: "Watch",
    href: "https://www.youtube.com/@TifeLogs/",
    brand: "#ff0033",
    icon: FaYoutube,
  },
  {
    title: "Run with me on Strava",
    prompt: "Follow my runs and see my pace.",
    cta: "Follow",
    href: "https://www.strava.com/athletes/1545128530",
    brand: "#fc4c02",
    icon: FaStrava,
  },
  {
    title: "Instagram",
    prompt: "Photos, art and behind the scenes. Say hi in my DMs.",
    cta: "Follow",
    href: "https://www.instagram.com/tifelogs",
    brand: "#e1306c",
    icon: FaInstagram,
  },
  {
    title: "TikTok",
    prompt: "Quick clips between the logs.",
    cta: "Watch",
    href: "https://www.tiktok.com/@tifelogs",
    brand: "#25f4ee",
    icon: FaTiktok,
  },
  {
    title: "qayyax.xyz",
    prompt: "More about me and what I build.",
    cta: "Visit",
    href: "https://qayyax.xyz",
    brand: "#2a3fe0",
    icon: FaGlobe,
  },
];
