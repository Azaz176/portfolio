import { Instrument_Serif } from "next/font/google";

// Display accent for the home headline only. Imported from the home route (not the root layout)
// so case-study pages don't preload a font they never use.
export const displaySerif = Instrument_Serif({
  variable: "--font-display-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});
