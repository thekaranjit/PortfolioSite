import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(footerRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-deep-teal py-16">
      <div className="content-max-width">
        {/* Contact Strip */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <p className="text-white text-sm tracking-[1px]">
            Gurgaon, India &middot; +91 7302117129 &middot; thekaranjit@outlook.com
          </p>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-sm font-medium tracking-[1px] hover:underline transition-all"
          >
            LINKEDIN
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <p className="text-white/60 text-xs">
            &copy; 2024 KARANJIT SINGH
          </p>
          <p className="text-white/60 text-xs">
            Microsoft 365 &amp; Azure Cloud Infrastructure Specialist
          </p>
        </div>
      </div>
    </footer>
  );
}
