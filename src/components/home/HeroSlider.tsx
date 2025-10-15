'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { heroSlides } from '@/lib/mwangaza-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BookOpen, HandHelping } from 'lucide-react';

const HeroSlider = () => {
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
    }, 6000);

    return () => clearInterval(autoplay);
  }, [api]);

  return (
    <section aria-label="Picha Kuu za Kuteleza">
      <Carousel setApi={setApi} className="w-full" opts={{ loop: true }}>
        <CarouselContent>
          {heroSlides.map((slide) => {
            const image = PlaceHolderImages.find(p => p.id === slide.imageId);
            return (
              <CarouselItem key={slide.id}>
                <div className="relative w-full h-[70vh] min-h-[500px] max-h-[700px]">
                  {image && (
                     <Image
                        src={image.imageUrl}
                        alt={slide.alt}
                        fill
                        priority={slide.id === 1}
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                     />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
                  <div className="absolute inset-0 flex flex-col justify-end text-white">
                    <div className="container mx-auto p-6 sm:p-8 md:p-12">
                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline font-black leading-tight max-w-4xl shadow-black [text-shadow:0_2px_8px_var(--tw-shadow-color)]">
                        {slide.title}
                      </h1>
                      <p className="mt-4 text-lg sm:text-xl max-w-3xl text-white/90 [text-shadow:0_1px_4px_var(--tw-shadow-color)]">
                        {slide.subtitle}
                      </p>
                      <div className="mt-8 flex flex-wrap gap-4">
                        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg">
                          <Link href="/bible-studies">
                            <BookOpen />
                            Anza Kusoma
                          </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-2 border-white text-white bg-black/20 hover:bg-white/10 backdrop-blur-sm">
                          <Link href="/prayer-requests">
                            <HandHelping />
                            Omba Nasi
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden sm:inline-flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden sm:inline-flex" />
      </Carousel>
    </section>
  );
};

export default HeroSlider;
