"use client"

import * as React from "react"
import { useState, useEffect, useRef, useSyncExternalStore } from "react"
import { addPropertyControls, ControlType } from "framer"

interface SkillCardItem {
    title: string
    body: string
    tools: string[] | string
    iconType?: string
}

interface SkillsGridProps {
    items?: SkillCardItem[]
    cardBackground?: string
    cardBorder?: string
    accentColor?: string
    titleColor?: string
    bodyColor?: string
    chipBackground?: string
    chipTextColor?: string
    titleFont?: React.CSSProperties
    bodyFont?: React.CSSProperties
    style?: React.CSSProperties
}

export const DEFAULT_SKILL_CARDS: SkillCardItem[] = [
    {
        title: "Fullstack development",
        body: "I build complete web products end to end: the database, the APIs, and the interface people use. I focus on reliable payments, secure authentication, and structures that stay maintainable as products grow.",
        tools: [
            "Next.js",
            "React",
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "REST APIs",
            "Vercel",
        ],
        iconType: "code",
    },
    {
        title: "AI and LLM development",
        body: "I build with AI and for AI. That includes LLM-powered features, vector search, and AI-assisted development workflows that ship faster without lowering quality.",
        tools: [
            "LLM integration",
            "Prompt engineering",
            "Embeddings and vector search",
            "AI coding agents",
        ],
        iconType: "sparkles",
    },
    {
        title: "UI/UX design",
        body: "I design interfaces that are clear before they are clever. I start with how people think and move through a product, then shape the flows and details to fit.",
        tools: [
            "User flows",
            "Wireframing",
            "Prototyping",
            "Design systems",
            "Figma",
            "Framer",
        ],
        iconType: "layout",
    },
    {
        title: "WordPress development",
        body: "I build WordPress sites that load fast, look sharp, and are easy for clients to manage themselves. Clean structure and performance come first.",
        tools: [
            "Custom builds",
            "Performance optimization",
            "Content management",
            "Elementor",
            "WooCommerce",
        ],
        iconType: "globe",
    },
    {
        title: "Graphic design",
        body: "I create graphics and brand visuals that stay consistent and communicate clearly, from social content to presentations.",
        tools: [
            "Brand visuals",
            "Social graphics",
            "Presentations",
            "Photoshop",
            "Illustrator",
        ],
        iconType: "pen",
    },
    {
        title: "Videography and photography",
        body: "I shoot and edit video and photography that tells a story. That eye for composition carries into the products I design and build.",
        tools: [
            "Video shooting",
            "Video editing",
            "Photography",
            "Premiere Pro",
            "Lightroom",
        ],
        iconType: "camera",
    },
    {
        title: "Leadership and collaboration",
        body: "I have led an IT team and worked across product, design, and engineering. I communicate clearly, own outcomes, and like helping others learn.",
        tools: [
            "Team leadership",
            "Product ownership",
            "Technical teaching",
            "Cross-functional work",
        ],
        iconType: "users",
    },
]

