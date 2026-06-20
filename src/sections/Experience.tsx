import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ROLES = [
  {
    duration: '2022 – Present',
    title: 'Cloud Engineer Level 2',
    company: 'Insight India, Gurgaon',
    metric: '80+ enterprise clients · 60% deployment reduction',
    bullets: [
      'Architected & deployed Microsoft 365 infrastructure (Exchange Online, Defender, Purview, Entra ID, Conditional Access, MFA) for enterprise customers with production SLAs',
      'Implemented Infrastructure as Code using Terraform: secured state in Azure Backend, automated multi-environment deployments, established IaC best practices',
      'Optimized CI/CD pipelines (Azure DevOps, Jenkins, GitHub): reduced deployment time 60%, enabled 20+ features/quarter with automated testing and rollback',
      'Configured advanced security: Entra Connect for directory sync, MFA enforcement, Conditional Access policies, Azure Policy, RBAC, CIS, SOC2 frameworks',
    ],
  },
  {
    duration: '2021 – 2022',
    title: 'Cloud Migration Project Engineer',
    company: 'Kruko (Project Role)',
    metric: 'Zero data loss · Full infrastructure migration',
    bullets: [
      'Led on-premises to Azure migration: managed enterprise infrastructure modernization with emphasis on automation and scalability',
      'Migrated SQL Server databases to Azure SQL Database & PostgreSQL using Azure Database Migration Service (zero data loss)',
      'Designed & implemented entire Azure infrastructure with Terraform IaC: VMs, Storage, VNets, Load Balancers, AD, Monitor',
    ],
  },
  {
    duration: '2020 – 2022',
    title: 'Dedicated Microsoft 365 Tech Level 2',
    company: 'ConnectWise (Remote)',
    metric: '99.9% availability · 70% manual task reduction',
    bullets: [
      'Managed & maintained Azure infrastructure (99.9% availability): deployed VMs, App Services, SQL Databases, VM Scale Sets, backup & disaster recovery',
      'Implemented IaC using ARM Templates & Terraform; created reusable template libraries for rapid multi-tenant environment provisioning',
      'Automated operations using PowerShell & Azure CLI: reduced manual tasks 70%, created scripts for bulk user management and provisioning',
    ],
  },
  {
    duration: '2019 – 2020',
    title: 'Microsoft 365 Premier Support Engineer Level 2',
    company: 'Convergys India',
    metric: '99% SLA compliance · Enterprise ticket resolution',
    bullets: [
      'Provided enterprise-level technical support for Microsoft 365 services; managed support tickets with 99% SLA compliance',
      'Diagnosed and resolved critical issues across Exchange Online, Entra ID, Microsoft Defender, Purview, and hybrid migrations',
      'Developed and delivered technical training on Microsoft 365 administration; created documentation and knowledge base articles',
    ],
  },
  {
    duration: '2016 – 2019',
    title: 'IT Infrastructure Support Specialist',
    company: 'Overseas LLC',
    metric: 'AD integration · O365 deployment',
    bullets: [
      'Managed Office 365 and Active Directory integration projects; configured directory synchronization and implemented user provisioning solutions',
      'Supported on-site IT infrastructure operations and maintenance; resolved hardware, network, and system configuration issues',
    ],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Heading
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

      // Timeline line height animation
      if (timelineRef.current) {
        gsap.from(timelineRef.current, {
          scaleY: 0,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: true,
          },
        });
      }

      // Cards and dots
      cardsRef.current.forEach((el, i) => {
        if (!el) return;
        const isLeft = i % 2 === 0;
        gsap.from(el, {
          opacity: 0,
          x: isLeft ? -40 : 40,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 75%',
          },
        });
      });

      dotsRef.current.forEach((el) => {
        if (!el) return;
        gsap.from(el, {
          scale: 0,
          duration: 0.4,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: el,
            start: 'top 75%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-padding bg-deep-teal"
    >
      <div className="max-w-[1000px] mx-auto px-5 md:px-[60px]">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-20">
          <h2 className="text-white text-[32px] md:text-[48px] font-medium uppercase tracking-[1px] leading-[1.15] mb-4">
            PROFESSIONAL EXPERIENCE
          </h2>
          <p className="text-white/70 text-base max-w-[600px] mx-auto">
            8+ years of enterprise cloud infrastructure engineering, from tier-2 support to architecture leadership
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center timeline line - desktop */}
          <div
            ref={timelineRef}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/20 -translate-x-1/2 origin-top"
          />

          {/* Left timeline line - mobile */}
          <div className="md:hidden absolute left-3 top-0 bottom-0 w-0.5 bg-white/20" />

          {/* Role Cards */}
          <div className="space-y-12 md:space-y-16">
            {ROLES.map((role, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={role.title + role.duration}
                  className={`relative flex flex-col md:flex-row md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div
                    ref={(el) => { dotsRef.current[i] = el; }}
                    className="absolute left-3 md:left-1/2 w-3 h-3 rounded-full bg-warm-sand -translate-x-1/2 top-6 z-10"
                  />

                  {/* Duration Label */}
                  <div
                    className={`hidden md:block absolute left-1/2 -translate-x-1/2 ${
                      isLeft ? 'md:translate-x-4 lg:translate-x-6' : 'md:-translate-x-full md:-ml-4 lg:-ml-6'
                    }`}
                  >
                    <span className="text-warm-sand text-[11px] font-medium uppercase tracking-[1px] whitespace-nowrap">
                      {role.duration}
                    </span>
                  </div>

                  {/* Card */}
                  <div
                    ref={(el) => { cardsRef.current[i] = el; }}
                    className={`ml-10 md:ml-0 md:w-[44%] ${
                      isLeft ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                    }`}
                  >
                    <div className="bg-white/[0.06] border border-white/10 rounded p-6 md:p-8 relative">
                      {/* Arrow */}
                      <div
                        className={`hidden md:block absolute top-6 w-2 h-2 bg-white/[0.06] border-t border-r border-white/10 rotate-45 ${
                          isLeft
                            ? '-right-[5px] border-t-0 border-l border-r-0'
                            : '-left-[5px] border-b-0 border-l-0'
                        }`}
                        style={{
                          background: isLeft
                            ? 'transparent'
                            : 'rgba(255,255,255,0.06)',
                        }}
                      />

                      {/* Mobile duration */}
                      <p className="md:hidden text-warm-sand text-[11px] font-medium uppercase tracking-[1px] mb-3">
                        {role.duration}
                      </p>

                      {/* Title */}
                      <h3 className="text-white text-lg md:text-[22px] font-medium leading-[1.2]">
                        {role.title}
                      </h3>

                      {/* Company */}
                      <p className="text-white/60 text-sm mt-1 mb-4">
                        {role.company}
                      </p>

                      {/* Divider */}
                      <div className="border-t border-white/10 my-4" />

                      {/* Metric */}
                      <p className="text-warm-sand text-sm font-medium mb-4">
                        {role.metric}
                      </p>

                      {/* Bullets */}
                      <ul className="space-y-3">
                        {role.bullets.map((bullet, bi) => (
                          <li
                            key={bi}
                            className="text-white/80 text-sm leading-[1.8] flex items-start gap-2"
                          >
                            <span className="text-white/40 mt-1.5 flex-shrink-0">—</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
