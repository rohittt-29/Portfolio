'use client';

import { motion } from 'framer-motion';
import { Briefcase, MapPin, ExternalLink } from 'lucide-react';

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  website?: string;
  description: string[];
  tags: string[];
  current: boolean;
}

const experiences: ExperienceItem[] = [
  {
    company: 'Feat Systems Pvt. Ltd.',
    role: 'Node.js Developer',
    period: 'July 2026 – October 2026',
    location: 'Mumbai, Maharashtra',
    website: 'https://featsystems.com',
    current: false,
    description: [
      'Worked on Actionabl, an enterprise process automation platform, to automate repetitive business workflows.',
      'Developed and configured automation workflows to streamline business processes and reduce manual effort.',
      'Worked on workflow execution, debugging, and troubleshooting automation-related issues.',

    ],
    tags: ['Node.js', 'PostgreSQL', 'Enterprise', 'Automation'],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.45, ease: 'easeOut' },
  }),
};

export default function Experience() {
  return (
    <section className="py-10" id="experience">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-[#555555] mb-6">
        Experience
      </h2>

      <ul className="space-y-5">
        {experiences.map((exp, i) => (
          <motion.li
            key={i}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
          >
            {/* Card wrapper with shine-border on hover */}
            <div className="experience-card-wrap">
              <div className="experience-card-inner p-5">
                {/* Top row */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  {/* Left: icon + company */}
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1f1f1f] bg-[#151515]">
                      <Briefcase size={15} className="text-[#4ade80]" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-[14px] font-semibold text-[#e8e8e8] leading-snug">
                          {exp.role}
                        </p>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#4ade80] border border-[#1a3a24] bg-[#0d1f12] rounded-full px-2 py-0.5">
                            <span className="live-dot w-1.5 h-1.5 rounded-full bg-[#4ade80] inline-block" />
                            Current
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                        {exp.website ? (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[12px] text-[#777777] hover:text-[#4ade80] transition-colors duration-200 flex items-center gap-1"
                          >
                            {exp.company}
                            <ExternalLink size={10} />
                          </a>
                        ) : (
                          <span className="text-[12px] text-[#777777]">{exp.company}</span>
                        )}
                        <span className="text-[#333333]">·</span>
                        <span className="flex items-center gap-1 text-[11px] text-[#555555]">
                          <MapPin size={9} />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: period */}
                  <span className="text-[11px] text-[#444444] whitespace-nowrap shrink-0 mt-0.5">
                    {exp.period}
                  </span>
                </div>

                {/* Description bullets */}
                <ul className="space-y-1.5 mb-3 pl-0">
                  {exp.description.map((line, j) => (
                    <li key={j} className="flex items-start gap-2 text-[13px] text-[#777777] leading-relaxed">
                      <span className="mt-[6px] w-1 h-1 rounded-full bg-[#2a2a2a] shrink-0" />
                      {line}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-medium text-[#444444] border border-[#1f1f1f] bg-[#0d0d0d] rounded-full px-2.5 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
