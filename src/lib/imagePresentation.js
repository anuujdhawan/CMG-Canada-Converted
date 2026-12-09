const FOCAL_POSITIONS = {
  "businessman.webp": "center 14%",
  "businesswoman.webp": "center 18%",
  "canada-immigration-levels-plan-2027-2029-flag-skyline.webp": "left center",
  "canada-status-restoration-application-documents.webp": "center 0%",
  "city-skyline.webp": "center 24%",
  "city-street.webp": "center 24%",
  "couple.webp": "center 44%",
  "engineer.webp": "center 34%",
  "how-to-choose-immigration-consultant-brampton-canadian-office.webp": "center 0%",
  "spouse-open-work-permit-brampton-2026-landscape.webp": "center 24%",
  "toronto-skyline.webp": "center 25%",
};

export function getImageObjectPosition(src = "") {
  const fileName = src.split("/").pop()?.toLowerCase();
  return FOCAL_POSITIONS[fileName] || "center center";
}

