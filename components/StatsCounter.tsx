"use client"

import * as React from "react"
import { useState, useEffect, useRef, useSyncExternalStore } from "react"
import { addPropertyControls, ControlType } from "framer"

interface StatItem {
    value: string
    label: string
}

interface StatsCounterProps {
    items?: StatItem[]
    duration?: number
    numberColor?: string
    suffixColor?: string
    labelColor?: string
    cardBackground?: string
    borderColor?: string
    numberFont?: React.CSSProperties
    labelFont?: React.CSSProperties
    style?: React.CSSProperties
}

const DEFAULT_STATS: StatItem[] = [
    { value: "9+", label: "Years in tech" },
    { value: "3", label: "Years building fullstack" },
    { value: "5+", label: "Products shipped" },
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

function parseStatValue(raw: string): { numberPart: number; suffixPart: string } {
    const trimmed = (raw || "").trim()
    const match = trimmed.match(/^(\d+)(.*)$/)
    if (!match) {
        return { numberPart: 0, suffixPart: trimmed }
    }
    return {
        numberPart: parseInt(match[1], 10),
        suffixPart: match[2] || "",
    }
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function StatsCounter(props: StatsCounterProps) {
    const {
        items = DEFAULT_STATS,
        duration = 1400,
        numberColor = "#F0E9F0",
        suffixColor = "#E5A4AF",
        labelColor = "#A09F9C",
        cardBackground = "#141414",
        borderColor = "#222222",
        numberFont,
        labelFont,
        style,
    } = props

    const safeItems = items && items.length > 0 ? items : DEFAULT_STATS
    const sectionRef = useRef<HTMLElement | null>(null)
    const hasAnimatedRef = useRef<boolean>(false)
    const [progress, setProgress] = useState<number>(0)

    const reducedMotion = useSyncExternalStore(
        subscribeReducedMotion,
        getReducedMotionSnapshot,
        getReducedMotionServerSnapshot
    )

    useEffect(() => {
        if (reducedMotion || hasAnimatedRef.current) return
        const node = sectionRef.current
        if (!node || typeof IntersectionObserver === "undefined") return

        let rafId = 0

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0]
                if (entry && entry.isIntersecting && !hasAnimatedRef.current) {
                    hasAnimatedRef.current = true
                    observer.disconnect()

                    const startTime = performance.now()
                    const totalDuration = Math.max(200, duration)

                    const tick = (now: number) => {
                        const elapsed = now - startTime
                        const linear = Math.min(1, elapsed / totalDuration)
                        // Ease-out cubic for smooth deceleration
                        const eased = 1 - Math.pow(1 - linear, 3)
                        setProgress(eased)

                        if (linear < 1) {
                            rafId = window.requestAnimationFrame(tick)
                        }
                    }

                    rafId = window.requestAnimationFrame(tick)
                }
            },
            { threshold: 0.25 }
        )

        observer.observe(node)

        return () => {
            observer.disconnect()
            if (rafId) {
                window.cancelAnimationFrame(rafId)
            }
        }
    }, [duration, reducedMotion])

    const effectiveProgress = reducedMotion ? 1 : progress

    return (
        <section
            ref={sectionRef}
            aria-label="Career statistics"
            className="pb-24 sm:pb-32 relative"
            style={{ width: "100%", ...style }}
        >
            <div className="max-w-5xl mx-auto px-6 sm:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                    {safeItems.map((item: StatItem, idx: number) => {
                        const { numberPart, suffixPart } = parseStatValue(
                            item.value
                        )
                        const currentDigit = Math.round(
                            numberPart * effectiveProgress
                        )

                        return (
                            <div
                                key={`${item.label}-${idx}`}
                                className="rounded-3xl p-8 sm:p-10 flex flex-col items-center justify-center text-center transition-colors duration-300"
                                style={{
                                    backgroundColor: cardBackground,
                                    border: `1px solid ${borderColor}`,
                                }}
                            >
                                <div
                                    aria-label={`${item.value} ${item.label}`}
                                    style={{
                                        color: numberColor,
                                        fontFamily:
                                            "'Bricolage Grotesque', system-ui, sans-serif",
                                        fontSize:
                                            "clamp(3rem, 5vw, 4.25rem)",
                                        fontWeight: 700,
                                        lineHeight: 1,
                                        letterSpacing: "-0.03em",
                                        marginBottom: "12px",
                                        fontVariantNumeric: "tabular-nums",
                                        ...numberFont,
                                    }}
                                >
                                    <span aria-hidden="true">
                                        {currentDigit}
                                    </span>
                                    {suffixPart && (
                                        <span
                                            aria-hidden="true"
                                            style={{ color: suffixColor }}
                                        >
                                            {suffixPart}
                                        </span>
                                    )}
                                </div>

                                <span
                                    style={{
                                        color: labelColor,
                                        fontFamily:
                                            "'Fragment Mono', monospace",
                                        fontSize: "0.75rem",
                                        fontWeight: 400,
                                        textTransform: "uppercase",
                                        letterSpacing: "0.08em",
                                        lineHeight: 1.4,
                                        ...labelFont,
                                    }}
                                >
                                    {item.label}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

addPropertyControls(StatsCounter, {
    items: {
        type: ControlType.Array,
        title: "Stats",
        defaultValue: DEFAULT_STATS,
        control: {
            type: ControlType.Object,
            controls: {
                value: {
                    type: ControlType.String,
                    title: "Number",
                    defaultValue: "9+",
                },
                label: {
                    type: ControlType.String,
                    title: "Label",
                    defaultValue: "Years in tech",
                },
            },
        },
    },
    duration: {
        type: ControlType.Number,
        title: "Duration",
        defaultValue: 1400,
        min: 300,
        max: 5000,
        step: 100,
        unit: "ms",
    },
    numberColor: {
        type: ControlType.Color,
        title: "Number Color",
        defaultValue: "#F0E9F0",
    },
    suffixColor: {
        type: ControlType.Color,
        title: "Plus Color",
        defaultValue: "#E5A4AF",
    },
    labelColor: {
        type: ControlType.Color,
        title: "Label Color",
        defaultValue: "#A09F9C",
    },
    cardBackground: {
        type: ControlType.Color,
        title: "Card Fill",
        defaultValue: "#141414",
    },
    borderColor: {
        type: ControlType.Color,
        title: "Border Color",
        defaultValue: "#222222",
    },
    numberFont: {
        type: ControlType.Font,
        title: "Number Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: {
            fontSize: "64px",
            lineHeight: "1em",
            letterSpacing: "-0.03em",
            fontWeight: 700,
            textAlign: "center",
        },
    },
    labelFont: {
        type: ControlType.Font,
        title: "Label Font",
        controls: "extended",
        defaultFontType: "monospace",
        defaultValue: {
            fontSize: "12px",
            lineHeight: "1.4em",
            letterSpacing: "0.08em",
            fontWeight: 400,
            textAlign: "center",
        },
    },
})

