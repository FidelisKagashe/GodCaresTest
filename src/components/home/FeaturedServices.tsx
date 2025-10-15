import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { services } from '@/lib/mwangaza-data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const FeaturedServices = () => {
  const serviceImages = {
    bible: PlaceHolderImages.find(img => img.id === 'service-bible'),
    prayer: PlaceHolderImages.find(img => img.id === 'service-prayer'),
    news: PlaceHolderImages.find(img => img.id === 'service-news'),
    donate: PlaceHolderImages.find(img => img.id === 'service-donate'),
  };

  return (
    <section aria-labelledby="services-title" className="text-center">
      <h2 id="services-title" className="text-3xl md:text-4xl font-headline font-bold text-primary">
        Chagua Huduma
      </h2>
      <p className="mt-2 text-lg text-foreground/80 max-w-2xl mx-auto">
        Anza safari yako ya imani kwa kuchagua huduma hapa chini.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mt-8 md:mt-12">
        {services.map((service) => {
          const image = serviceImages[service.id as keyof typeof serviceImages];
          return (
            <Link href={service.href} key={service.id} className="block group">
              <Card className="text-left h-full transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
                <div className="w-full h-48 relative overflow-hidden rounded-t-lg">
                  {image && (
                     <Image
                        src={image.imageUrl}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                     />
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70">{service.description}</p>
                  <div className="mt-4 font-semibold text-primary inline-flex items-center gap-2">
                    <span>{service.action}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturedServices;
