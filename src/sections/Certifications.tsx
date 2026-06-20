import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CERTIFICATIONS = [
  { code: 'AZ-104', label: 'Azure Administrator', sublabel: 'Associate' },
  { code: 'AZ-900', label: 'Azure Fundamentals', sublabel: 'Foundational' },
  { code: 'MS-102', label: 'M365 Administrator', sublabel: 'Associate' },
  { code: 'MS-900', label: 'M365 Fundamentals', sublabel: 'Foundational' },
  { code: 'SC-900', label: 'Security, Compliance', sublabel: '& Identity Fundamentals' },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Heading + subtitle
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
        },
      });

      // Connecting line width animation
      gsap.from(lineRef.current, {
        scaleX: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: lineRef.current,
          start: 'top 80%',
        },
      });

      // Badges with staggered scale animation
      badgesRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          opacity: 0,
          scale: 0.8,
          duration: 0.6,
          ease: 'back.out(1.7)',
          delay: i * 0.12,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="section-padding bg-off-white"
    >
      <div className="max-w-[1000px] mx-auto px-5 md:px-[60px]">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <h2 className="text-deep-teal text-[32px] md:text-[48px] font-medium uppercase tracking-[1px] leading-[1.15] mb-4">
            CERTIFICATIONS
          </h2>
          <p className="text-dark-text/70 text-base max-w-[600px] mx-auto">
            Microsoft-certified across Azure administration, Microsoft 365 management, and security fundamentals
          </p>
        </div>

        {/* Badges with connecting line */}
        <div className="relative flex flex-wrap justify-center gap-6 md:gap-8">
          {/* Connecting line - desktop only */}
          <div
            ref={lineRef}
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-deep-teal/[0.12] -translate-y-1/2 origin-left"
          />

          {CERTIFICATIONS.map((cert, i) => (
            <div
              key={cert.code}
              ref={(el) => { badgesRef.current[i] = el; }}
              className="relative z-10 flex-shrink-0"
            >
              {/* Off-white gap ring */}
              <div className="w-[140px] h-[140px] md:w-[160px] md:h-[160px] lg:w-[180px] lg:h-[180px] rounded-full bg-off-white p-1">
                <div className="w-full h-full rounded-full bg-deep-teal flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-badge-hover cursor-default">
                  <span className="text-white text-2xl md:text-[28px] font-semibold">
                    {cert.code}
                  </span>
                  <span className="text-white/80 text-[10px] md:text-[11px] font-medium uppercase tracking-[1px] mt-2 text-center px-2">
                    {cert.label}
                  </span>
                  <span className="text-white/60 text-[10px] text-center px-2">
                    {cert.sublabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
