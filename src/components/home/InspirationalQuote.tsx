import { getDailyInspirationalQuote } from '@/ai/flows/daily-inspirational-quote';
import { Card } from '@/components/ui/card';
import { Quote } from 'lucide-react';

async function InspirationalQuote() {
  let quoteData = {
    quote: 'Hili ndilo pendo, si kwamba sisi tulimpenda Mungu, bali kwamba yeye alitupenda sisi, akamtuma Mwanawe kuwa dhabihu ya upatanisho kwa ajili ya dhambi zetu.',
    reference: '1 Yohana 4:10',
  };

  try {
    const aiQuote = await getDailyInspirationalQuote({ category: 'hope' });
    if (aiQuote.quote && aiQuote.reference) {
      quoteData = aiQuote;
    }
  } catch (error) {
    console.error('Failed to fetch inspirational quote:', error);
    // Fallback to the default quote is handled by the initial `quoteData` definition.
  }

  return (
    <section aria-labelledby="quote-title">
      <h2 id="quote-title" className="sr-only">Nukuu ya Siku</h2>
      <Card className="bg-gradient-to-br from-primary via-blue-800 to-sky-700 text-primary-foreground p-8 md:p-12 shadow-xl">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="mx-auto h-12 w-12 text-accent transform -scale-x-100" />
          <blockquote className="mt-4 text-2xl md:text-3xl font-headline font-bold leading-relaxed">
            “{quoteData.quote}”
          </blockquote>
          <cite className="mt-4 block font-semibold tracking-wide text-lg text-accent">
            — {quoteData.reference}
          </cite>
        </div>
      </Card>
    </section>
  );
}

export default InspirationalQuote;
