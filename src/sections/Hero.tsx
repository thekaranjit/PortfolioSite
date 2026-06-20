import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ParticleCanvas from '../components/ParticleCanvas';

const STATS = [
  { value: '8', suffix: '+', label: 'YEARS EXPERIENCE' },
  { value: '80', suffix: '+', label: 'ENTERPRISE CLIENTS' },
  { value: '60', suffix: '%', label: 'FASTER DEPLOYMENTS' },
  { value: '5', suffix: '', label: 'CERTIFICATIONS' },
];

class TextScramble {
  el: HTMLElement;
  finalValue: string;
  duration: number;
  frame: number;
  totalFrames: number;
  chars: string;
  timer: ReturnType<typeof setTimeout> | null;

  constructor(el: HTMLElement, finalValue: string, duration = 2000) {
    this.el = el;
    this.finalValue = finalValue;
    this.duration = duration;
    this.frame = 0;
    this.totalFrames = Math.ceil(duration / 16);
    this.chars = '0123456789!@#$%&*';
    this.timer = null;
  }

  scramble() {
    if (this.timer) clearTimeout(this.timer);
    this.frame = 0;
    this.update();
  }

  update() {
    const progress = this.frame / this.totalFrames;
    const revealedCount = Math.floor(progress * this.finalValue.length);
    let output = '';

    for (let i = 0; i < this.finalValue.length; i++) {
      if (i < revealedCount) {
        output += this.finalValue[i];
      } else if (this.frame > 0) {
        output += this.chars[Math.floor(Math.random() * this.chars.length)];
      } else {
        output += this.finalValue[i];
      }
    }

    this.el.textContent = output;

    if (this.frame < this.totalFrames) {
      this.frame++;
      this.timer = setTimeout(() => this.update(), 16);
    }
  }
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const scrambledRef = useRef<TextScramble[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        kickerRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        0
      )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
          0.2
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          0.4
        )
        .fromTo(
          buttonsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          0.6
        )
        .fromTo(
          statsRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            onComplete: () => {
              // Start stat counter animations
              statRefs.current.forEach((el, i) => {
                if (el) {
                  const ts = new TextScramble(el, STATS[i].value, 1500);
                  scrambledRef.current.push(ts);
                  setTimeout(() => ts.scramble(), i * 200);
                }
              });
            },
          },
          0.9
        );
    }, sectionRef);

    return () => {
      ctx.revert();
      scrambledRef.current.forEach((ts) => {
        if (ts.timer) clearTimeout(ts.timer);
      });
    };
  }, []);

  const handleScrollTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Particle Canvas Background */}
      <ParticleCanvas className="absolute inset-0" particleCount={200} speed={0.5} />

      {/* Content */}
      <div className="relative z-10 max-w-[900px] mx-auto px-5 text-center pt-24 pb-40">
        {/* Kicker */}
        <p
          ref={kickerRef}
          className="text-warm-sand text-[11px] md:text-xs font-medium uppercase tracking-[3px] mb-6 opacity-0"
        >
          MICROSOFT 365 &amp; AZURE CLOUD INFRASTRUCTURE SPECIALIST
        </p>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-deep-teal text-[40px] md:text-[56px] lg:text-[72px] font-semibold leading-[1.1] mb-4 opacity-0"
        >
          Karanjit Singh
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-dark-text/80 text-base leading-[1.7] max-w-[640px] mx-auto mb-12 opacity-0"
        >
          8+ years designing and managing enterprise cloud infrastructure. Architecting Microsoft 365 ecosystems, automating Azure deployments, and securing digital transformation for 80+ enterprise clients.
        </p>

        {/* CTA Buttons */}
        <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0">
          <a
            href="#experience"
            onClick={(e) => handleScrollTo(e, '#experience')}
            className="inline-block bg-warm-sand text-white px-9 py-[14px] rounded text-sm font-medium uppercase tracking-[1px] hover:bg-warm-sand-hover hover:shadow-btn transition-all duration-300 active:scale-[0.97]"
          >
            VIEW MY EXPERIENCE
          </a>
          <a
            href="#"
            className="inline-block bg-transparent border border-warm-sand text-warm-sand px-9 py-[14px] rounded text-sm font-medium uppercase tracking-[1px] hover:bg-warm-sand hover:text-white transition-all duration-300 active:scale-[0.97]"
          >
            DOWNLOAD RESUME
          </a>
        </div>
      </div>

      {/* Stats Row */}
      <div
        ref={statsRef}
        className="relative z-10 w-full max-w-[900px] mx-auto px-5 pb-20 opacity-0"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="flex items-center justify-center">
              <div className="text-center">
                <div className="text-deep-teal text-[40px] md:text-[64px] font-semibold leading-none">
                  <span
                    ref={(el) => { statRefs.current[i] = el; }}
                  >
                    {stat.value}
                  </span>
                  <span>{stat.suffix}</span>
                </div>
                <p className="text-dark-text/60 text-[11px] font-medium uppercase tracking-[2px] mt-2">
                  {stat.label}
                </p>
              </div>
              {i < STATS.length - 1 && (
                <div className="hidden md:block w-px h-12 bg-deep-teal/15 ml-6" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
