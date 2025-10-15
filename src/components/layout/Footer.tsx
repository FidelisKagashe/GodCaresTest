import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '../ui/separator';
import { MwangazaLogo } from './MwangazaLogo';

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
];

const navLinks = [
  { name: 'Kuhusu', href: '#' },
  { name: 'Masomo', href: '#' },
  { name: 'Maombi', href: '#' },
  { name: 'Wasiliana', href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <Link href="/" className="inline-block mb-4">
                <MwangazaLogo className="h-10 text-primary" />
              </Link>
              <p className="text-muted-foreground">Jukwaa la kidijitali linalojenga imani.</p>
            </div>

            <div className="md:justify-self-center">
                <h3 className="font-bold tracking-wider uppercase text-foreground">Viungo</h3>
                <ul className="mt-4 space-y-2">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="md:justify-self-end">
                <h3 className="font-bold tracking-wider uppercase text-foreground">Tufuate</h3>
                <div className="flex justify-center md:justify-start space-x-4 mt-4">
                    {socialLinks.map((social) => (
                        <Link key={social.name} href={social.href} className="text-muted-foreground hover:text-primary transition-colors" aria-label={social.name}>
                            <social.icon className="h-6 w-6" />
                        </Link>
                    ))}
                </div>
            </div>

        </div>
        <Separator className="my-8 bg-border/50" />
        <div className="text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Mwangaza365. Haki zote zimehifadhiwa.</p>
        </div>
      </div>
    </footer>
  );
}
