export type RecommendationTickerItem = {
  name: string;
  board?: string;
  entry: string;
  photo?: string;
  photoPosition?: string;
};

/**
 * TODO: OWNER CONTENT — add verified recommended candidates as more results are published.
 * Seeded only with verified journeys and photos from r2rssb.com.
 */
export const RECOMMENDATIONS_TICKER: RecommendationTickerItem[] = [
  {
    name: "Ayush Tomar",
    board: "31 SSB",
    entry: "CDS 1 2026 (OTA)",
    photo: "/images/story-ayush-tomar-thumb.webp",
    photoPosition: "object-[50%_28%]",
  },
  {
    name: "Ankit Dhaka",
    board: "11 SSB",
    entry: "CDS OTA 1 2026",
    photo: "/images/story-ankit-dhaka-thumb.webp",
    photoPosition: "object-top",
  },
  {
    name: "Gaurav Sharma",
    board: "32 SSB",
    entry: "Indian Army Service Entry",
    photo: "/images/story-gaurav-sharma-thumb.webp",
    photoPosition: "object-[26%_22%]",
  },
  {
    name: "Ritesh Dhiman",
    entry: "Aeronautical Engineering",
    photo: "/images/story-ritesh-dhiman-thumb.webp",
    photoPosition: "object-[52%_36%]",
  },
  {
    name: "Aditya Kumar",
    entry: "Selection Centre East",
    photo: "/images/story-aditya-kumar-thumb.webp",
    photoPosition: "object-[50%_46%]",
  },
  {
    name: "Priyanshu Sinha",
    board: "4 AFSB",
    entry: "AFCAT Entry",
    photo: "/images/story-priyanshu-sinha-thumb.webp",
    photoPosition: "object-[50%_65%]",
  },
  {
    name: "Narotam Tomar",
    entry: "Recommended",
    photo: "/images/story-narotam-tomar-thumb.webp",
    photoPosition: "object-[60%_44%]",
  },
];
