'use server';

/**
 * @fileOverview AI tool recommendation engine that suggests related tools based on category.
 *
 * - getRecommendedTools - A function that recommends related AI tools.
 * - ToolRecommendationInput - The input type for the getRecommendedTools function.
 * - ToolRecommendationOutput - The return type for the getRecommendedTools function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ToolRecommendationInputSchema = z.object({
  category: z.string().describe('The category of the AI tool.'),
  currentToolName: z.string().describe('The name of the current AI tool.'),
  allToolNames: z.array(z.string()).describe('All AI tool names in the dataset.'),
});
export type ToolRecommendationInput = z.infer<typeof ToolRecommendationInputSchema>;

const ToolRecommendationOutputSchema = z.object({
  recommendedTools: z
    .array(z.string())
    .describe('Recommended related AI tools based on category.'),
});
export type ToolRecommendationOutput = z.infer<typeof ToolRecommendationOutputSchema>;

export async function getRecommendedTools(
  input: ToolRecommendationInput
): Promise<ToolRecommendationOutput> {
  return toolRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'toolRecommendationPrompt',
  input: {schema: ToolRecommendationInputSchema},
  output: {schema: ToolRecommendationOutputSchema},
  prompt: `You are an AI tool recommendation engine. Given the category of an AI tool, suggest other related AI tools from the provided list. The current tool should not be in the list of recommendations.

Category: {{{category}}}
Current Tool: {{{currentToolName}}}
Available Tools: {{{allToolNames}}}

Return ONLY an array of tool names.  Do not return any other text or explanation.
`,
});

const toolRecommendationFlow = ai.defineFlow(
  {
    name: 'toolRecommendationFlow',
    inputSchema: ToolRecommendationInputSchema,
    outputSchema: ToolRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
