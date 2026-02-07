import Link from 'next/link';
import Image from 'next/image';
import type { AITool } from '@/types/ai-tools';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ToolCardProps {
  tool: AITool;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link href={`/tools/${tool.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
        <CardHeader className="flex flex-row items-start gap-4 p-4">
          <Image
            src={tool.logo}
            alt={`${tool.name} logo`}
            width={48}
            height={48}
            className="rounded-lg border"
            data-ai-hint="logo"
          />
          <div className="flex-1 space-y-1">
            <h3 className="font-semibold text-lg">{tool.name}</h3>
            <div className="flex gap-2">
                <Badge variant="secondary">{tool.category}</Badge>
                <Badge variant="outline">{tool.pricing}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {tool.description}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
