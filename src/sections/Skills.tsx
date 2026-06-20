import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SKILL_CARDS = [
  {
    icon: 'M365',
    title: 'Microsoft 365 & Identity Management',
    skills:
      'Exchange Online, Microsoft Defender, Purview, Entra ID, Conditional Access, MFA, Entra Connect, Teams & SharePoint, PowerShell scripting',
  },
  {
    icon: 'AZURE',
    title: 'Azure Cloud Infrastructure',
    skills:
      'Virtual Machines, VNet, NSG, VPN Gateway, Application Gateway, Blob Storage, Azure SQL, App Services, Azure Functions, Key Vault, RBAC, Monitor, Log Analytics',
  },
  {
    icon: 'IaC',
    title: 'Infrastructure as Code & DevOps',
    skills:
      'Terraform, ARM Templates, Azure DevOps, CI/CD Pipelines, Jenkins, GitHub, Docker, Kubernetes (AKS), Containerization',
  },
  {
    icon: 'SEC',
    title: 'Security & Compliance',
    skills:
      'Zero-Trust Architecture, Encryption, DLP Policies, RBAC, Azure Policy, Audit Logging, CIS, SOC2, HIPAA, GDPR',
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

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

      // Cards
      cardsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: 'power3.out',
          delay: i * 0.15,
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
      id="skills"
      ref={sectionRef}
      className="section-padding bg-pale-blue-grey"
    >
      <div className="content-max-width">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <h2 className="text-deep-teal text-[32px] md:text-[48px] font-medium uppercase tracking-[1px] leading-[1.15] mb-4">
            TECHNICAL EXPERTISE
          </h2>
          <p className="text-deep-teal/70 text-base max-w-[600px] mx-auto">
            Deep competencies across the Microsoft cloud ecosystem, from identity governance to containerized deployments
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CARDS.map((card, i) => (
            <div
              key={card.title}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="bg-off-white rounded p-8 md:p-10 border border-deep-teal/[0.08] transition-all duration-400 hover:-translate-y-1 hover:shadow-card-hover"
            >
              {/* Icon */}
              <span className="text-deep-teal text-xl font-semibold">
                {card.icon}
              </span>

              {/* Title */}
              <h3 className="text-deep-teal text-lg md:text-[22px] font-medium leading-[1.2] mt-5 mb-4">
                {card.title}
              </h3>

              {/* Skills */}
              <p className="text-dark-text/70 text-sm leading-[1.8]">
                {card.skills}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
