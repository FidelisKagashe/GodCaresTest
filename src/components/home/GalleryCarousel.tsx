'use client';

import * as React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { galleryImages } from '@/lib/mwangaza-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const GalleryCarousel = () => {
  const [api, setApi] = React.useState<CarouselApi>();

  React.useEffect(() => {
    if (!api) {
      return;
    }

    const autoplay = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    }, 4000);

    return () => clearInterval(autoplay);
  }, [api]);

  return (
    <section aria-labelledby="gallery-title">
       <div className="flex items-center justify-between mb-6">
        <h2 id="gallery-title" className="text-3xl md:text-4xl font-headline font-bold text-primary">
          Picha za Huduma
        </h2>
      </div>
      <Carousel setApi={setApi} className="w-full" opts={{ loop: true, align: 'start' }}>
        <CarouselContent className="-ml-4">
          {galleryImages.map((galleryImage) => {
            const image = PlaceHolderImages.find(p => p.id === galleryImage.imageId);
            return (
            <CarouselItem key={galleryImage.id} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="overflow-hidden shadow-md">
                  <CardContent className="flex aspect-[4/3] items-center justify-center p-0 relative">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={galleryImage.alt}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          )})}
        </CarouselContent>
        <CarouselPrevious className="absolute left-[-1rem] top-1/2 -translate-y-1/2 z-10 hidden sm:inline-flex" />
        <CarouselNext className="absolute right-[-1rem] top-1/2 -translate-y-1/2 z-10 hidden sm:inline-flex" />
      </Carousel>
    </section>
  );
};

export default GalleryCarousel;
