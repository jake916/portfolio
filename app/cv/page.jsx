import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CVPrintActions from "@/components/CVPrintActions";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "CV · Eniibukun Keji-Ayodeji | Full-Stack Software Developer",
  description:
    "Curriculum Vitae of Eniibukun Keji-Ayodeji, Full-Stack Software Developer specializing in React, Next.js, TypeScript, Node.js, Express.js, PostgreSQL, MongoDB, and MySQL.",
};

const SKILL_CATEGORIES = [
  {
    category: "Frontend Development",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    category: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful API Development",
      "Server-side Development",
      "Authentication and Authorization",
    ],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Supabase"],
  },
  {
    category: "Security and Application Engineering",
    skills: [
      "JWT Authentication",
      "Role-Based Access Control (RBAC)",
      "Database Schema Design",
      "Database Optimization",
      "API Integration",
      "Payment Gateway Integration",
      "File Uploads and Cloud Storage",
      "Admin Dashboards and Permission Management",
    ],
  },
  {
    category: "Development Tools and Workflow",
    skills: [
      "Git and GitHub",
      "Git Branching and Pull Requests",
      "Postman",
      "API Testing",
      "Debugging and Troubleshooting",
    ],
  },
  {
    category: "Infrastructure and Deployment",
    skills: [
      "VPS Management",
      "Web Server Administration",
      "cPanel",
      "Application Deployment",
      "Docker",
    ],
  },
  {
    category: "Additional Skills",
    skills: ["Python", "UI/UX Design", "Figma", "Product Development"],
  },
];

const PROFESSIONAL_EXPERIENCE = [
  {
    company: "MAGIC CARPET STUDIOS",
    position: "Head of IT | Software Development & Technical Operations",
    period: "2021 - 2026",
    responsibilities: [
      "Led the technology team and contributed to the development and implementation of internal software solutions supporting business and production operations.",
      "Designed and developed a finance requisition management system to digitize internal request processes and improve administrative workflows.",
      "Contributed to the development of a web-based gaming portal, supporting the delivery of interactive gaming experiences and digital entertainment products.",
      "Designed, developed and maintained multiple websites and web-based applications.",
      "Managed web servers, VPS infrastructure and hosting environments, ensuring the availability and smooth operation of company digital platforms.",
      "Identified operational challenges and translated business requirements into practical technology solutions.",
      "Collaborated with internal stakeholders and cross-functional teams to plan, develop and deploy technology initiatives.",
    ],
  },
  {
    company: "IMAGINARIUM NIGERIA",
    position: "Web Developer",
    period: "2021 - 2026",
    responsibilities: [
      "Developed and maintained web applications and websites to support business and client requirements.",
      "Implemented responsive user interfaces and interactive web experiences using modern frontend technologies.",
      "Worked on application functionality, API integration and frontend development.",
      "Collaborated with design and development teams to translate concepts and requirements into working digital products.",
    ],
  },
  {
    company: "EMERALDHILLS DIGITAL",
    position: "Digital Marketer",
    period: "2019 - 2021",
    responsibilities: [
      "Supported digital marketing initiatives and online brand development.",
      "Contributed to digital content planning, campaign execution and online audience engagement.",
      "Developed an understanding of digital business operations, online platforms and customer engagement.",
    ],
  },
  {
    company: "NEARYU",
    position: "UI/UX Designer",
    period: "2019",
    responsibilities: [
      "Contributed to user interface and user experience design for digital products.",
      "Developed interface concepts and design layouts focused on usability and user experience.",
      "Translated product requirements into visual designs and user-centred interfaces.",
    ],
  },
];

