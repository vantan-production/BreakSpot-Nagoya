"use client";
import { useTranslation } from "react-i18next";
import { type shopRequest } from "../../api/shop";

type Props = {
  shop: shopRequest;
  // 一緒に寄るお店。選ばれているときは、shop に寄ってからここへ向かう
  nextShop?: shopRequest | null;
};

// 現在地からの徒歩の道順を Google マップで開く URL
function directionsUrl(shop: shopRequest, nextShop?: shopRequest | null) {
  const goal = nextShop ?? shop;
  const params = new URLSearchParams({
    api: "1",
    travelmode: "walking",
    destination: `${goal.name} ${goal.address}`,
  });
  if (goal.google_place_id) {
    params.set("destination_place_id", goal.google_place_id);
  }
  if (nextShop) {
    params.set("waypoints", `${shop.name} ${shop.address}`);
    if (shop.google_place_id) {
      params.set("waypoint_place_ids", shop.google_place_id);
    }
  }
  return `https://www.google.com/maps/dir/?${params}`;
}

export function Go({ shop, nextShop }: Props) {
  const { t } = useTranslation();
  return (
    <a
      href={directionsUrl(shop, nextShop)}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-[calc(100%-24px)] h-14 items-center justify-center bg-[#96514D] radius-2 text-white h2 mx-3 my-4"
    >
      {t("depart")}
    </a>
  );
}
