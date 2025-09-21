import { Facebook, Instagram, Twitter } from "lucide-react";

export const socialPlatforms = [
  {
    id: "facebook",
    name: "Facebook",
    icon: Facebook,
    color: "#1877F2",
    connected: false,
    description: "Perfect for reaching local customers and sharing detailed posts",
    features: ["Auto-posting", "Page insights", "Customer targeting"]
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: Instagram,
    color: "#E4405F",
    connected: false,
    description: "Essential for food businesses - showcase your dishes visually",
    features: ["Stories & posts", "Food hashtags", "Visual analytics"]
  },
  {
    id: "twitter",
    name: "Twitter",
    icon: Twitter,
    color: "#1DA1F2",
    connected: false,
    description: "Great for quick updates, promotions, and customer service",
    features: ["Real-time updates", "Trend integration", "Customer support"]
  }
];

export const publishingPlatforms = [
  { id: 'facebook', name: 'Facebook', icon: Facebook, color: '#1877F2' },
  { id: 'instagram', name: 'Instagram', icon: Instagram, color: '#E4405F' },
  { id: 'twitter', name: 'Twitter', icon: Twitter, color: '#1DA1F2' }
];