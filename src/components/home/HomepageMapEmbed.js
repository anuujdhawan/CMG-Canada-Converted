import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";

/**
 * Live Google map of the Brampton office.
 *
 * This is the URL from Google Maps -> Share -> Embed a map. It is a public
 * embed token, not a credential, so it needs no API key and no billing.
 * The Maps Embed API would need to be enabled on the Google Cloud project;
 * this route does not.
 *
 * The previous photo-based map card is kept in HomepageOffice.js as a
 * commented-out block so it can be restored without rewriting it.
 */
const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2882.0617385617134!2d-79.7393151!3d43.7508147!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b3d9a6c4122cb%3A0x2c2dca427aeb83e1!2sCommonwealth%20Migration%20Group!5e0!3m2!1sen!2sca!4v1796291393104!5m2!1sen!2sca";

const { latitude, longitude } = site.address.coordinates;

export default function HomepageMapEmbed() {
  return (
    <div className="cmg-map-embed reveal" style={{ "--delay": "70ms" }}>
      <iframe
        className="cmg-map-embed__frame"
        src={MAP_EMBED_SRC}
        title="Google map showing Commonwealth Migration Group at 2250 Bovaird Drive East, Brampton"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="cmg-map-embed__foot">
        <p className="cmg-map-embed__coords">
          {latitude.toFixed(4)}, {longitude.toFixed(4)}
        </p>
        <a
          href={site.address.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cmg-map-embed__cta"
        >
          <span>Open in Google Maps</span>
          <ArrowUpRight width={16} height={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
