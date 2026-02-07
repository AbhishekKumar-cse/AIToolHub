import { getAllTools, getToolBySlug } from '@/lib/getTools';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RelatedTools } from '@/components/related-tools';
import { getRecommendedTools } from '@/ai/flows/tool-recommendation';
import type { AITool } from '@/types/ai-tools';

export const revalidate = 3600; // Revalidate every hour

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = await getToolBySlug(params.slug);

  if (!tool) {
    return {
      title: 'Tool Not Found',
    };
  }

  return {
    title: tool.name,
    description: tool.description,
    openGraph: {
      title: tool.name,
      description: tool.description,
      images: [
        {
          url: tool.logo,
          width: 100,
          height: 100,
          alt: `${tool.name} logo`,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  const tools = await getAllTools();
  return tools.map((tool) => ({
    slug: tool.slug,
  }));
}

export default async function ToolDetailPage({ params }: Props) {
  const tool = await getToolBySlug(params.slug);
  const allTools = await getAllTools();

  if (!tool) {
    notFound();
  }

  const allToolNames = allTools.map(t => t.name);
  const recommendationResult = await getRecommendedTools({
    category: tool.category,
    currentToolName: tool.name,
    allToolNames,
  });

  const recommendedTools = recommendationResult.recommendedTools
    ? recommendationResult.recommendedTools
        .map(name => allTools.find(t => t.name === name))
        .filter((t): t is AITool => !!t)
        .slice(0, 3)
    : [];

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="p-4 border rounded-xl bg-card shadow-sm">
                <Image
                src={tool.logo}
                alt={`${tool.name} logo`}
                width={128}
                height={128}
                className="rounded-lg mx-auto border"
                data-ai-hint="logo"
                />
            </div>
            <Button asChild className="w-full" size="lg">
              <a href={tool.website} target="_blank" rel="noopener noreferrer">
                Visit Website
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
        <div className="md:col-span-2 space-y-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge variant="secondary" className="text-base">{tool.category}</Badge>
              <Badge variant="outline" className="text-base">{tool.pricing}</Badge>
            </div>
            <h1 className="text-4xl font-bold font-headline mb-2">{tool.name}</h1>
            <p className="text-lg text-muted-foreground">{tool.description}</p>
          </div>

          <div className="prose prose-stone dark:prose-invert max-w-none text-foreground">
            <p>{tool.longDescription}</p>
          </div>

          {tool.tags.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tool.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-16 pt-12 border-t">
        <RelatedTools recommendedTools={recommendedTools} />
      </div>
    </div>
  );
}
