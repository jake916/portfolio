"use client"

import * as React from "react"
import { useState, useEffect, useSyncExternalStore } from "react"
import { addPropertyControls, ControlType } from "framer"

interface SkillItem {
    title: string
    body: string
    prefix?: string
}

interface HeroSkillsProps {
    prefix?: string
    items?: SkillItem[]
    typeSpeed?: number
    deleteSpeed?: number
    holdTime?: number
    headlineFont?: React.CSSProperties
    headlineColor?: string
    accentColor?: string
    bodyFont?: React.CSSProperties
    bodyColor?: string
    bodyMaxWidth?: number
    gap?: number
    style?: React.CSSProperties
}

export const DEFAULT_ITEMS: SkillItem[] = [
    {
        title: "Fullstack Developer",
        body: "I build complete web products, from the database and APIs to the interface people actually use. Next.js, TypeScript, and Supabase are my daily tools, and I care about payments, authentication, and architecture that holds up in production.",
    },
    {
        title: "Builder of AI-powered Products",
        body: "I work with AI every day: learning it, building products with it, and building products for it. From LLM features and vector search to AI-assisted development, I turn it into working software.",
    },
    {
        title: "UI/UX Designer",
        body: "I design interfaces that are clear before they are clever. I start from how people think and move through a product, then shape the layouts, flows, and details to match.",
    },
    {
        title: "WordPress Developer",
        body: "I build WordPress sites that load fast, look sharp, and are easy for clients to manage on their own. Clean structure and solid performance come first.",
    },
    {
        title: "Graphic Designer",
        body: "I design graphics and brand visuals that stay consistent and communicate clearly, from social content to presentations and brand guidelines.",
    },
    {
        title: "Videographer and Photographer",
        body: "I shoot and edit video and photography that tells a story. That eye for composition carries over into the products I design and build.",
    },
    {
        title: "Keji-Ayodeji Eniibukun",
        body: "",
        prefix: "I'm",
    },
]

type Phase = "typing" | "deleting"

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

function subscribeVisibility(callback: () => void) {
    if (typeof document === "undefined") {
        return () => {}
    }
    document.addEventListener("visibilitychange", callback)
    return () => document.removeEventListener("visibilitychange", callback)
}

function getVisibilitySnapshot() {
    if (typeof document === "undefined") return true
    return document.visibilityState === "visible"
}

