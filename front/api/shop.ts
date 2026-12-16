// 営業時間の1区切り。休憩のある日は同じ曜日に2件以上あり、1件もない曜日は定休日
export type ShopHour = {
  day_of_week: number; // 0=日曜 〜 6=土曜
  weeks: number[] | null; // その月の何回目の曜日に営業するか。毎週なら null
  opens_at: string;
  closes_at: string;
};

export type shopRequest = {
  id: number;
  is_cafe: boolean;
  name: string;
  description: string;
  address: string;
  station_distance: number,
  phone_number: string;
  min_budget: number | null;
  hours: ShopHour[];
  latitude: number;
  longitude: number;
  google_place_id: string | null;
  created_at: string,
  updated_at: string,
  image_urls: string[];
  // 店のジャンル（retro, coffee, ramen など）。表示名は common.json の genres
  genres: string[] | null;
};
export type shopResponse = {
  success: boolean;
  data: shopRequest[];
  message?: string;
};

type shopDetailResponse = {
  success: boolean;
  data: shopRequest | null;
  message?: string;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function Shop(params?: URLSearchParams): Promise<shopResponse> {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not defined");
  }

  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/shop${
      params && params.toString() ? `?${params.toString()}` : ""
    }`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      return {
        success: false,
        data: [],
      };
    }
    const data: shopResponse = await response.json();
    return data;
  } catch (error) {
    return {
      success: false,
      data: [],
    };
  }
}

export async function ShopDetail(id: number): Promise<shopDetailResponse> {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not defined");
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/shop/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      return {
        success: false,
        data: null,
        message: "Failed to fetch shop detail",
      };
    }

    const data: shopDetailResponse = await response.json();
    return data;
  } catch (error) {
    return {
      success: false,
      data: null,
      message: "Unexpected error while fetching shop detail",
    };
  }
}
