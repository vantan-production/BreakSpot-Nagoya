export type travelMapResponse = {
  walk: {
    time: number;
    distance: string;
  };
};

// 名古屋駅からの徒歩時間を取得する。取得できないときは null
export async function travelMap(
  destination: string
): Promise<travelMapResponse | null> {
  try {
    const response = await fetch(
      `/api/travelMap?mode=walking&destination=${encodeURIComponent(destination)}`
    );
    const result = await response.json();
    if (!result.success) return null;

    return {
      walk: {
        time: Math.max(1, Math.round(result.data.duration_seconds / 60)),
        distance: result.data.distance,
      },
    };
  } catch (error) {
    console.error("Error fetching travel time:", error);
    return null;
  }
}
