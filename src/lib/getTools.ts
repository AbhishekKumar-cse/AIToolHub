import type { AITool, Pricing } from '@/types/ai-tools';
import data from '@/data/ai-tools.json';

const getTools = (): AITool[] => data.tools as AITool[];

export const getAllTools = (): AITool[] => {
  return getTools();
};

export const getToolBySlug = (slug: string): AITool | undefined => {
  return getTools().find((tool) => tool.slug === slug);
};

export const getToolsByCategory = (category: string): AITool[] => {
  const decodedCategory = decodeURIComponent(category);
  return getTools().filter((tool) => tool.category.toLowerCase() === decodedCategory.toLowerCase());
};

export const getToolsByPricing = (pricing: string): AITool[] => {
  const decodedPricing = decodeURIComponent(pricing);
  return getTools().filter((tool) => tool.pricing.toLowerCase() === decodedPricing.toLowerCase());
};

export const getFeaturedTools = (): AITool[] => {
  return getTools().filter((tool) => tool.featured);
};

export const getCategories = (): string[] => {
  const categories = getTools().map((tool) => tool.category);
  return [...new Set(categories)].sort();
};

export const getPricingTypes = (): Pricing[] => {
  const pricingTypes = getTools().map((tool) => tool.pricing);
  return [...new Set(pricingTypes)];
};
