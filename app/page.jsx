import ChapterExplorer from "./explore/chapter-explorer";
import "./explore/explore.css";

export const metadata = {
  title: "Cultre Boat | Design, PR, and Social",
  description: "Explore Cultre Boat's work in design, PR, and social media.",
};

export default function HomePage() {
  return <ChapterExplorer indexHref="/" showFooter={false} />;
}
