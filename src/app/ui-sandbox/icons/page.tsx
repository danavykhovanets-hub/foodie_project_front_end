"use client";

import { useState } from "react";
import { notFound } from "next/navigation";

// Список усіх іконок зі спрайта
const SPRITE_ICONS = [
    { id: "icon-arrow-left", width: 18, height: 18 },
    { id: "icon-arrow-up-right-16", width: 16, height: 16 },
    { id: "icon-arrow-up-right-18", width: 18, height: 18 },
    { id: "icon-check", width: 10, height: 8 },
    { id: "icon-chevron-down", width: 18, height: 18 },
    { id: "icon-close", width: 28, height: 28 },
    { id: "icon-eye", width: 20, height: 20 },
    { id: "icon-eye-off", width: 20, height: 20 },
    { id: "icon-facebook", width: 20, height: 20 },
    { id: "icon-heart-16", width: 16, height: 16 },
    { id: "icon-heart-18", width: 18, height: 18 },
    { id: "icon-ingredient-add", width: 22, height: 22 },
    { id: "icon-ingredient-remove", width: 16, height: 16 },
    { id: "icon-instagram", width: 20, height: 20 },
    { id: "icon-menu", width: 28, height: 28 },
    { id: "icon-minus", width: 24, height: 24 },
    { id: "icon-plus-16", width: 16, height: 16 },
    { id: "icon-plus-20", width: 20, height: 20 },
    { id: "icon-quote", width: 59, height: 48 },
    { id: "icon-trash-16", width: 16, height: 16 },
    { id: "icon-trash-18", width: 18, height: 18 },
    { id: "icon-upload", width: 50, height: 50 },
    { id: "icon-youtube", width: 20, height: 20 },
] as const;

export default function IconsSandboxPage() {
    if (process.env.NODE_ENV === "production") {
        notFound();
    }

    const [hoveredIconId, setHoveredIconId] = useState<string | null>(null);

    return (
        <main
            style={{
                padding: "40px",
                display: "grid",
                gap: "24px",
                maxWidth: "960px",
            }}
        >
            <h1>Перевірка SVG-спрайта</h1>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fill, minmax(150px, 1fr))",
                    gap: "8px",
                }}
            >
                {SPRITE_ICONS.map(({ id, width, height }) => {
                    const isHovered = hoveredIconId === id;

                    return (
                        <div
                            key={id}
                            onMouseEnter={() => setHoveredIconId(id)}
                            onMouseLeave={() => setHoveredIconId(null)}
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "8px",
                                minHeight: "96px",
                                padding: "16px",
                                border: `1px solid ${isHovered ? "#2563eb" : "#e5e7eb"}`,
                                borderRadius: "8px",
                                color: isHovered ? "#2563eb" : "#111827",
                                transition:
                                    "color 0.2s ease, border-color 0.2s ease",
                            }}
                        >
                            <svg
                                width={width}
                                height={height}
                                aria-hidden="true"
                                style={{
                                    display: "block",
                                    flexShrink: 0,
                                    color: "inherit",
                                }}
                            >
                                <use href={`/assets/sprite.svg#${id}`} />
                            </svg>
                            <span
                                style={{
                                    fontSize: "12px",
                                    wordBreak: "break-all",
                                    textAlign: "center",
                                }}
                            >
                                {id}
                            </span>
                        </div>
                    );
                })}
            </div>
        </main>
    );
}
