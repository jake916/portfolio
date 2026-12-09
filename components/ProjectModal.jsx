"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Play,
  Sparkles,
  X,
} from "lucide-react";

/**
 * Normalizes a video URL into either an embeddable iframe URL
 * (Loom, YouTube, Vimeo) or a direct HTML5 video source (.mp4, .webm, etc.).
 */
function parseVideoSource(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  // Local file path (e.g. "/videos/demo.mp4") or direct video file URL
  if (
    trimmed.startsWith("/") ||
    /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed)
  ) {
    return { type: "direct", src: trimmed };
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    // Loom: https://www.loom.com/share/<id> or /embed/<id>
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

    // YouTube: youtube.com/watch?v=<id>, youtu.be/<id>, youtube.com/embed/<id>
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

    // Vimeo: vimeo.com/<id> or player.vimeo.com/video/<id>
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

    // Fallback: treat other https URLs as iframe embeds
    return { type: "iframe", src: trimmed, provider: "Video" };
  } catch {
    return null;
  }
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const videoSource = parseVideoSource(project.videoUrl);

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#141414] border border-[#2e2e2e] rounded-3xl p-6 sm:p-8 shadow-2xl text-[#f0e9f0]"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-6 right-6 p-2 rounded-full bg-[#202020] text-[#a09f9c] hover:text-white hover:bg-[#2b2b2b] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Meta Header */}
        <div className="flex flex-wrap items-center gap-2.5 mb-3 pr-10">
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
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1b1b1b] border border-[#2a2a2a] text-[11px] font-mono-code text-[#deddd9]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {project.status}
              </span>
            </>
          )}
        </div>

        <h3
          id="project-modal-title"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-[#f0e9f0] mb-2"
        >
          {project.client}
        </h3>

        <p className="font-serif-display italic text-lg sm:text-xl text-[#f5edf5] mb-3">
          {project.title}
        </p>

        {project.role && (
          <div className="mb-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1b1b1b] border border-[#2a2a2a] text-xs font-mono-code text-[#deddd9]">
              Role: {project.role}
            </span>
          </div>
        )}

        {/* Media: Walkthrough Video (Loom / YouTube / Vimeo / MP4) or Cover Image */}
        {videoSource ? (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider text-[#a09f9c]">
                <Play className="w-3 h-3 text-[#e5a4af] fill-[#e5a4af]" />
                Walkthrough Demo
              </span>
              {videoSource.provider && (
                <span className="text-[11px] font-mono-code text-[#787876]">
                  {videoSource.provider}
                </span>
              )}
            </div>
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-black border border-[#242424]">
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
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-6 bg-black">
            <Image
              src={project.image}
              alt={project.alt || project.title}
              fill
              className={`object-cover ${project.imagePosition || "object-center"}`}
            />
          </div>
        )}

        {/* Description */}
        <p className="text-sm sm:text-base text-[#a09f9c] leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Key Contributions / Features */}
        {project.keyFeatures?.length > 0 && (
          <div className="mb-6 pt-4 border-t border-[#222222]">
            <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#deddd9] mb-3">
              What I Built
            </h4>
            <ul className="space-y-2 text-sm text-[#deddd9]/90 leading-relaxed list-disc pl-5">
              {project.keyFeatures.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Deliverables */}
        {project.deliverables?.length > 0 && (
          <div className="mb-6 pt-4 border-t border-[#222222]">
            <h4 className="text-xs font-mono-code uppercase tracking-wider text-[#deddd9] mb-3">
              Key Deliverables
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.deliverables.map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1c1c1c] border border-[#2a2a2a] text-xs text-[#a09f9c]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#e5a4af]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Highlight Banner */}
        {project.highlight && (
          <div className="p-3.5 rounded-xl bg-[#1a1a1a] border border-[#2e2e2e] flex items-center gap-2.5 text-xs text-[#deddd9]">
            <Sparkles className="w-4 h-4 text-[#e5a4af] shrink-0" />
            <span>{project.highlight}</span>
          </div>
        )}

        {/* Optional External Links */}
        {(project.liveUrl || project.repoUrl) && (
          <div className="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-[#222222]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f0e9f0] text-[#0b0b0b] text-xs font-semibold tracking-wider uppercase hover:bg-white transition-colors"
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1c1c1c] border border-[#2e2e2e] text-[#f0e9f0] text-xs font-semibold tracking-wider uppercase hover:border-[#444444] hover:bg-[#242424] transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>View Code</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
