import { getPnpDrawHighlights } from "@/lib/pnpDraws";
import HeroProofCardCarouselClient from "./HeroProofCardCarouselClient";

export default function HeroProofCardCarousel(props) {
  const initialPnpDraws = getPnpDrawHighlights();
  return <HeroProofCardCarouselClient {...props} initialPnpDraws={initialPnpDraws} />;
}
