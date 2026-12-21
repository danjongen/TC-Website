export type RoadCaseFilm = {
  id: string
  title: string
  duration: string
  isoDuration: string
  poster: string
  posterAlt: string
  embedUrl: string
  summary: string
}

export const ROADCASE_FILMS = {
  overview: {
    id: "1256646929",
    title: "RoadCase: one show, one list, everyone working from it",
    duration: "4:49",
    isoDuration: "PT4M49S",
    poster: "/images/roadcase/thumb-1256646929.jpg",
    posterAlt:
      "RoadCase overview film poster: a crew member scans a labelled road case on a truck deck with a phone.",
    embedUrl: "https://player.vimeo.com/video/1256646929?dnt=1&autoplay=1",
    summary:
      "The full tour load-out, from show setup and Excel imports through truck, container and air-pallet packing, printed labels and signs, live Zebra and phone scanning, wrong-truck and offline handling, customs and carnet paperwork, and unloading at the next venue.",
  },
  productionManager: {
    id: "1256676355",
    title: "RoadCase for the production manager: still your show",
    duration: "1:57",
    isoDuration: "PT1M57S",
    poster: "/images/roadcase/thumb-1256676355.jpg",
    posterAlt:
      "RoadCase production manager film poster: a production manager reviewing the show list on a laptop.",
    embedUrl: "https://player.vimeo.com/video/1256676355?dnt=1&autoplay=1",
    summary:
      "Keeping control over who can change what, spotting missing weights by department, handing truck planning to department heads, and live load-out scans with wrong-truck flags.",
  },
  headOfLighting: {
    id: "1256656741",
    title: "RoadCase for the head of lighting: your list, your trucks",
    duration: "1:52",
    isoDuration: "PT1M52S",
    poster: "/images/roadcase/thumb-1256656741.jpg",
    posterAlt:
      "RoadCase head of lighting film poster: a head of lighting working through the lighting case list on a laptop in the shop.",
    embedUrl: "https://player.vimeo.com/video/1256656741?dnt=1&autoplay=1",
    summary:
      "Importing 206 cases from Excel, fixing 19 missing weights in the shop, planning his own trucks, printing labels, watching load-out scans, and sending his truck.",
  },
} as const satisfies Record<string, RoadCaseFilm>
