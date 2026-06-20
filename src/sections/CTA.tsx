import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleCanvas from '../components/ParticleCanvas';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(containerRef.current, {
        opacity: 0,
        scale: 0.97,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      });

      gsap.from(headlineRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      });

      gsap.from(bodyRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      });

      gsap.from(buttonsRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.3,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding bg-pale-blue-grey"
    >
      <div className="content-max-width">
        <div
          ref={containerRef}
          className="relative rounded-lg overflow-hidden py-16 md:py-20 px-6 md:px-12"
        >
          {/* Particle Canvas Background */}
          <div className="absolute inset-0 opacity-40">
            <ParticleCanvas particleCount={100} speed={0.5} />
          </div>

          {/* Fallback background */}
          <div className="absolute inset-0 bg-pale-blue-grey -z-10" />

          {/* Content */}
          <div className="relative z-10 max-w-[800px] mx-auto text-center">
            <h2
              ref={headlineRef}
              className="text-deep-teal text-[28px] md:text-[40px] lg:text-[48px] font-medium uppercase tracking-[2px] leading-[1.15] mb-5"
            >
              LET&apos;S BUILD YOUR CLOUD INFRASTRUCTURE
            </h2>

            <p
              ref={bodyRef}
              className="text-dark-text/80 text-base leading-[1.7] mb-10"
            >
              Available for enterprise cloud architecture projects, Microsoft 365 migrations, and Azure infrastructure consulting. Based in Gurgaon, India — working with teams worldwide.
            </p>

            <div
              ref={buttonsRef}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="mailto:thekaranjit@outlook.com"
                className="inline-block bg-warm-sand text-white px-9 py-[14px] rounded text-sm font-medium uppercase tracking-[1px] hover:bg-warm-sand-hover hover:shadow-btn transition-all duration-300 active:scale-[0.97]"
              >
                GET IN TOUCH
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-transparent border border-warm-sand text-warm-sand px-9 py-[14px] rounded text-sm font-medium uppercase tracking-[1px] hover:bg-warm-sand hover:text-white transition-all duration-300 active:scale-[0.97]"
              >
                VIEW LINKEDIN
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
