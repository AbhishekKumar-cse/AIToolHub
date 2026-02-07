"use client";

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ToolFilters } from './tool-filters';
import { ToolCard } from './tool-card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Search } from 'lucide-react';
import type { AITool, Pricing } from '@/types/ai-tools';

interface ToolBrowserProps {
  tools: AITool[];
  categories: string[];
  pricingTypes: Pricing[];
  initialCategory?: string;
  initialPricing?: string;
}

export function ToolBrowser({ tools, categories, pricingTypes, initialCategory, initialPricing }: ToolBrowserProps) {
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [selectedPricing, setSelectedPricing] = useState<string[]>(initialPricing ? [initialPricing] : []);
  const [sortOrder, setSortOrder] = useState('name-asc');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const queryCategories = params.get('categories')?.split(',') || [];
    const queryPricing = params.get('pricing')?.split(',') || [];
    
    if(initialCategory && !queryCategories.includes(initialCategory)) {
      queryCategories.push(initialCategory);
    }
     if(initialPricing && !queryPricing.includes(initialPricing)) {
      queryPricing.push(initialPricing);
    }
    
    setSelectedCategories(queryCategories.filter(c => c));
    setSelectedPricing(queryPricing.filter(p => p));
    setSearchTerm(params.get('search') || '');
    setSortOrder(params.get('sort') || 'name-asc');
    setIsMounted(true);
  }, [searchParams, initialCategory, initialPricing]);

  useEffect(() => {
    if (!isMounted) return;
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (selectedCategories.length > 0) params.set('categories', selectedCategories.join(','));
    if (selectedPricing.length > 0) params.set('pricing', selectedPricing.join(','));
    if (sortOrder !== 'name-asc') params.set('sort', sortOrder);
    
    // Using window.history.replaceState to avoid adding to browser history
    window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
  }, [searchTerm, selectedCategories, selectedPricing, sortOrder, isMounted]);

  const filteredTools = useMemo(() => {
    return tools
      .filter(tool => 
        tool.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        tool.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(tool => selectedCategories.length === 0 || selectedCategories.includes(tool.category))
      .filter(tool => selectedPricing.length === 0 || selectedPricing.includes(tool.pricing))
      .sort((a, b) => {
        if (sortOrder === 'name-asc') {
          return a.name.localeCompare(b.name);
        }
        if (sortOrder === 'category') {
          return a.category.localeCompare(b.category) || a.name.localeCompare(b.name);
        }
        return 0;
      });
  }, [tools, searchTerm, selectedCategories, selectedPricing, sortOrder]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <ToolFilters 
        categories={categories}
        pricingTypes={pricingTypes}
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
        selectedPricing={selectedPricing}
        setSelectedPricing={setSelectedPricing}
      />
      <main className="flex-1">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative w-full sm:flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              type="search"
              placeholder="Search tools..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name-asc">Name: A-Z</SelectItem>
              <SelectItem value="category">Category</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {filteredTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-16 border-2 border-dashed rounded-xl">
            <h3 className="text-2xl font-semibold tracking-tight">No Tools Found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
          </div>
        )}
      </main>
    </div>
  );
}
