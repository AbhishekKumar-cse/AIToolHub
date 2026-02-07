"use client";

import { useEffect, useState } from 'react';
import { getRecommendedTools } from '@/ai/flows/tool-recommendation';
import { getAllTools } from '@/lib/getTools';
import type { AITool } from '@/types/ai-tools';
import { ToolCard } from './tool-card';
import { Skeleton } from './ui/skeleton';

interface RelatedToolsProps {
  category: string;
  currentToolName: string;
}

export function RelatedTools({ category, currentToolName }: RelatedToolsProps) {
  const [recommendedTools, setRecommendedTools] = useState<AITool[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        setLoading(true);
        const allTools = await getAllTools();
        const allToolNames = allTools.map(t => t.name);

        const result = await getRecommendedTools({
          category,
          currentToolName,
          allToolNames,
        });

        if (result.recommendedTools) {
          const tools = result.recommendedTools
            .map(name => allTools.find(t => t.name === name))
            .filter((t): t is AITool => !!t)
            .slice(0, 3); // Limit to 3 recommendations
          setRecommendedTools(tools);
        }
      } catch (error) {
        console.error("Failed to fetch recommended tools:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, [category, currentToolName]);

  return (
    <div>
      <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline mb-8 text-center">
        Related Tools
      </h2>
      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-xl border bg-card text-card-foreground shadow-sm">
                <div className="p-6 flex flex-col items-start gap-4">
                <Skeleton className="h-12 w-12 rounded-lg" />
                <div className="space-y-2 w-full">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
                </div>
            </div>
          ))}
        </div>
      ) : recommendedTools.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recommendedTools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground">No recommendations found.</p>
      )}
    </div>
  );
}