const SELECTED_PROJECTS = [
  {
    name: "Law Firm Management System",
    role: "Full-Stack Developer",
    technologies: ["React.js", "Node.js", "Express.js", "Database Technologies"],
    bullets: [
      "Developed a web-based management platform designed to support legal practice operations and administrative workflows.",
      "Implemented requisition management functionality to support internal financial and operational requests.",
      "Developed frontend interfaces and backend application functionality.",
      "Integrated application workflows with database operations to support structured information management.",
    ],
  },
  {
    name: "ZeeContest - Online Voting Platform",
    role: "Frontend Developer",
    technologies: ["React.js", "TypeScript"],
    bullets: [
      "Contributed to the frontend development of an online voting platform supporting digital competitions and audience participation.",
      "Developed interactive application interfaces and responsive user experiences.",
      "Integrated frontend functionality with backend APIs.",
      "Worked on user-facing features supporting online engagement and voting activities.",
    ],
  },
  {
    name: "Finance Requisition Management System",
    role: "Full-Stack Developer",
    technologies: [],
    bullets: [
      "Developed an internal requisition management solution for finance-related business operations.",
      "Digitized request submission and management workflows.",
      "Built functionality to support structured request processing and improved operational visibility.",
    ],
  },
  {
    name: "Khrien Academy - Learning Management System",
    role: "Full-Stack Developer",
    technologies: [],
    bullets: [
      "Developed a learning management platform to support digital education and training delivery.",
      "Worked on the platform's application structure and user-facing functionality.",
      "Contributed to building a centralized digital learning environment.",
    ],
  },
  {
    name: "Game Portal",
    role: "Software Developer",
    technologies: [],
    bullets: [
      "Contributed to the development of a web-based gaming portal.",
      "Worked on platform functionality and the integration of gaming experiences into a centralized digital environment.",
    ],
  },
  {
    name: "Nano Socials",
    role: "Frontend Developer",
    technologies: [],
    bullets: [
      "Contributed to frontend development for a digital social platform.",
      "Implemented user-facing interfaces and responsive application components.",
      "Translated product requirements into functional frontend experiences.",
    ],
  },
];

const CERTIFICATIONS = [
  {
    institution: "Harvard University - edX",
    program: "CS50: Introduction to Computer Science",
    period: null,
  },
  {
    institution: "New Horizons Nigeria",
    program: "Full-Stack Development",
    period: "2020 - 2021",
  },
  {
    institution: "New Horizons Nigeria",
    program: "Python Programming",
    period: "2019",
  },
];

