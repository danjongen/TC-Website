"use client"

import Image from "next/image"
import { useState } from "react"

import type { RoadCaseFilm } from "./films"

type VimeoFilmProps = {
  film: RoadCaseFilm
  priority?: boolean
  sizes: string
}

export function VimeoFilm({ film, priority = false, sizes }: VimeoFilmProps) {
  const [playing, setPlaying] = useState(false)

  return (
    <figure className="min-w-0">
      <div className="relative aspect-video overflow-hidden border border-zinc-800 bg-zinc-950">
        {playing ? (
          <iframe
            src={film.embedUrl}
            title={film.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D26A] focus-visible:ring-inset"
            aria-label={`Play ${film.title}, ${film.duration}`}
          >
            <Image
              src={film.poster}
              alt=""
              fill
              priority={priority}
              sizes={sizes}
              className="object-cover"
            />
            <span className="absolute right-3 top-3 bg-black/80 px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white md:right-4 md:top-4">
              {film.duration}
            </span>
            <span
              className="absolute inset-y-0 right-0 flex w-[58%] items-center justify-center"
              aria-hidden="true"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#00D26A] text-black shadow-[0_0_0_8px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-expo group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:h-16 md:w-16">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current md:h-7 md:w-7">
                  <path d="M8 5.14v13.72L19.12 12 8 5.14z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <p className="text-base font-semibold leading-snug tracking-[-0.02em] text-white md:text-lg">
          {film.title}
        </p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
          {film.duration} · Click to play
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{film.summary}</p>
      </figcaption>
    </figure>
  )
}
