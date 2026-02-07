import 'server-only';
import { cache } from 'react';
import type { AITool, Pricing } from '@/types/ai-tools';
import data from '@/data/ai-tools.json';

const getTools = (): AITool[] => data.tools as AITool[];

export const getAllTools = cache(async (): Promise<AITool[]> => {
  return getTools();
});

export const getToolBySlug = cache(async (slug: string): Promise<AITool | undefined> => {
  return getTools().find((tool) => tool.slug === slug);
});

export const getToolsByCategory = cache(async (category: string): Promise<AITool[]> => {
  const decodedCategory = decodeURIComponent(category);
  return getTools().filter((tool) => tool.category.toLowerCase() === decodedCategory.toLowerCase());
});

export const getToolsByPricing = cache(async (pricing: string): Promise<AITool[]> => {
  const decodedPricing = decodeURIComponent(pricing);
  return getTools().filter((tool) => tool.pricing.toLowerCase() === decodedPricing.toLowerCase());
});

export const getFeaturedTools = cache(async (): Promise<AITool[]> => {
  return getTools().filter((tool) => tool.featured);
});

export const getCategories = cache(async (): Promise<string[]> => {
  const categories = getTools().map((tool) => tool.category);
  return [...new Set(categories)].sort();
});

export const getPricingTypes = cache(async (): Promise<Pricing[]> => {
  const pricingTypes = getTools().map((tool) => tool.pricing);
  return [...new Set(pricingTypes)];
});
