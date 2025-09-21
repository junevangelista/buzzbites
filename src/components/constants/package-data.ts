export interface CampaignPackage {
  id: string;
  name: string;
  price: number;
  duration: number;
  estimatedReach: number;
  estimatedImpressions: number;
  estimatedClicks: number;
  features: string[];
  recommended?: boolean;
  description: string;
  icon: string;
}

export const campaignPackages: CampaignPackage[] = [
  {
    id: "starter",
    name: "Starter",
    price: 50,
    duration: 7,
    estimatedReach: 2500,
    estimatedImpressions: 15000,
    estimatedClicks: 300,
    description: "Perfect for small local businesses starting their social media presence",
    icon: "🌱",
    features: [
      "7-day campaign duration",
      "Basic targeting options",
      "Standard reporting",
      "Facebook & Instagram",
      "Email support"
    ]
  },
  {
    id: "growth", 
    name: "Growth",
    price: 150,
    duration: 14,
    estimatedReach: 8000,
    estimatedImpressions: 50000,
    estimatedClicks: 1000,
    description: "Ideal for growing F&B businesses looking to expand their reach",
    icon: "📈",
    recommended: true,
    features: [
      "14-day campaign duration",
      "Advanced targeting options",
      "Detailed analytics",
      "All social platforms",
      "Priority support",
      "A/B testing included"
    ]
  },
  {
    id: "premium",
    name: "Premium", 
    price: 300,
    duration: 30,
    estimatedReach: 20000,
    estimatedImpressions: 120000,
    estimatedClicks: 2400,
    description: "For established restaurants wanting maximum exposure and results",
    icon: "🚀",
    features: [
      "30-day campaign duration",
      "Premium targeting & lookalikes",
      "Real-time analytics",
      "All platforms + Twitter",
      "Dedicated account manager",
      "Advanced A/B testing",
      "Custom audience creation"
    ]
  }
];

export const customPackageDefaults = {
  minBudget: 25,
  maxBudget: 1000,
  minDuration: 1,
  maxDuration: 60,
  defaultBudget: 100,
  defaultDuration: 14
};