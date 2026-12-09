import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
  Play,
  Sparkles,
  User,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { portfolioData } from "@/data/portfolioData";

/**
 * Normalizes a video URL into either an embeddable iframe URL
 * (Loom, YouTube, Vimeo) or a direct HTML5 video source (.mp4, .webm, etc.).
 */
function parseVideoSource(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (
    trimmed.startsWith("/") ||
    /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed)
  ) {
    return { type: "direct", src: trimmed };
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "loom.com") {
      const match = parsed.pathname.match(/\/(?:share|embed)\/([a-zA-Z0-9]+)/);
      if (match) {
        return {
          type: "iframe",
          src: `https://www.loom.com/embed/${match[1]}?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true`,
          provider: "Loom",
        };
      }
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      const videoId =
        parsed.searchParams.get("v") ||
        parsed.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1];
      if (videoId) {
        return {
          type: "iframe",
          src: `https://www.youtube.com/embed/${videoId}?rel=0`,
          provider: "YouTube",
        };
      }
    }

    if (host === "youtu.be") {
      const videoId = parsed.pathname.replace(/^\//, "").split("/")[0];
      if (videoId) {
        return {
          type: "iframe",
          src: `https://www.youtube.com/embed/${videoId}?rel=0`,
          provider: "YouTube",
        };
      }
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const match = parsed.pathname.match(/\/(?:video\/)?(\d+)/);
      if (match) {
        return {
          type: "iframe",
          src: `https://player.vimeo.com/video/${match[1]}`,
          provider: "Vimeo",
        };
      }
    }

    return { type: "iframe", src: trimmed, provider: "Video" };
  } catch {
    return null;
  }
}

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = portfolioData.projects.find((p) => p.id === id);

  if (!project) {
    return { title: "Project Not Found · Works" };
  }

  return {
    title: `${project.client} · Works | ${portfolioData.profile.name}`,
    description: project.description,
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { id } = await params;
  const projects = portfolioData.projects;
  const currentIndex = projects.findIndex((p) => p.id === id);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  // Related projects for the sidebar: prioritize same tag, then fill with others
  const sameTagProjects = projects.filter(
    (p) => p.id !== project.id && p.tag === project.tag
  );
  const otherProjects = projects.filter(
    (p) => p.id !== project.id && p.tag !== project.tag
  );
  const sidebarProjects = [...sameTagProjects, ...otherProjects].slice(0, 6);

  const videoSource = parseVideoSource(project.videoUrl);

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0b0b] text-[#f0e9f0]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          {/* Top Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-[#1c1c1c]">
            <Link
              href="/works"
              className="group inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#a09f9c] hover:text-[#f0e9f0] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>Back to All Works</span>
            </Link>

            <div className="flex items-center gap-2 text-xs font-mono-code text-[#787876]">
              <span>Works</span>
              <span>/</span>
              <span className="text-[#e5a4af]">{project.tag}</span>
              <span>/</span>
              <span className="text-[#deddd9]">{project.client}</span>
            </div>
          </div>

          {/* Blog-Style 2-Column Layout with Sticky Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Main Editorial Article Column */}
            <article className="lg:col-span-8 min-w-0">
              {/* Article Meta Header */}
              <header className="mb-8">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="text-xs font-mono-code text-[#e5a4af] uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="text-[#383838]">·</span>
                  <span className="text-xs font-mono-code text-[#a09f9c]">
                    {project.year}
                  </span>
                  {project.status && (
                    <>
                      <span className="text-[#383838]">·</span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#141414] border border-[#2a2a2a] text-[11px] font-mono-code text-[#deddd9]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {project.status}
                      </span>
                    </>
                  )}
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#f0e9f0] mb-4 leading-tight">
                  {project.client}
                </h1>

                <p className="font-serif-display italic text-xl sm:text-2xl text-[#deddd9]/90 leading-relaxed">
                  {project.title}
                </p>
              </header>

              {/* Hero Media: Walkthrough Video or Cover Screenshot */}
              <div className="mb-10">
                {videoSource ? (
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono-code uppercase tracking-wider text-[#a09f9c]">
                        <Play className="w-3.5 h-3.5 text-[#e5a4af] fill-[#e5a4af]" />
                        Walkthrough Demo
                      </span>
                      {videoSource.provider && (
                        <span className="text-xs font-mono-code text-[#787876]">
                          {videoSource.provider}
                        </span>
                      )}
                    </div>
                    <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-black border border-[#242424] shadow-2xl">
                      {videoSource.type === "direct" ? (
                        <video
                          src={videoSource.src}
                          poster={project.image}
                          controls
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-contain bg-black"
                        />
                      ) : (
                        <iframe
                          src={videoSource.src}
                          title={`${project.client} walkthrough video`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-[#121212] border border-[#242424] shadow-2xl">
                    <Image
                      src={project.image}
                      alt={project.alt || project.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className={`object-cover ${project.imagePosition || "object-center"}`}
                    />
                  </div>
                )}
              </div>

              {/* Overview Section */}
              <section id="overview" className="mb-10">
                <h2 className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] mb-3">
                  Overview
                </h2>
                <p className="text-base sm:text-lg text-[#deddd9]/90 leading-relaxed">
                  {project.description}
                </p>
              </section>

              {/* What I Built / Key Contributions */}
              {project.keyFeatures?.length > 0 && (
                <section
                  id="what-i-built"
                  className="mb-10 pt-8 border-t border-[#1c1c1c]"
                >
                  <h2 className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] mb-5">
                    What I Built
                  </h2>
                  <div className="space-y-3.5">
                    {project.keyFeatures.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#121212] border border-[#1f1f1f]"
                      >
                        <span className="text-xs font-mono-code text-[#e5a4af] mt-0.5 shrink-0">
                          {(idx + 1).toString().padStart(2, "0")}
                        </span>
                        <p className="text-sm sm:text-base text-[#deddd9]/90 leading-relaxed">
                          {feature}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Highlight / Outcome Banner */}
              {project.highlight && (
                <section
                  id="outcome"
                  className="mb-12 pt-8 border-t border-[#1c1c1c]"
                >
                  <h2 className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] mb-4">
                    Outcome
                  </h2>
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#141414] border border-[#2a2a2a] flex items-start gap-3.5">
                    <Sparkles className="w-5 h-5 text-[#e5a4af] shrink-0 mt-0.5" />
                    <p className="text-sm sm:text-base text-[#f0e9f0] leading-relaxed">
                      {project.highlight}
                    </p>
                  </div>
                </section>
              )}

              {/* Previous / Next Project Navigation */}
              <nav
                aria-label="Project navigation"
                className="pt-8 border-t border-[#1c1c1c] grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {prevProject ? (
                  <Link
                    href={`/works/${prevProject.id}`}
                    className="group p-5 rounded-2xl bg-[#121212] border border-[#202020] hover:border-[#383838] transition-all flex flex-col gap-1.5"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider text-[#787876] group-hover:text-[#e5a4af] transition-colors">
                      <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                      Previous Work
                    </span>
                    <span className="text-base font-semibold text-[#f0e9f0]">
                      {prevProject.client}
                    </span>
                    <span className="text-xs text-[#8a8986]">
                      {prevProject.category}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}

                {nextProject && (
                  <Link
                    href={`/works/${nextProject.id}`}
                    className="group p-5 rounded-2xl bg-[#121212] border border-[#202020] hover:border-[#383838] transition-all flex flex-col items-end text-right gap-1.5"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider text-[#787876] group-hover:text-[#e5a4af] transition-colors">
                      Next Work
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="text-base font-semibold text-[#f0e9f0]">
                      {nextProject.client}
                    </span>
                    <span className="text-xs text-[#8a8986]">
                      {nextProject.category}
                    </span>
                  </Link>
                )}
              </nav>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              {/* Project Metadata Card */}
              <div className="rounded-3xl bg-[#141414] border border-[#222222] p-6">
                <h2 className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af] mb-5">
                  Project Details
                </h2>

                <dl className="space-y-4 text-sm">
                  {project.role && (
                    <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-[#1f1f1f]">
                      <dt className="inline-flex items-center gap-2 text-[#8a8986]">
                        <User className="w-3.5 h-3.5 text-[#e5a4af]" />
                        <span>Role</span>
                      </dt>
                      <dd className="text-right font-medium text-[#f0e9f0]">
                        {project.role}
                      </dd>
                    </div>
                  )}

                  <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-[#1f1f1f]">
                    <dt className="inline-flex items-center gap-2 text-[#8a8986]">
                      <Layers className="w-3.5 h-3.5 text-[#e5a4af]" />
                      <span>Category</span>
                    </dt>
                    <dd className="text-right font-medium text-[#f0e9f0]">
                      {project.tag}
                    </dd>
                  </div>

                  <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-[#1f1f1f]">
                    <dt className="inline-flex items-center gap-2 text-[#8a8986]">
                      <Calendar className="w-3.5 h-3.5 text-[#e5a4af]" />
                      <span>Year</span>
                    </dt>
                    <dd className="text-right font-mono-code text-[#f0e9f0]">
                      {project.year}
                    </dd>
                  </div>
                </dl>

                {/* Stack & Deliverables */}
                {project.deliverables?.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-[#1f1f1f]">
                    <h3 className="text-[11px] font-mono-code uppercase tracking-wider text-[#8a8986] mb-3">
                      Stack &amp; Deliverables
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.deliverables.map((item, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1b1b1b] border border-[#2a2a2a] text-xs text-[#deddd9]"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#e5a4af]" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="mt-6 pt-5 border-t border-[#1f1f1f] flex flex-col gap-2.5">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#f0e9f0] text-[#0b0b0b] text-xs font-semibold tracking-wider uppercase hover:bg-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>View Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#f0e9f0] text-[#0b0b0b] text-xs font-semibold tracking-wider uppercase hover:bg-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Visit Live Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1b1b1b] border border-[#2e2e2e] text-[#f0e9f0] text-xs font-semibold tracking-wider uppercase hover:border-[#444444] hover:bg-[#232323] transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>View Source Code</span>
                    </a>
                  )}

                  <Link
                    href="/contact"
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                      project.liveUrl || project.demoUrl
                        ? "bg-[#1a1a1a] border border-[#2a2a2a] text-[#deddd9] hover:border-[#444444] hover:text-white"
                        : "bg-[#f0e9f0] text-[#0b0b0b] hover:bg-white"
                    }`}
                  >
                    <span>
                      {project.liveUrl || project.demoUrl
                        ? "Build Something Similar"
                        : "Request a Live Walkthrough"}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Sidebar: More Works */}
              <div className="rounded-3xl bg-[#141414] border border-[#222222] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xs font-mono-code uppercase tracking-wider text-[#e5a4af]">
                    More Works
                  </h2>
                  <Link
                    href="/works"
                    className="text-[11px] font-mono-code text-[#8a8986] hover:text-[#f0e9f0] transition-colors"
                  >
                    View all →
                  </Link>
                </div>

                <div className="space-y-3">
                  {sidebarProjects.map((item) => (
                    <Link
                      key={item.id}
                      href={`/works/${item.id}`}
                      className="group flex items-center gap-3.5 p-2 rounded-2xl hover:bg-[#1b1b1b] transition-colors"
                    >
                      <div className="relative w-16 h-12 rounded-xl overflow-hidden bg-[#1b1b1b] border border-[#262626] shrink-0">
                        <Image
                          src={item.image}
                          alt={item.alt || item.client}
                          fill
                          sizes="64px"
                          className={`object-cover ${item.imagePosition || "object-center"}`}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[#f0e9f0] group-hover:text-white truncate">
                          {item.client}
                        </p>
                        <p className="text-[11px] font-mono-code text-[#8a8986] truncate">
                          {item.tag} · {item.year}
                        </p>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#555] group-hover:text-[#e5a4af] shrink-0 transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
