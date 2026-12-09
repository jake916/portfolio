"use client"

import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface PageCTAProps {
    heading?: string
    primaryLabel?: string
    primaryHref?: string
    secondaryLabel?: string
    secondaryHref?: string
    headingColor?: string
    accentColor?: string
    cardBackground?: string
    cardBorder?: string
    headingFont?: React.CSSProperties
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function PageCTA(props: PageCTAProps) {
    const {
        heading = "Want to see these skills in action?",
        primaryLabel = "View my work",
        primaryHref = "/works",
        secondaryLabel = "Get in touch",
        secondaryHref = "/contact",
        headingColor = "#F0E9F0",
        accentColor = "#E5A4AF",
        cardBackground = "#141414",
        cardBorder = "#242424",
        headingFont,
        style,
    } = props

    return (
        <section
            aria-labelledby="page-cta-heading"
            style={{ width: "100%", ...style }}
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-8 pb-24">
                <div
                    className="relative overflow-hidden rounded-3xl px-6 py-16 sm:px-12 sm:py-20 text-center flex flex-col items-center"
                    style={{
                        backgroundColor: cardBackground,
                        border: `1px solid ${cardBorder}`,
                    }}
                >
                    <div
                        aria-hidden="true"
                        style={{
                            position: "absolute",
                            top: "-40%",
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: "420px",
                            height: "240px",
                            background: `radial-gradient(circle, ${accentColor}22 0%, transparent 70%)`,
                            pointerEvents: "none",
                        }}
                    />

                    <h2
                        id="page-cta-heading"
                        style={{
                            position: "relative",
                            color: headingColor,
                            fontFamily:
                                "'Bricolage Grotesque', system-ui, sans-serif",
                            fontSize: "clamp(1.85rem, 4vw, 3.25rem)",
                            fontWeight: 700,
                            lineHeight: 1.12,
                            letterSpacing: "-0.03em",
                            margin: "0 0 32px 0",
                            maxWidth: "24ch",
                            ...headingFont,
                        }}
                    >
                        {heading}
                    </h2>

                    <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                        <a
                            href={primaryHref}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2"
                            style={{
                                backgroundColor: headingColor,
                                color: "#0B0B0B",
                                outlineColor: accentColor,
                            }}
                        >
                            <span>{primaryLabel}</span>
                            <svg
                                aria-hidden="true"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                            </svg>
                        </a>

                        <a
                            href={secondaryHref}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2"
                            style={{
                                backgroundColor: "#1C1C1C",
                                color: headingColor,
                                border: `1px solid ${cardBorder}`,
                                outlineColor: accentColor,
                            }}
                        >
                            <span>{secondaryLabel}</span>
                            <svg
                                aria-hidden="true"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="7" y1="17" x2="17" y2="7" />
                                <polyline points="7 7 17 7 17 17" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

addPropertyControls(PageCTA, {
    heading: {
        type: ControlType.String,
        title: "Heading",
        defaultValue: "Want to see these skills in action?",
    },
    primaryLabel: {
        type: ControlType.String,
        title: "Primary Button",
        defaultValue: "View my work",
    },
    primaryHref: {
        type: ControlType.String,
        title: "Primary Link",
        defaultValue: "/works",
    },
    secondaryLabel: {
        type: ControlType.String,
        title: "Secondary Button",
        defaultValue: "Get in touch",
    },
    secondaryHref: {
        type: ControlType.String,
        title: "Secondary Link",
        defaultValue: "/contact",
    },
    headingColor: {
        type: ControlType.Color,
        title: "Heading Color",
        defaultValue: "#F0E9F0",
    },
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: "#E5A4AF",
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
            lineHeight: "1.12em",
            letterSpacing: "-0.03em",
            fontWeight: 700,
            textAlign: "center",
        },
    },
})