function getVisibilityServerSnapshot() {
    return true
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function HeroSkills(props: HeroSkillsProps) {
    const {
        prefix = "I'm a",
        items = DEFAULT_ITEMS,
        typeSpeed = 70,
        deleteSpeed = 40,
        holdTime = 1800,
        headlineFont,
        headlineColor = "#FFFFFF",
        accentColor = "#FFFFFF",
        bodyFont,
        bodyColor = "#DEDDD9",
        bodyMaxWidth = 560,
        gap = 24,
        style,
    } = props

    const safeItems = items && items.length > 0 ? items : DEFAULT_ITEMS

    const [activeIndex, setActiveIndex] = useState<number>(0)
    const [charCount, setCharCount] = useState<number>(0)
    const [phase, setPhase] = useState<Phase>("typing")

    const reducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )

    const isTabVisible = useSyncExternalStore(
        subscribeVisibility,
        getVisibilitySnapshot,
        getVisibilityServerSnapshot
    )

    const currentIndex = activeIndex % safeItems.length
    const currentItem = safeItems[currentIndex]
    const targetLength = currentItem.title.length

    // Main state machine for typing, holding, and deleting
    useEffect(() => {
        if (!isTabVisible) return

        // Reduced motion: swap skill on a timer without character typing
        if (reducedMotion) {
            const timer = window.setTimeout(() => {
                setActiveIndex((prev: number) => (prev + 1) % safeItems.length)
            }, Math.max(holdTime, 3000))
            return () => window.clearTimeout(timer)
        }

        let delay = typeSpeed
        if (phase === "typing" && charCount >= targetLength) {
            delay = holdTime
        } else if (phase === "deleting") {
            delay = deleteSpeed
        }

        const timer = window.setTimeout(() => {
            if (phase === "typing") {
                if (charCount < targetLength) {
                    setCharCount((prev: number) => prev + 1)
                } else {
                    setPhase("deleting")
                }
            } else {
                if (charCount > 1) {
                    setCharCount((prev: number) => prev - 1)
                } else {
                    setCharCount(0)
                    setActiveIndex(
                        (prev: number) => (prev + 1) % safeItems.length
                    )
                    setPhase("typing")
                }
            }
        }, Math.max(16, delay))

        return () => window.clearTimeout(timer)
    }, [
        phase,
        charCount,
        targetLength,
        safeItems.length,
        typeSpeed,
        deleteSpeed,
        holdTime,
        reducedMotion,
        isTabVisible,
    ])

    const displayedSkill = reducedMotion
        ? currentItem.title
        : currentItem.title.slice(0, charCount)

    const isHolding = phase === "typing" && charCount >= targetLength
    const isBodyVisible = reducedMotion ? true : phase !== "deleting"

    const getPrefixForItem = (item: SkillItem) => {
        if (item.prefix !== undefined && item.prefix !== "") {
            return item.prefix
        }
        if (item.title.toLowerCase().includes("keji-ayodeji")) {
            return prefix.replace(/\s+a$/i, "")
        }
        return prefix
    }

    const currentPrefix = getPrefixForItem(currentItem)

    const accessibleLabel = `${prefix} ${safeItems
        .map((item: SkillItem) => item.title)
        .join(", ")}.`

    return (
        <div
            role="region"
            aria-label={accessibleLabel}
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                width: "100%",
                gap: `${gap}px`,
                ...style,
            }}
        >
            <style>{`
                @keyframes heroSkillsCaretBlink {
                    0%, 49% { opacity: 1; }
                    50%, 100% { opacity: 0; }
                }
            `}</style>

            {/* Headline Grid Stack: reserves height of the tallest wrapped headline */}
            <div
                aria-hidden="true"
                style={{
                    display: "grid",
                    width: "100%",
                    placeItems: "center",
                }}
            >
                {safeItems.map((item: SkillItem, idx: number) => (
                    <h1
                        key={`ghost-title-${idx}`}
                        style={{
                            gridArea: "1 / 1",
                            visibility: "hidden",
                            pointerEvents: "none",
                            userSelect: "none",
                            margin: 0,
                            padding: 0,
                            width: "100%",
                            color: headlineColor,
                            fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                            fontSize: "clamp(2.25rem, 6vw, 5.25rem)",
                            fontWeight: 400,
                            lineHeight: 1.08,
                            letterSpacing: "-0.03em",
                            overflowWrap: "break-word",
                            ...headlineFont,
                        }}
                    >
                        <span style={{ fontWeight: 400 }}>
                            {getPrefixForItem(item)}{" "}
                        </span>
                        <span style={{ fontWeight: 700 }}>{item.title}</span>
                        <span
                            style={{
                                display: "inline-block",
                                width: "0.08em",
                                marginLeft: "0.08em",
                            }}
                        />
                    </h1>
                ))}

                {/* Visible Animated Headline */}
                <h1
                    style={{
                        gridArea: "1 / 1",
                        margin: 0,
                        padding: 0,
                        width: "100%",
                        color: headlineColor,
                        fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                        fontSize: "clamp(2.25rem, 6vw, 5.25rem)",
                        fontWeight: 400,
                        lineHeight: 1.08,
                        letterSpacing: "-0.03em",
                        overflowWrap: "break-word",
                        ...headlineFont,
                    }}
                >
                    <span style={{ fontWeight: 400 }}>{currentPrefix} </span>
                    <span
                        style={{
                            color: accentColor,
                            fontWeight: 700,
                        }}
                    >
                        {displayedSkill}
                    </span>
                    {!reducedMotion && (
                        <span
                            style={{
                                display: "inline-block",
                                width: "0.07em",
                                height: "0.88em",
                                marginLeft: "0.08em",
                                verticalAlign: "-0.08em",
                                backgroundColor: accentColor,
                                borderRadius: "2px",
                                animation: isHolding
                                    ? "heroSkillsCaretBlink 1s steps(1) infinite"
                                    : "none",
                            }}
                        />
                    )}
                </h1>
            </div>

            {/* Body Grid Stack: reserves height of the tallest paragraph */}
            <div
                aria-hidden="true"
                style={{
                    display: "grid",
                    width: "100%",
                    maxWidth: `min(100%, ${bodyMaxWidth}px, 66ch)`,
                    placeItems: "start center",
                }}
            >
                {safeItems.map((item: SkillItem, idx: number) => {
                    const isCurrent = idx === currentIndex
                    const showCurrent = isCurrent && isBodyVisible

                    return (
                        <p
                            key={`body-${idx}`}
                            aria-hidden={!showCurrent}
                            style={{
                                gridArea: "1 / 1",
                                margin: 0,
                                padding: 0,
                                width: "100%",
                                color: bodyColor,
                                fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
                                fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
                                fontWeight: 400,
                                lineHeight: 1.65,
                                visibility: isCurrent ? "visible" : "hidden",
                                opacity: showCurrent ? 1 : 0,
                                transition: reducedMotion
                                    ? "opacity 300ms ease"
                                    : showCurrent
                                      ? "opacity 400ms ease-out"
                                      : "opacity 250ms ease-in",
                                pointerEvents: showCurrent ? "auto" : "none",
                                ...bodyFont,
                            }}
                        >
                            {item.body}
                        </p>
                    )
                })}
            </div>
        </div>
    )
}

