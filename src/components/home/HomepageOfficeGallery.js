import Image from "next/image";
import styles from "./HomepageOfficeGallery.module.css";

const photos = [
  {
    file: "reception.webp",
    alt: "Reception desk and waiting area inside the Commonwealth Migration Group office",
    label: "A warm welcome",
    eyebrow: "RECEPTION",
  },
  {
    file: "building-front.webp",
    alt: "Office building at 2250 Bovaird Drive East in Brampton, marked with the street number 2250",
    label: "Find us at 2250",
    eyebrow: "BRAMPTON · ONTARIO",
  },
  {
    file: "client-lounge.webp",
    alt: "Reception and client seating area inside the Brampton office",
    label: "A comfortable place to talk",
    eyebrow: "CLIENT LOUNGE",
  },
  {
    file: "building-wide.webp",
    alt: "Wide view of the office building at 2250 Bovaird Drive East in Brampton",
    label: "A view from Bovaird Drive",
    eyebrow: "OUR LOCATION",
  },
  {
    file: "credentials-wall.webp",
    alt: "Three framed professional certificates displayed on the office wall",
    label: "Credentials on display",
    eyebrow: "OUR STANDARDS",
  },
  {
    file: "credentials-closeup.webp",
    alt: "Close view of framed professional credentials displayed in the office",
    label: "Professional credentials",
    eyebrow: "REGULATED GUIDANCE",
  },
];

export default function HomepageOfficeGallery() {
  return (
    <div className={`${styles.officeStory} reveal`} aria-labelledby="homepage-office-gallery-title">
      <div className={styles.storyHeader}>
        <div>
          <p className={styles.eyebrow}>Inside our office</p>
          <h3 id="homepage-office-gallery-title">A warm welcome in Brampton</h3>
        </div>
        <p className={styles.lead}>
          Take a look around the space where we meet with clients, share guidance and plan the next step together.
        </p>
      </div>

      <div className={styles.gallery} role="group" aria-label="Photos of the Commonwealth Migration Group Brampton office">
        {photos.map(({ file, alt, label, eyebrow }, index) => {
          const featured = index < 2;
          return (
            <figure className={`${styles.photo} ${featured ? styles.featured : ""}`} key={file}>
              <Image
                src={`/images/locations/brampton/home-gallery/${file}`}
                alt={alt}
                fill
                sizes={featured
                  ? "(max-width: 620px) 100vw, (max-width: 880px) 50vw, (max-width: 1040px) 33vw, 50vw"
                  : "(max-width: 620px) 50vw, (max-width: 880px) 50vw, (max-width: 1040px) 33vw, 25vw"}
                className={styles.photoImage}
              />
              <span className={styles.photoNumber} aria-hidden="true">0{index + 1}</span>
              <figcaption className={styles.caption}>
                <span className={styles.captionEyebrow}>{eyebrow}</span>
                <strong>{label}</strong>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
