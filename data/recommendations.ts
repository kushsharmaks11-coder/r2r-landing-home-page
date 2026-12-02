export type RecommendationTickerItem = {
  name: string;
  board?: string;
  entry: string;
};

/**
 * TODO: OWNER CONTENT — add verified recommended candidates as more results are published.
 * Seeded only with verified journeys from r2rssb.com.
 */
export const RECOMMENDATIONS_TICKER: RecommendationTickerItem[] = [
  { name: "Ayush Tomar", board: "31 SSB", entry: "CDS 1 2026 (OTA)" },
  { name: "Ankit Dhaka", board: "11 SSB", entry: "CDS OTA 1 2026" },
  { name: "Gaurav Sharma", board: "32 SSB", entry: "Indian Army Service Entry" },
  { name: "Nitu", entry: "7th Attempt" },
  { name: "Abhishek", entry: "AFCAT 2 2025" },
  { name: "Karan", entry: "CDS OTA · 7th Attempt" },
  { name: "Yash Tanwar", entry: "Coast Guard" },
];
