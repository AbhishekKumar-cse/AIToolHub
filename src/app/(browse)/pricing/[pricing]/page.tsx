import { getCategories, getPricingTypes, getAllTools } from '@/lib/getTools';
import { ToolBrowser } from '@/components/tool-browser';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Pricing } from '@/types/ai-tools';

type Props = {
  params: { pricing: string };
};

export function generateMetadata({ params }: Props): Metadata {
  const pricing = decodeURIComponent(params.pricing);
  const pricingTypes = getPricingTypes();

  const formattedPricing = pricing.charAt(0).toUpperCase() + pricing.slice(1);
  if (!pricingTypes.includes(formattedPricing as Pricing)) {
    return {};
  }
  
  return {
    title: `${formattedPricing} AI Tools`,
    description: `Find ${formattedPricing} AI tools in our catalog.`,
  };
}


export function generateStaticParams() {
  const pricingTypes = getPricingTypes();
  return pricingTypes.map((pricing) => ({
    pricing: pricing.toLowerCase(),
  }));
}

export default function PricingPage({ params }: Props) {
  const allTools = getAllTools();
  const categories = getCategories();
  const pricingTypes = getPricingTypes();
  
  const currentPricing = decodeURIComponent(params.pricing);
  const pricingExists = pricingTypes.find(p => p.toLowerCase() === currentPricing.toLowerCase());

  if (!pricingExists) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2 font-headline">
        Pricing: <span className="text-primary">{pricingExists}</span>
      </h1>
      <p className="text-muted-foreground mb-8">
        Showing all tools with {pricingExists} pricing.
      </p>
      <ToolBrowser
        tools={allTools}
        categories={categories}
        pricingTypes={pricingTypes}
        initialPricing={pricingExists}
      />
    </div>
  );
}