function subscribeReducedMotion(callback: () => void) {
    if (typeof window === "undefined" || !window.matchMedia) {
        return () => {}
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    mq.addEventListener("change", callback)
    return () => mq.removeEventListener("change", callback)
}

function getReducedMotionSnapshot() {
    if (typeof window === "undefined" || !window.matchMedia) return false
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function getReducedMotionServerSnapshot() {
    return false
}

function normalizeTools(tools: string[] | string): string[] {
    if (Array.isArray(tools)) return tools
    if (typeof tools === "string") {
        return tools
            .split(",")
            .map((t: string) => t.trim())
            .filter(Boolean)
    }
    return []
}

function SkillIcon({ type, color, label }: { type?: string; color: string; label: string }) {
    const commonProps = {
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth: 1.8,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
    }

    return (
        <span
            role="img"
            aria-label={`${label} icon`}
            style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "42px",
                height: "42px",
                borderRadius: "12px",
                backgroundColor: `${color}14`,
                border: `1px solid ${color}30`,
                marginBottom: "20px",
            }}
        >
            {type === "sparkles" ? (
                <svg {...commonProps}>
                    <path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z" />
                </svg>
            ) : type === "layout" ? (
                <svg {...commonProps}>
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M9 21V9" />
                </svg>
            ) : type === "globe" ? (
                <svg {...commonProps}>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            ) : type === "pen" ? (
                <svg {...commonProps}>
                    <path d="M12 19l7-7 3 3-7 7-3-3z" />
                    <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                    <path d="M2 2l7.5 7.5" />
                </svg>
            ) : type === "camera" ? (
                <svg {...commonProps}>
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                </svg>
            ) : type === "users" ? (
                <svg {...commonProps}>
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ) : (
                <svg {...commonProps}>
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                </svg>
            )}
        </span>
    )
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function SkillsGrid(props: SkillsGridProps) {
    const {
        items = DEFAULT_SKILL_CARDS,
        cardBackground = "#141414",
        cardBorder = "#242424",
        accentColor = "#E5A4AF",
        titleColor = "#F0E9F0",
        bodyColor = "#A09F9C",
        chipBackground = "#1C1C1C",
        chipTextColor = "#DEDDD9",
        titleFont,
        bodyFont,
        style,
    } = props

    const safeItems = items && items.length > 0 ? items : DEFAULT_SKILL_CARDS
    const gridRef = useRef<HTMLDivElement | null>(null)
    const [isVisible, setIsVisible] = useState<boolean>(false)
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

    const reducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )

    useEffect(() => {
        if (reducedMotion) return
        const node = gridRef.current
        if (!node || typeof IntersectionObserver === "undefined") return

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0] && entries[0].isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.1 }
        )

        observer.observe(node)
        return () => observer.disconnect()
    }, [reducedMotion])

    const showRevealed = reducedMotion || isVisible

    return (
        <section
            aria-label="Skills and tools"
            style={{ width: "100%", ...style }}
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-8 pb-24">
                <div
                    ref={gridRef}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                >
                    {safeItems.map((card: SkillCardItem, idx: number) => {
                        const toolsList = normalizeTools(card.tools)
                        const isHovered = hoveredIndex === idx && !reducedMotion

                        return (
                            <article
                                key={`${card.title}-${idx}`}
                                onMouseEnter={() => setHoveredIndex(idx)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                style={{
                                    backgroundColor: cardBackground,
                                    border: `1px solid ${
                                        isHovered ? accentColor : cardBorder
                                    }`,
                                    borderRadius: "24px",
                                    padding: "28px",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    opacity: showRevealed ? 1 : 0,
                                    transform: showRevealed
                                        ? isHovered
                                            ? "translateY(-4px)"
                                            : "translateY(0)"
                                        : "translateY(20px)",
                                    boxShadow: isHovered
                                        ? `0 16px 40px -12px ${accentColor}26`
                                        : "none",
                                    transition: reducedMotion
                                        ? "none"
                                        : `opacity 500ms ease ${
                                              idx * 80
                                          }ms, transform 300ms ease, border-color 300ms ease, box-shadow 300ms ease`,
                                }}
                            >
                                <div>
                                    <SkillIcon
                                        type={card.iconType}
                                        color={accentColor}
                                        label={card.title}
                                    />

                                    <h2
                                        style={{
                                            color: titleColor,
                                            fontFamily:
                                                "'Bricolage Grotesque', system-ui, sans-serif",
                                            fontSize: "1.35rem",
                                            fontWeight: 700,
                                            lineHeight: 1.25,
                                            letterSpacing: "-0.02em",
                                            margin: "0 0 12px 0",
                                            ...titleFont,
                                        }}
                                    >
                                        {card.title}
                                    </h2>

                                    <p
                                        style={{
                                            color: bodyColor,
                                            fontFamily:
                                                "'Bricolage Grotesque', system-ui, sans-serif",
                                            fontSize: "0.95rem",
                                            fontWeight: 400,
                                            lineHeight: 1.65,
                                            margin: "0 0 24px 0",
                                            ...bodyFont,
                                        }}
                                    >
                                        {card.body}
                                    </p>
                                </div>

                                <div
                                    aria-label={`Tools for ${card.title}`}
                                    style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: "8px",
                                        paddingTop: "16px",
                                        borderTop: `1px solid ${cardBorder}`,
                                    }}
                                >
                                    {toolsList.map(
                                        (tool: string, tIdx: number) => (
                                            <span
                                                key={`${tool}-${tIdx}`}
                                                style={{
                                                    backgroundColor:
                                                        chipBackground,
                                                    color: chipTextColor,
                                                    border: `1px solid ${cardBorder}`,
                                                    borderRadius: "9999px",
                                                    padding: "5px 12px",
                                                    fontSize: "0.75rem",
                                                    fontFamily:
                                                        "'Fragment Mono', monospace",
                                                    lineHeight: 1.3,
                                                }}
                                            >
                                                {tool}
                                            </span>
                                        )
                                    )}
                                </div>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(SkillsGrid, {
    items: {
        type: ControlType.Array,
        title: "Skill Cards",
        defaultValue: DEFAULT_SKILL_CARDS,
        control: {
            type: ControlType.Object,
            controls: {
                title: {
                    type: ControlType.String,
                    title: "Title",
                    defaultValue: "Fullstack development",
                },
                body: {
                    type: ControlType.String,
                    title: "Body",
                    displayTextArea: true,
                    defaultValue:
                        "I build complete web products end to end: the database, the APIs, and the interface people use.",
                },
                tools: {
                    type: ControlType.String,
                    title: "Tools (comma separated)",
                    defaultValue: "Next.js, React, TypeScript, Supabase",
                },
                iconType: {
                    type: ControlType.Enum,
                    title: "Icon",
                    options: [
                        "code",
                        "sparkles",
                        "layout",
                        "globe",
                        "pen",
                        "camera",
                        "users",
                    ],
                    defaultValue: "code",
                },
            },
        },
    },
    cardBackground: {
        type: ControlType.Color,
        title: "Card Fill",
        defaultValue: "#141414",
    },
    cardBorder: {
        type: ControlType.Color,
        title: "Card Border",
        defaultValue: "#242424",
    },
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: "#E5A4AF",
    },
    titleColor: {
        type: ControlType.Color,
        title: "Title Color",
        defaultValue: "#F0E9F0",
    },
    bodyColor: {
        type: ControlType.Color,
        title: "Body Color",
        defaultValue: "#A09F9C",
    },
    chipBackground: {
        type: ControlType.Color,
        title: "Chip Fill",
        defaultValue: "#1C1C1C",
    },
    chipTextColor: {
        type: ControlType.Color,
        title: "Chip Text",
        defaultValue: "#DEDDD9",
    },
    titleFont: {
        type: ControlType.Font,
        title: "Title Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: {
            fontSize: "21px",
            lineHeight: "1.25em",
            letterSpacing: "-0.02em",
            fontWeight: 700,
        },
    },
    bodyFont: {
        type: ControlType.Font,
        title: "Body Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: {
            fontSize: "15px",
            lineHeight: "1.65em",
            letterSpacing: "0em",
            fontWeight: 400,
        },
    },
})

