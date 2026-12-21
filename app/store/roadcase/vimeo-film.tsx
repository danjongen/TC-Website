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
              className="object-cover transition-transform duration-600 ease-expo group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10"
              aria-hidden="true"
            />
            <span className="absolute right-4 top-4 bg-black/80 px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white md:right-5 md:top-5">
              {film.duration}
            </span>
            <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00D26A] text-black shadow-[0_0_0_8px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-expo group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:h-20 md:w-20">
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current md:h-8 md:w-8">
                  <path d="M8 5.14v13.72L19.12 12 8 5.14z" />
                </svg>
              </span>
            </span>
            <span className="absolute inset-x-0 bottom-0 p-4 md:p-6">
              <span className="block max-w-[36ch] text-base font-semibold leading-snug tracking-[-0.02em] text-white md:text-lg">
                {film.title}
              </span>
              <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
                Play film
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-zinc-400">{film.summary}</figcaption>
    </figure>
  )
}
