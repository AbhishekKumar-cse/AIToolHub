import { getAllTools, getCategories, getPricingTypes } from '@/lib/getTools';
import { ToolBrowser } from '@/components/tool-browser';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Tool Catalog',
  description: 'Browse, search, and filter through our comprehensive catalog of AI tools.',
};

export default function ToolsPage() {
  const allTools = getAllTools();
  const categories = getCategories();
  const pricingTypes = getPricingTypes();

  return (
    <ToolBrowser 
      tools={allTools}
      categories={categories}
      pricingTypes={pricingTypes}
    />
  );
}
