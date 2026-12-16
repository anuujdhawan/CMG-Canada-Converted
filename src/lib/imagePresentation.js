const FOCAL_POSITIONS = {
  "brampton-immigration-consultant-checklist-canadian-flag.webp": "center top",
  "businessman.webp": "center 14%",
  "businesswoman.webp": "center 18%",
  "canada-immigration-levels-plan-2027-2029-flag-parliament-hill.webp": "center 20%",
  "canada-status-restoration-application-documents.webp": "center 0%",
  "city-skyline.webp": "center 24%",
  "city-street.webp": "center 24%",
  "couple.webp": "center 44%",
  "engineer.webp": "center 34%",
  "move-to-canada-from-uk-nurses-doctors-trades.jpg": "center 4%",
  "spouse-open-work-permit-brampton-2026-landscape.webp": "center 24%",
  "toronto-skyline.webp": "center 25%",
};

export function getImageObjectPosition(src = "") {
  const fileName = src.split("/").pop()?.toLowerCase();
  return FOCAL_POSITIONS[fileName] || "center center";
}

