import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { recentLessons, upcomingEvents } from '@/lib/mwangaza-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BookText, CalendarDays, Clock, MapPin } from 'lucide-react';

const RecentLessons = () => (
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center gap-3 font-headline text-2xl">
        <BookText className="w-6 h-6 text-primary" />
        Masomo ya Hivi Karibuni
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-4">
        {recentLessons.map((lesson) => {
          const image = PlaceHolderImages.find(p => p.id === lesson.imageId);
          return (
            <Link href="#" key={lesson.id} className="group flex items-start gap-4">
              <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                {image ? (
                  <Image
                    src={image.imageUrl}
                    alt={lesson.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
                ) : (
                  <div className="w-full h-full bg-secondary flex items-center justify-center">
                     <BookText className="w-8 h-8 text-muted-foreground" />
                  </div>
                )}
              </div>
              <div className="flex-grow">
                <h3 className="font-bold leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                  {lesson.title}
                </h3>
                <div className="text-sm text-muted-foreground mt-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{lesson.date}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
       <Button asChild variant="link" className="px-0 mt-4 text-primary font-bold">
        <Link href="#">
          Tazama yote <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </Button>
    </CardContent>
  </Card>
);

const UpcomingEvents = () => (
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center gap-3 font-headline text-2xl">
        <CalendarDays className="w-6 h-6 text-primary" />
        Matukio ya Karibu
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        {upcomingEvents.map((event) => (
          <Link href="#" key={event.id} className="block group p-3 rounded-lg hover:bg-secondary/50">
            <h3 className="font-bold leading-tight line-clamp-2 group-hover:text-primary transition-colors">
              {event.title}
            </h3>
            <div className="text-sm text-muted-foreground mt-1.5 space-y-1">
              <p className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4" />
                <span>{event.date}</span>
              </p>
               <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{event.location}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
      <Button asChild variant="link" className="px-0 mt-4 text-primary font-bold">
        <Link href="#">
          Tazama yote <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </Button>
    </CardContent>
  </Card>
);

const Sidebar = () => (
  <div className="space-y-8">
    <RecentLessons />
    <UpcomingEvents />
  </div>
);

export default Sidebar;
