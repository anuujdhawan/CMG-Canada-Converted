import Link from "next/link";
import { ArrowUpRight, Globe2 } from "lucide-react";
import { currentPagePath } from "@/config/pageRoutes";
import HomeSectionHeading from "./HomeSectionHeading";

const href = (path) => currentPagePath(path);

/** Only cities with a published location page. Adding a city here without a
 *  matching /locations/<slug> route would create a 404 from the homepage. */
const CITIES = [
  ["Toronto", "toronto"],
  ["Mississauga", "mississauga"],
  ["Vancouver", "vancouver"],
  ["Calgary", "calgary"],
  ["Edmonton", "edmonton"],
  ["Winnipeg", "winnipeg"],
  ["Ottawa", "ottawa"],
  ["Halifax", "halifax"],
];

export default function HomepageCanada() {
  return (
    <section
      className="section relative z-[1] py-[96px] max-[1120px]:py-[80px] max-[880px]:py-[70px] max-[620px]:py-14"
      id="across-canada"
      aria-labelledby="across-canada-title"
    >
      <div className="section-inner mx-auto w-[var(--container)]">
        <HomeSectionHeading
          eyebrow="Online, nationwide"
          title="Serving clients across Canada"
          lead="Book online from anywhere. The same licensed RCIC represents your file, at the same professional fee in every province."
        />

        <div className="cmg-city-wrap reveal">
          <span className="cmg-city-lead">
            <Globe2 width={17} height={17} className="text-[var(--primary)]" aria-hidden="true" />
            <span>Choose your city</span>
          </span>

          <ul className="m-0 flex list-none flex-wrap gap-[10px] p-0">
            {CITIES.map(([label, slug]) => (
              <li key={slug}>
                <Link href={href(`/locations/${slug}`)} className="cmg-city-chip">
                  <span>{label}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href={href("/locations")} className="cmg-city-chip cmg-city-chip--all">
                <span>All locations</span>
                <ArrowUpRight width={14} height={14} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
