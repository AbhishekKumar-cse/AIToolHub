import { getAllTools, getCategories, getPricingTypes } from '@/lib/getTools';
import { ToolBrowser } from '@/components/tool-browser';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Tool Catalog',
  description: 'Browse, search, and filter through our comprehensive catalog of AI tools.',
};

export default async function ToolsPage() {
  const allTools = await getAllTools();
  const categories = await getCategories();
  const pricingTypes = await getPricingTypes();

  return (
    <ToolBrowser 
      tools={allTools}
      categories={categories}
      pricingTypes={pricingTypes}
    />
  );
}
