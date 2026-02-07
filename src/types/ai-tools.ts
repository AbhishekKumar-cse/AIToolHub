export type Pricing = "Free" | "Freemium" | "Paid" | "Enterprise";

export interface AITool {
  id: string;
  slug: string;
  name: string;
  category: string;
  pricing: Pricing;
  description: string;
  longDescription: string;
  logo: string;
  website: string;
  tags: string[];
  featured: boolean;
}
