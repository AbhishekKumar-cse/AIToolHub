import { getCategories, getToolsByCategory, getPricingTypes, getAllTools } from '@/lib/getTools';
import { ToolBrowser } from '@/components/tool-browser';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
  params: { category: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = decodeURIComponent(params.category);
  const categories = await getCategories();
  
  if (!categories.find(c => c.toLowerCase() === category.toLowerCase())) {
    return {};
  }

  return {
    title: `AI Tools for ${category}`,
    description: `Find the best AI tools in the ${category} category.`,
  };
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({
    category: category.toLowerCase(),
  }));
}

export default async function CategoryPage({ params }: Props) {
  const allTools = await getAllTools();
  const categories = await getCategories();
  const pricingTypes = await getPricingTypes();

  const currentCategory = decodeURIComponent(params.category);
  const categoryExists = categories.find(c => c.toLowerCase() === currentCategory.toLowerCase());

  if (!categoryExists) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2 font-headline">
        Category: <span className="text-primary">{categoryExists}</span>
      </h1>
      <p className="text-muted-foreground mb-8">
        Showing all tools in the {categoryExists} category.
      </p>
      <ToolBrowser
        tools={allTools}
        categories={categories}
        pricingTypes={pricingTypes}
        initialCategory={categoryExists}
      />
    </div>
  );
}
