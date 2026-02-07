import type { AITool } from '@/types/ai-tools';
import { ToolCard } from './tool-card';

interface RelatedToolsProps {
  recommendedTools: AITool[];
}

export function RelatedTools({ recommendedTools }: RelatedToolsProps) {
  return (
    <div>
      <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline mb-8 text-center">
        Related Tools
      </h2>
      {recommendedTools.length > 0 ? (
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
