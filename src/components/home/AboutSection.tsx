import { Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AboutSection = () => {
  const features = [
    'Masomo yaliyopangwa kwa misimu na mada',
    'Maombi ya pamoja na faragha',
    'Makala & habari za kiroho',
    'Matukio na huduma za jamii',
  ];

  return (
    <section aria-labelledby="about-title">
      <Card className="overflow-hidden shadow-lg">
        <CardHeader>
          <CardTitle id="about-title" className="text-3xl md:text-4xl font-headline font-bold text-primary">
            Kuhusu Mwangaza365
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mt-2 text-lg text-foreground/80 leading-relaxed">
            Mwangaza365 ni jukwaa la kidijitali linalojenga imani kupitia Masomo ya Biblia, Maombi,
            na Makala za kutia moyo. Dira yetu ni kuwasaidia watu kujenga uhusiano wa karibu na Yesu
            kupitia Neno na ushuhuda wa kila siku.
          </p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
};

export default AboutSection;
