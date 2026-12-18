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
    photo: "/images/story-ayush-tomar.jpg",
    photoPosition: "object-[50%_28%]",
  },
  {
    name: "Ankit Dhaka",
    board: "11 SSB",
    entry: "CDS OTA 1 2026",
    photo: "/images/story-ankit-dhaka.jpg",
    photoPosition: "object-top",
  },
  {
    name: "Gaurav Sharma",
    board: "32 SSB",
    entry: "Indian Army Service Entry",
    photo: "/images/story-gaurav-sharma.webp",
    photoPosition: "object-[26%_22%]",
  },
  {
    name: "Ritesh Dhiman",
    entry: "Aeronautical Engineering",
    photo: "/images/story-ritesh-dhiman.webp",
    photoPosition: "object-[52%_36%]",
  },
  {
    name: "Aditya Kumar",
    entry: "Selection Centre East",
    photo: "/images/story-aditya-kumar.webp",
    photoPosition: "object-[50%_46%]",
  },
  {
    name: "Priyanshu Sinha",
    board: "4 AFSB",
    entry: "AFCAT Entry",
    photo: "/images/story-priyanshu-sinha.webp",
    photoPosition: "object-[50%_65%]",
  },
  {
    name: "Narotam Tomar",
    entry: "Recommended",
    photo: "/images/story-narotam-tomar.webp",
    photoPosition: "object-[60%_44%]",
  },
];
