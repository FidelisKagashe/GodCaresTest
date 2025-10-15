'use server';

/**
 * @fileOverview Generates a daily inspirational Bible quote relevant to a specific category.
 *
 * - getDailyInspirationalQuote - A function that returns a daily inspirational Bible quote.
 * - DailyInspirationalQuoteInput - The input type for the getDailyInspirationalQuote function.
 * - DailyInspirationalQuoteOutput - The return type for the getDailyInspirationalQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyInspirationalQuoteInputSchema = z.object({
  category: z
    .string()
    .describe(
      'The category of need or desire for the quote (e.g., faith, love, hope, encouragement).'
    ),
});
export type DailyInspirationalQuoteInput = z.infer<
  typeof DailyInspirationalQuoteInputSchema
>;

const DailyInspirationalQuoteOutputSchema = z.object({
  quote: z.string().describe('The inspirational Bible quote.'),
  reference: z.string().describe('The Bible reference for the quote.'),
});
export type DailyInspirationalQuoteOutput = z.infer<
  typeof DailyInspirationalQuoteOutputSchema
>;

export async function getDailyInspirationalQuote(
  input: DailyInspirationalQuoteInput
): Promise<DailyInspirationalQuoteOutput> {
  return dailyInspirationalQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyInspirationalQuotePrompt',
  input: {schema: DailyInspirationalQuoteInputSchema},
  output: {schema: DailyInspirationalQuoteOutputSchema},
  prompt: `You are a helpful AI assistant designed to provide inspirational Bible quotes.

  Based on the category of need or desire provided by the user, select a relevant Bible quote and its reference.

  Category: {{{category}}}

  Respond in the following JSON format:
  {
    "quote": "",
    "reference": ""
  }`,
});

const dailyInspirationalQuoteFlow = ai.defineFlow(
  {
    name: 'dailyInspirationalQuoteFlow',
    inputSchema: DailyInspirationalQuoteInputSchema,
    outputSchema: DailyInspirationalQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
