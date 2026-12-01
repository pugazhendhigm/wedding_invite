import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import kalyanam from '@/data/kalyanam7.png';

export function Kalyanam() {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const rawImageY = useTransform(scrollYProgress, [0, 1], ['8%', '0%']);
  const imageY = useSpring(rawImageY, {
    stiffness: 70,
    damping: 24,
    mass: 0.6,
  });

  return (
    <section className="mt-8 w-full overflow-hidden bg-white sm:mt-12">
      <div
        ref={imageRef}
        className="aspect-[1248/863] w-full overflow-hidden bg-white"
      >
        <motion.img
          src={kalyanam}
          alt="Kalyanam wedding illustration"
          style={{ y: imageY }}
          className="block h-full w-full object-contain"
          loading="lazy"
        />
      </div>
    </section>
  );
}
