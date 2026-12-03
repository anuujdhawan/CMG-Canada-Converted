/**
 * Live Google Business Profile reviews for the homepage.
 *
 * The API key is read from the server environment only. It is never returned
 * to the browser and is never prefixed with NEXT_PUBLIC_. A failed or
 * unconfigured request returns an error; the client keeps its static quotes.
 */
const PLACE_ID = "ChIJyyJBbJo9K4gR4YPrekLKLSw";
const FIELD_MASK = "reviews,rating,userRatingCount";
const ENDPOINT = `https://places.googleapis.com/v1/places/${PLACE_ID}`;

export const revalidate = 86_400;

export async function GET() {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    return Response.json(
      { error: "Google Places API is not configured." },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(ENDPOINT, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": FIELD_MASK,
      },
      next: { revalidate: 86_400 },
    });

    if (!response.ok) {
      return Response.json(
        { error: "Google Places API is temporarily unavailable." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reviews = Array.isArray(data.reviews)
      ? data.reviews
          .map((review) => ({
            quote: review?.text?.text || "",
            name: review?.authorAttribution?.displayName || "Google reviewer",
            rating: review?.rating ?? null,
            time: review?.relativePublishTimeDescription || "",
          }))
          .filter((review) => review.quote)
      : [];

    return Response.json({
      reviews,
      rating: data.rating ?? null,
      userRatingCount: data.userRatingCount ?? null,
      fetchedAt: new Date().toISOString(),
    });
  } catch {
    return Response.json(
      { error: "Google Places API is temporarily unavailable." },
      { status: 502 }
    );
  }
}
