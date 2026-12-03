"use client"

import * as React from "react"

/**
 * Liste dont les cartes (classe .spot) reçoivent la position du pointeur
 * dans --mx / --my : le halo CSS suit la souris. Une seule écoute pour toute la liste.
 */
export function SpotlightGrid({
  as: Tag = "ul",
  className,
  children,
}: {
  as?: "ul" | "ol"
  className?: string
  children: React.ReactNode
}) {
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return
    const card = (e.target as HTMLElement).closest<HTMLElement>(".spot")
    if (!card || !e.currentTarget.contains(card)) return
    const r = card.getBoundingClientRect()
    card.style.setProperty("--mx", `${e.clientX - r.left}px`)
    card.style.setProperty("--my", `${e.clientY - r.top}px`)
  }

  return (
    <Tag className={className} onPointerMove={onPointerMove}>
      {children}
    </Tag>
  )
}
