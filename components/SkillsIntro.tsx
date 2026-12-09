"use client"

import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface SkillsIntroProps {
    eyebrow?: string
    heading?: string
    paragraph?: string
    accentColor?: string
    headingColor?: string
    bodyColor?: string
    headingFont?: React.CSSProperties
    bodyFont?: React.CSSProperties
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function SkillsIntro(props: SkillsIntroProps) {
    const {
        eyebrow = "Skills",
        heading = "What I bring to a team",
        paragraph = "I work across the whole product, from the first sketch to the deployed app. Here is what I do and the tools I use to do it.",
        accentColor = "#E5A4AF",
        headingColor = "#F0E9F0",
        bodyColor = "#A09F9C",
        headingFont,
        bodyFont,
        style,
    } = props

    return (
        <section
            aria-labelledby="skills-intro-heading"
            style={{
                width: "100%",
                ...style,
            }}
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-12 pb-16">
                <div className="max-w-3xl">
                    <div className="flex items-center gap-2 mb-4">
                        <span
                            className="text-xs font-mono-code uppercase tracking-wider"
                            style={{ color: accentColor }}
                        >
                            {eyebrow}
                        </span>
                    </div>

                    <h1
                        id="skills-intro-heading"
                        style={{
                            color: headingColor,
                            fontFamily:
                                "'Bricolage Grotesque', system-ui, sans-serif",
                            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                            fontWeight: 700,
                            lineHeight: 1.05,
                            letterSpacing: "-0.03em",
                            margin: "0 0 24px 0",
                            ...headingFont,
                        }}
                    >
                        {heading}
                    </h1>

                    <p
                        style={{
                            color: bodyColor,
                            fontFamily:
                                "'Bricolage Grotesque', system-ui, sans-serif",
                            fontSize: "clamp(1.05rem, 1.5vw, 1.25rem)",
                            fontWeight: 400,
                            lineHeight: 1.65,
                            margin: 0,
                            maxWidth: "62ch",
                            ...bodyFont,
                        }}
                    >
                        {paragraph}
                    </p>
                </div>
            </div>
        </section>
    )
}

addPropertyControls(SkillsIntro, {
    eyebrow: {
        type: ControlType.String,
        title: "Eyebrow",
        defaultValue: "Skills",
    },
    heading: {
        type: ControlType.String,
        title: "Heading",
        defaultValue: "What I bring to a team",
    },
    paragraph: {
        type: ControlType.String,
        title: "Paragraph",
        displayTextArea: true,
        defaultValue:
            "I work across the whole product, from the first sketch to the deployed app. Here is what I do and the tools I use to do it.",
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
    headingFont: {
        type: ControlType.Font,
        title: "Heading Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: {
            fontSize: "64px",
            lineHeight: "1.05em",
            letterSpacing: "-0.03em",
            fontWeight: 700,
            textAlign: "left",
        },
    },
    bodyFont: {
        type: ControlType.Font,
        title: "Body Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: {
            fontSize: "18px",
            lineHeight: "1.65em",
            letterSpacing: "0em",
            fontWeight: 400,
            textAlign: "left",
        },
    },
})