export default function CVPage() {
  return (
    <div className="cv-page-wrapper min-h-screen flex flex-col bg-[#0b0b0b] text-[#f0e9f0]">
      <div className="no-print">
        <Navbar />
      </div>

      <main className="cv-main flex-1 pt-32 pb-24">
        <article
          aria-label="Curriculum Vitae of Eniibukun Keji-Ayodeji"
          className="cv-document max-w-5xl mx-auto px-6 sm:px-8"
        >
          {/* A. Professional Introduction */}
          <header className="cv-header pb-12 mb-12 border-b border-[#1f1f1f]">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-8">
              <div>
                <div className="no-print flex items-center gap-2 mb-3">
                  <span className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af]">
                    Curriculum Vitae
                  </span>
                </div>

                <h1 className="cv-name text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#f0e9f0] mb-2">
                  Eniibukun Keji-Ayodeji
                </h1>

                <p className="cv-role text-xl sm:text-2xl font-medium text-[#deddd9] mb-5">
                  Full-Stack Software Developer
                </p>

                {/* Contact Metadata Bar */}
                <div className="cv-contact-row flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-mono-code text-[#a09f9c]">
                  <a
                    href="mailto:jakeayodeji@gmail.com"
                    className="inline-flex items-center gap-1.5 hover:text-[#f0e9f0] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#e5a4af] no-print" aria-hidden="true" />
                    <span>jakeayodeji@gmail.com</span>
                  </a>

                  <span className="text-[#333333]" aria-hidden="true">·</span>

                  <a
                    href="tel:+2349061593966"
                    className="inline-flex items-center gap-1.5 hover:text-[#f0e9f0] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#e5a4af] no-print" aria-hidden="true" />
                    <span>+234 906 159 3966</span>
                  </a>

                  <span className="text-[#333333]" aria-hidden="true">·</span>

                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#e5a4af] no-print" aria-hidden="true" />
                    <span>Lagos, Nigeria</span>
                  </span>

                  <span className="text-[#333333]" aria-hidden="true">·</span>

                  <a
                    href="https://github.com/jake916?tab=repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#f0e9f0] transition-colors"
                  >
                    <span>github.com/jake916</span>
                    <ArrowUpRight className="w-3 h-3 no-print" aria-hidden="true" />
                  </a>

                  <span className="text-[#333333]" aria-hidden="true">·</span>

                  <a
                    href="https://www.linkedin.com/in/eniibukun-keji-ayodeji/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#f0e9f0] transition-colors"
                  >
                    <span>linkedin.com/in/eniibukun-keji-ayodeji</span>
                    <ArrowUpRight className="w-3 h-3 no-print" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="shrink-0">
                <CVPrintActions />
              </div>
            </div>

            {/* Professional Summary */}
            <div className="cv-summary space-y-4 text-base sm:text-[17px] text-[#deddd9]/90 leading-relaxed max-w-4xl">
              <p>
                Full-Stack Software Developer with experience designing, developing and maintaining web applications, business management systems and digital products. Proficient in building modern frontend applications using React, Next.js and TypeScript, developing backend services with Node.js and Express.js, and working with relational and NoSQL databases including PostgreSQL, MongoDB and MySQL.
              </p>
              <p>
                Experienced in developing end-to-end software solutions across finance operations, legal services, education, gaming and digital platforms. Strong understanding of RESTful API development, database design, authentication, application architecture, server management and deployment workflows. Adept at translating business requirements into functional, maintainable and scalable software solutions while collaborating with teams to deliver technology-driven business outcomes.
              </p>
            </div>
          </header>

          {/* B. Technical Expertise */}
          <section
            aria-labelledby="cv-skills-heading"
            className="cv-section pb-12 mb-12 border-b border-[#1f1f1f]"
          >
            <div className="mb-8">
              <span className="no-print text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] block mb-1.5">
                Capabilities
              </span>
              <h2
                id="cv-skills-heading"
                className="cv-section-title text-2xl sm:text-3xl font-bold tracking-tight text-[#f0e9f0]"
              >
                Technical Expertise
              </h2>
            </div>

            <div className="cv-skills-grid grid grid-cols-1 md:grid-cols-2 gap-6">
              {SKILL_CATEGORIES.map((group) => (
                <div
                  key={group.category}
                  className="cv-card cv-avoid-break bg-[#141414] rounded-2xl p-6 border border-[#222222]"
                >
                  <h3 className="cv-subheading text-sm font-mono-code uppercase tracking-wider text-[#f0e9f0] mb-4">
                    {group.category}
                  </h3>
                  <ul className="flex flex-wrap gap-2" aria-label={group.category}>
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="cv-chip px-3 py-1.5 rounded-lg text-xs font-mono-code bg-[#1c1c1c] text-[#deddd9] border border-[#2a2a2a]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* C. Professional Experience */}
          <section
            aria-labelledby="cv-experience-heading"
            className="cv-section pb-12 mb-12 border-b border-[#1f1f1f]"
          >
            <div className="mb-8">
              <span className="no-print text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] block mb-1.5">
                Career History
              </span>
              <h2
                id="cv-experience-heading"
                className="cv-section-title text-2xl sm:text-3xl font-bold tracking-tight text-[#f0e9f0]"
              >
                Professional Experience
              </h2>
            </div>

            <div className="space-y-10">
              {PROFESSIONAL_EXPERIENCE.map((job) => (
                <div
                  key={`${job.company}-${job.period}`}
                  className="cv-card cv-avoid-break bg-[#141414] rounded-2xl p-6 sm:p-8 border border-[#222222]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#202020]">
                    <div>
                      <h3 className="cv-item-title text-lg sm:text-xl font-bold tracking-tight text-[#f0e9f0]">
                        {job.company}
                      </h3>
                      <p className="cv-item-subtitle text-sm sm:text-base font-medium text-[#e5a4af] mt-0.5">
                        {job.position}
                      </p>
                    </div>
                    <span className="cv-period text-xs font-mono-code text-[#a09f9c] shrink-0 px-3 py-1 rounded-full bg-[#1b1b1b] border border-[#282828] w-fit">
                      {job.period}
                    </span>
                  </div>

                  <ul className="cv-list space-y-2.5 text-sm sm:text-[15px] text-[#deddd9]/90 leading-relaxed list-disc pl-5">
                    {job.responsibilities.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* D. Selected Software Projects */}
          <section
            aria-labelledby="cv-projects-heading"
            className="cv-section pb-12 mb-12 border-b border-[#1f1f1f]"
          >
            <div className="mb-8">
              <span className="no-print text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] block mb-1.5">
                Engineering Systems
              </span>
              <h2
                id="cv-projects-heading"
                className="cv-section-title text-2xl sm:text-3xl font-bold tracking-tight text-[#f0e9f0]"
              >
                Selected Software Projects
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SELECTED_PROJECTS.map((project) => (
                <div
                  key={project.name}
                  className="cv-card cv-avoid-break bg-[#141414] rounded-2xl p-6 sm:p-7 border border-[#222222] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2 pb-3 mb-4 border-b border-[#202020]">
                      <div>
                        <h3 className="cv-item-title text-lg font-bold tracking-tight text-[#f0e9f0]">
                          {project.name}
                        </h3>
                        <p className="cv-item-subtitle text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] mt-1">
                          Role: {project.role}
                        </p>
                      </div>
                    </div>

                    <ul className="cv-list space-y-2 text-sm text-[#deddd9]/90 leading-relaxed list-disc pl-5 mb-5">
                      {project.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  {project.technologies.length > 0 && (
                    <div className="pt-3 border-t border-[#1f1f1f] flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="cv-chip px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-[#1c1c1c] text-[#a09f9c] border border-[#272727]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* E. Education & F. Certifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* E. Education */}
            <section aria-labelledby="cv-education-heading" className="cv-section cv-avoid-break">
              <div className="mb-6">
                <span className="no-print text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] block mb-1.5">
                  Academic Background
                </span>
                <h2
                  id="cv-education-heading"
                  className="cv-section-title text-2xl sm:text-3xl font-bold tracking-tight text-[#f0e9f0]"
                >
                  Education
                </h2>
              </div>

              <div className="cv-card bg-[#141414] rounded-2xl p-6 sm:p-7 border border-[#222222]">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="cv-item-title text-lg font-bold text-[#f0e9f0]">
                    University of Lagos (UNILAG)
                  </h3>
                  <span className="cv-period text-xs font-mono-code text-[#a09f9c] px-3 py-1 rounded-full bg-[#1b1b1b] border border-[#282828]">
                    Graduation: 2026
                  </span>
                </div>
                <p className="cv-item-subtitle text-sm sm:text-base text-[#deddd9]">
                  Bachelor of Science (B.Sc.) in Physics
                </p>
              </div>
            </section>

            {/* F. Certifications and Professional Training */}
            <section
              aria-labelledby="cv-certifications-heading"
              className="cv-section cv-avoid-break"
            >
              <div className="mb-6">
                <span className="no-print text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] block mb-1.5">
                  Credentials
                </span>
                <h2
                  id="cv-certifications-heading"
                  className="cv-section-title text-2xl sm:text-3xl font-bold tracking-tight text-[#f0e9f0]"
                >
                  Certifications & Training
                </h2>
              </div>

              <div className="space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={`${cert.institution}-${cert.program}`}
                    className="cv-card bg-[#141414] rounded-2xl p-5 sm:p-6 border border-[#222222] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <h3 className="cv-item-title text-base font-bold text-[#f0e9f0]">
                        {cert.institution}
                      </h3>
                      <p className="cv-item-subtitle text-sm text-[#deddd9] mt-0.5">
                        {cert.program}
                      </p>
                    </div>
                    {cert.period && (
                      <span className="cv-period text-xs font-mono-code text-[#a09f9c] shrink-0 px-3 py-1 rounded-full bg-[#1b1b1b] border border-[#282828] w-fit">
                        {cert.period}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>

      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}

