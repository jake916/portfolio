"use client"

import * as React from "react"
import { useState, useSyncExternalStore } from "react"
import { addPropertyControls, ControlType } from "framer"

interface HobbyItem {
    title: string
    line: string
    icon: string
    hidden?: boolean
}

interface HobbiesSectionProps {
    eyebrow?: string
    heading?: string
    paragraph?: string
    items?: HobbyItem[]
    accentColor?: string
    headingColor?: string
    bodyColor?: string
    cardBackground?: string
    cardBorder?: string
    headingFont?: React.CSSProperties
    bodyFont?: React.CSSProperties
    style?: React.CSSProperties
}

export const DEFAULT_HOBBIES: HobbyItem[] = [
    {
        title: "Swimming",
        line: "Laps clear my head and keep me consistent.",
        icon: "🏊🏾‍♂️",
        hidden: false,
    },
    {
        title: "Basketball",
        line: "Fast decisions and teamwork, on and off the court.",
        icon: "🏀",
        hidden: false,
    },
    {
        title: "Gaming",
        line: "A big reason I care about how interfaces feel to use.",
        icon: "🎮",
        hidden: false,
    },
    {
        title: "Playing keyboard",
        line: "Music taught me patience and the value of small details.",
        icon: "🎹",
        hidden: false,
    },
    {
        title: "Driving",
        line: "Long drives are my thinking time.",
        icon: "🚗",
        hidden: false,
    },
    {
        title: "Extra hobby",
        line: "Add another pastime that keeps you inspired.",
        icon: "✨",
        hidden: true,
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

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function HobbiesSection(props: HobbiesSectionProps) {
    const {
        eyebrow = "Beyond the screen",
        heading = "When I'm offline",
        paragraph = "I do my best work when I'm rested and curious. These are the things that keep me that way.",
        items = DEFAULT_HOBBIES,
        accentColor = "#E5A4AF",
        headingColor = "#F0E9F0",
        bodyColor = "#A09F9C",
        cardBackground = "#141414",
        cardBorder = "#242424",
        headingFont,
        bodyFont,
        style,
    } = props

    const safeItems = (items && items.length > 0 ? items : DEFAULT_HOBBIES).filter(
        (item: HobbyItem) => !item.hidden
    )

    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

    const reducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )

    return (
        <section
            aria-labelledby="hobbies-section-heading"
            className="border-t border-[#1c1c1c]"
            style={{ width: "100%", ...style }}
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
                <div className="max-w-2xl mb-12">
                    <div className="flex items-center gap-2 mb-3">
                        <span
                            className="text-xs font-mono-code uppercase tracking-wider"
                            style={{ color: accentColor }}
                        >
                            {eyebrow}
                        </span>
                    </div>

                    <h2
                        id="hobbies-section-heading"
                        style={{
                            color: headingColor,
                            fontFamily:
                                "'Bricolage Grotesque', system-ui, sans-serif",
                            fontSize: "clamp(2rem, 4vw, 3.25rem)",
                            fontWeight: 700,
                            lineHeight: 1.1,
                            letterSpacing: "-0.03em",
                            margin: "0 0 16px 0",
                            ...headingFont,
                        }}
                    >
                        {heading}
                    </h2>

                    <p
                        style={{
                            color: bodyColor,
                            fontFamily:
                                "'Bricolage Grotesque', system-ui, sans-serif",
                            fontSize: "clamp(1rem, 1.3vw, 1.125rem)",
                            fontWeight: 400,
                            lineHeight: 1.6,
                            margin: 0,
                            ...bodyFont,
                        }}
                    >
                        {paragraph}
                    </p>
                </div>

                {/* Horizontal Row of Compact Hobby Cards (Wraps Cleanly) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
                    {safeItems.map((hobby: HobbyItem, idx: number) => {
                        const isHovered = hoveredIndex === idx && !reducedMotion
                        const tiltAngle = idx % 2 === 0 ? "-1.5deg" : "1.5deg"

                        return (
                            <div
                                key={`${hobby.title}-${idx}`}
                                onMouseEnter={() => setHoveredIndex(idx)}
                                onMouseLeave={() => setHoveredIndex(null)}
                                style={{
                                    backgroundColor: cardBackground,
                                    border: `1px solid ${
                                        isHovered ? accentColor : cardBorder
                                    }`,
                                    borderRadius: "20px",
                                    padding: "22px",
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "10px",
                                    transform: isHovered
                                        ? `translateY(-4px) rotate(${tiltAngle})`
                                        : "translateY(0) rotate(0deg)",
                                    boxShadow: isHovered
                                        ? `0 14px 32px -10px ${accentColor}30`
                                        : "none",
                                    transition: reducedMotion
                                        ? "none"
                                        : "transform 280ms ease, border-color 280ms ease, box-shadow 280ms ease",
                                }}
                            >
                                <span
                                    role="img"
                                    aria-label={hobby.title}
                                    style={{
                                        fontSize: "1.75rem",
                                        lineHeight: 1,
                                        display: "inline-block",
                                        width: "fit-content",
                                    }}
                                >
                                    {hobby.icon}
                                </span>

                                <h3
                                    style={{
                                        color: headingColor,
                                        fontFamily:
                                            "'Bricolage Grotesque', system-ui, sans-serif",
                                        fontSize: "1.1rem",
                                        fontWeight: 700,
                                        lineHeight: 1.3,
                                        margin: 0,
                                    }}
                                >
                                    {hobby.title}
                                </h3>

                                <p
                                    style={{
                                        color: bodyColor,
                                        fontFamily:
                                            "'Bricolage Grotesque', system-ui, sans-serif",
                                        fontSize: "0.9rem",
                                        fontWeight: 400,
                                        lineHeight: 1.5,
                                        margin: 0,
                                    }}
                                >
                                    {hobby.line}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(HobbiesSection, {
    eyebrow: {
        type: ControlType.String,
        title: "Eyebrow",
        defaultValue: "Beyond the screen",
    },
    heading: {
        type: ControlType.String,
        title: "Heading",
        defaultValue: "When I'm offline",
    },
    paragraph: {
        type: ControlType.String,
        title: "Paragraph",
        displayTextArea: true,
        defaultValue:
            "I do my best work when I'm rested and curious. These are the things that keep me that way.",
    },
    items: {
        type: ControlType.Array,
        title: "Hobbies",
        defaultValue: DEFAULT_HOBBIES,
        control: {
            type: ControlType.Object,
            controls: {
                title: {
                    type: ControlType.String,
                    title: "Hobby",
                    defaultValue: "Swimming",
                },
                line: {
                    type: ControlType.String,
                    title: "One-liner",
                    defaultValue: "Laps clear my head and keep me consistent.",
                },
                icon: {
                    type: ControlType.String,
                    title: "Emoji / Icon",
                    defaultValue: "🏊🏾‍♂️",
                },
                hidden: {
                    type: ControlType.Boolean,
                    title: "Hide Card",
                    defaultValue: false,
                },
            },
        },
    },
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: "#E5A4AF",
    },
    headingColor: {
        type: ControlType.Color,
        title: "Heading Color",
        defaultValue: "#F0E9F0",
    },
    bodyColor: {
        type: ControlType.Color,
        title: "Body Color",
        defaultValue: "#A09F9C",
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
    headingFont: {
        type: ControlType.Font,
        title: "Heading Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: {
            fontSize: "48px",
            lineHeight: "1.1em",
            letterSpacing: "-0.03em",
            fontWeight: 700,
        },
    },
    bodyFont: {
        type: ControlType.Font,
        title: "Body Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: {
            fontSize: "17px",
            lineHeight: "1.6em",
            letterSpacing: "0em",
            fontWeight: 400,
        },
    },
})

