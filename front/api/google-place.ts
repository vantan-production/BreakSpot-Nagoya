export type GooglePlace = {
  name: string | null;
  address: string | null;
  phone_number: string | null;
  opening_hours: string[];
  rating: number | null;
  rating_count: number | null;
  business_status: string | null;
  maps_url: string | null;
  photo: {
    url: string;
    authors: { name: string | null; url: string | null }[];
    maps_url: string | null;
  } | null;
};

// Google の店舗情報を取得する。取得できないときや、1日の上限を超えたときは null
export async function fetchGooglePlace(
  shopId: number,
  language: string
): Promise<GooglePlace | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/shop/${shopId}/google?lang=${language}`
    );
    if (!response.ok) return null;
    const result = await response.json();
    return result.data ?? null;
  } catch {
    return null;
  }
}
