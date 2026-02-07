import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { getCategories, getFeaturedTools, getPricingTypes, getAllTools } from '@/lib/getTools';
import { Button } from '@/components/ui/button';
import { ToolCard } from '@/components/tool-card';
import { Badge } from '@/components/ui/badge';

export default async function Home() {
  const allTools = await getAllTools();
  const featuredTools = await getFeaturedTools();
  const categories = await getCategories();
  const pricingTypes = await getPricingTypes();

  const stats = [
    { name: 'Total Tools', value: allTools.length },
    { name: 'Categories', value: categories.length },
    { name: 'Pricing Models', value: pricingTypes.length },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative w-full py-24 md:py-32 lg:py-40 bg-gradient-to-br from-background to-secondary">
        <div className="container px-4 md:px-6 text-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              Discover Your Next Favorite AI Tool
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              A curated directory of the best, most innovative AI tools to supercharge your workflow.
            </p>
            <Button asChild size="lg">
              <Link href="/tools">
                Explore The Catalog
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="stats" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.name} className="flex flex-col items-center justify-center p-6 space-y-2 text-center border rounded-xl shadow-sm">
                <div className="text-4xl font-bold">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="featured" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline">Top Picks</Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Featured Tools</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Hand-picked selections of the most popular and promising AI tools available right now.
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
          <div className="flex justify-center">
            <Button asChild variant="outline">
              <Link href="/tools">
                View All Tools
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
