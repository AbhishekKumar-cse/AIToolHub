"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SlidersHorizontal } from "lucide-react";
import type { Pricing } from "@/types/ai-tools";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";

interface ToolFiltersProps {
  categories: string[];
  pricingTypes: Pricing[];
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
  selectedPricing: string[];
  setSelectedPricing: (pricing: string[]) => void;
}

export function ToolFilters({ 
  categories, 
  pricingTypes, 
  selectedCategories, 
  setSelectedCategories,
  selectedPricing,
  setSelectedPricing
}: ToolFiltersProps) {

  const handleCategoryChange = (category: string, checked: boolean) => {
    const newCategories = checked 
      ? [...selectedCategories, category] 
      : selectedCategories.filter(c => c !== category);
    setSelectedCategories(newCategories);
  };
  
  const handlePricingChange = (pricing: string) => {
    const newPricing = selectedPricing.includes(pricing) 
      ? [] 
      : [pricing];
    setSelectedPricing(newPricing);
  };


  const filtersContent = (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">Category</h3>
        <div className="space-y-2">
          {categories.map(category => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`cat-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) => handleCategoryChange(category, !!checked)}
              />
              <Label htmlFor={`cat-${category}`} className="font-normal cursor-pointer">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-3">Pricing</h3>
        <RadioGroup onValueChange={handlePricingChange} value={selectedPricing[0] || ''}>
          {pricingTypes.map(pricing => (
            <div key={pricing} className="flex items-center space-x-2">
              <RadioGroupItem value={pricing} id={`price-${pricing}`} />
              <Label htmlFor={`price-${pricing}`} className="font-normal cursor-pointer">
                {pricing}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      {(selectedCategories.length > 0 || selectedPricing.length > 0) && (
        <Button 
          variant="ghost" 
          className="w-full" 
          onClick={() => {
            setSelectedCategories([]);
            setSelectedPricing([]);
          }}>
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:block w-full md:w-1/4 lg:w-1/5">
        <div className="sticky top-20">
          <h2 className="text-xl font-bold mb-4">Filters</h2>
          {filtersContent}
        </div>
      </aside>
      
      {/* Mobile sheet */}
      <div className="md:hidden mb-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="py-4">
              {filtersContent}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