addPropertyControls(HeroSkills, {
    prefix: {
        type: ControlType.String,
        title: "Prefix",
        defaultValue: "I'm a",
    },
    items: {
        type: ControlType.Array,
        title: "Skills",
        defaultValue: DEFAULT_ITEMS,
        control: {
            type: ControlType.Object,
            controls: {
                title: {
                    type: ControlType.String,
                    title: "Skill Title",
                    defaultValue: "fullstack developer",
                },
                body: {
                    type: ControlType.String,
                    title: "Description",
                    displayTextArea: true,
                    defaultValue:
                        "I build complete web products, from the database and APIs to the interface people actually use.",
                },
            },
        },
    },
    typeSpeed: {
        type: ControlType.Number,
        title: "Type Speed",
        defaultValue: 70,
        min: 16,
        max: 300,
        step: 5,
        unit: "ms",
    },
    deleteSpeed: {
        type: ControlType.Number,
        title: "Delete Speed",
        defaultValue: 40,
        min: 16,
        max: 300,
        step: 5,
        unit: "ms",
    },
    holdTime: {
        type: ControlType.Number,
        title: "Hold Time",
        defaultValue: 1800,
        min: 200,
        max: 10000,
        step: 100,
        unit: "ms",
    },
    headlineFont: {
        type: ControlType.Font,
        title: "Headline Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: {
            fontSize: "56px",
            lineHeight: "1.08em",
            letterSpacing: "-0.03em",
            fontWeight: 400,
            textAlign: "center",
        },
    },
    headlineColor: {
        type: ControlType.Color,
        title: "Headline Color",
        defaultValue: "#FFFFFF",
    },
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: "#FFFFFF",
    },
    bodyFont: {
        type: ControlType.Font,
        title: "Body Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: {
            fontSize: "17px",
            lineHeight: "1.65em",
            letterSpacing: "0em",
            fontWeight: 400,
            textAlign: "center",
        },
    },
    bodyColor: {
        type: ControlType.Color,
        title: "Body Color",
        defaultValue: "#DEDDD9",
    },
    bodyMaxWidth: {
        type: ControlType.Number,
        title: "Body Width",
        defaultValue: 560,
        min: 280,
        max: 1000,
        step: 10,
        unit: "px",
    },
    gap: {
        type: ControlType.Number,
        title: "Gap",
        defaultValue: 24,
        min: 0,
        max: 120,
        step: 4,
        unit: "px",
    },
})
