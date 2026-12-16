import { NextRequest, NextResponse } from "next/server";

const NAGOYA_STATION = "愛知県名古屋市中村区名駅１丁目１−４";
// サーバー専用の鍵。ブラウザに出る NEXT_PUBLIC_API_KEY はサイト制限付きで、この API には使えない
const API_KEY = process.env.MAPS_SERVER_KEY;

// 誰でも呼べる窓口なので、料金がかからないように1日の回数を制限する
const DAILY_LIMIT = 300;
let counter = { day: "", count: 0 };

function withinDailyLimit() {
  const day = new Date().toISOString().slice(0, 10);
  if (counter.day !== day) counter = { day, count: 0 };
  counter.count += 1;
  return counter.count <= DAILY_LIMIT;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const destination = searchParams.get("destination");

  // 「|」や「enc:」を使うと1回で複数の行き先を渡せて、その数だけ料金がかかるため断る
  if (
    !destination ||
    destination.length > 200 ||
    destination.includes("|") ||
    destination.trim().toLowerCase().startsWith("enc:")
  ) {
    return NextResponse.json(
      { success: false, message: "Destination is required" },
      { status: 400 }
    );
  }

  if (!API_KEY) {
    return NextResponse.json(
      { success: false, message: "API key is not configured" },
      { status: 500 }
    );
  }

  if (!withinDailyLimit()) {
    return NextResponse.json(
      { success: false, message: "Daily limit exceeded" },
      { status: 429 }
    );
  }

  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(
        NAGOYA_STATION
      )}&destinations=${encodeURIComponent(
        destination
      )}&mode=walking&language=ja&key=${API_KEY}`
    );

    const data = await response.json();

    if (data.status !== "OK") {
      return NextResponse.json(
        { success: false, message: `API error: ${data.status}` },
        { status: 400 }
      );
    }

    const element = data.rows[0]?.elements[0];

    if (!element || element.status !== "OK") {
      return NextResponse.json(
        {
          success: false,
          message: `Element error: ${element?.status || "NO_ELEMENT"}`,
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        duration: element.duration.text,
        distance: element.distance.text,
        duration_seconds: element.duration.value,
        distance_meters: element.distance.value,
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Error fetching travel time" },
      { status: 500 }
    );
  }
}
