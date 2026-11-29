import { ScrollReveal } from '@/components/ScrollReveal';
import { OrnamentalDivider } from '@/components/Ornaments';
import { WEDDING } from '@/data/images';
import { Calendar, Clock, MapPin } from 'lucide-react';
import weddingDetails from '@/data/weddingDetails.png';
import namam from '@/data/perumal.png';
import logo from '@/data/logo.png';

export function WeddingDetails() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-maroon-950">
      <div className="absolute inset-0">
        <img
          src={weddingDetails}
          alt="Wedding ceremony portrait"
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
      </div>
      <div className="relative z-10 flex min-h-[100svh] items-center justify-center px-4 py-8 sm:px-8 sm:py-12">
        <ScrollReveal className="w-full max-w-xl text-center">
          <img
            src={namam}
            alt="Namam"
            className="mx-auto mb-3 w-24 sm:mb-5 sm:w-28 md:w-32 lg:w-36"
            loading="lazy"
          />
          {/* <TempleArch className="mx-auto mb-2 h-5 w-20 text-gold-700/80 sm:mb-4 sm:h-7 sm:w-28" /> */}
          {/* <p className="mb-2 font-sans text-[9px] uppercase tracking-[0.2em] text-maroon-800 sm:mb-3 sm:text-xs sm:tracking-luxe">
            The Wedding Ceremony
          </p> */}
          <h2 className="mt-4 font-display text-3xl text-maroon-900 sm:mt-6 sm:text-4xl md:text-5xl">
            சுபமுகூர்த்தம்
          </h2>
          <div className="relative mt-6 mb-8 flex items-center justify-center sm:mt-8 sm:mb-10">
            <OrnamentalDivider className="w-full" />
            <img
              src={logo}
              alt="Karthi and Varuna wedding logo"
              className="absolute left-1/2 top-1/2 w-16 -translate-x-1/2 -translate-y-1/2 bg-[#f8edda] sm:w-20"
              loading="lazy"
            />
          </div>

          <div className="space-y-4 py-1 text-maroon-900 sm:space-y-6 sm:py-2">
            <Detail icon={<Calendar className="h-5 w-5" />}>
              {WEDDING.date}
            </Detail>
            <Detail icon={<Clock className="h-5 w-5" />}>
              {WEDDING.time}
            </Detail>
            <Detail icon={<MapPin className="h-5 w-5" />}>
              <span className="block">Varadharaja Perumal</span>
              <span className="block">Temple</span>
              <span className="mt-1 block font-serif text-xs text-maroon-800/80 sm:mt-2 sm:text-sm">
                {WEDDING.venueAddress}
              </span>
            </Detail>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Detail({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 sm:gap-2">
      <span className="text-gold-700">{icon}</span>
      <p className="font-display text-xl leading-snug text-maroon-900 sm:text-2xl md:text-3xl">
        {children}
      </p>
    </div>
  );
}
