import { Newsreader } from "next/font/google";

/** Article serif. Applied only where `.prose` is used, so other pages don't download it. */
export const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});
