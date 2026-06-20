import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  'Certified: AZ-104, MS-102, MS-900, SC-900',
  'Led 80+ enterprise client engagements with 99.9% availability',
  'Architected zero-trust security frameworks (CIS, SOC2, HIPAA)',
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Heading
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
        },
      });

      // Image
      gsap.from(imageRef.current, {
        opacity: 0,
        x: -30,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 80%',
        },
      });

      // Text blocks
      textRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.1 * (i + 1),
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding bg-off-white"
    >
      <div className="content-max-width">
        {/* Section Heading */}
        <h2
          ref={headingRef}
          className="text-deep-teal text-[32px] md:text-[48px] font-medium uppercase tracking-[1px] leading-[1.15] mb-16"
        >
          ABOUT
        </h2>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-[40%_60%] gap-8 md:gap-16">
          {/* Profile Image */}
          <div ref={imageRef}>
            <div className="aspect-[3/4] md:aspect-[3/4] rounded overflow-hidden shadow-card">
              <img
                src="/assets/profile-photo.jpg"
                alt="Karanjit Singh - Cloud Infrastructure Specialist"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="flex flex-col justify-center">
            <div ref={(el) => { textRefs.current[0] = el; }}>
              <p className="text-dark-text text-lg leading-[1.8] mb-6">
                I&apos;m a certified Azure Cloud &amp; Microsoft 365 specialist with over 8 years of hands-on experience designing, deploying, and optimizing enterprise cloud infrastructure at scale.
              </p>
            </div>

            <div ref={(el) => { textRefs.current[1] = el; }}>
              <p className="text-dark-text/75 text-base leading-[1.7] mb-8">
                My expertise spans the full Microsoft ecosystem — from Exchange Online and Defender to Entra ID and Azure DevOps CI/CD pipelines. I&apos;ve led critical on-premises-to-Azure migrations, implemented Infrastructure as Code practices that reduced deployment time by 60%, and architected security frameworks for 80+ enterprise clients.
              </p>
            </div>

            {/* Key Highlights */}
            <div ref={(el) => { textRefs.current[2] = el; }} className="space-y-4">
              {HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-warm-sand mt-2 flex-shrink-0" />
                  <p className="text-dark-text text-base">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
