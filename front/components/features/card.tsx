"use client";
import { useRouter } from "next/navigation";
import Bookmark from "../ui/bookmark";
import ShopImage from "../ui/shop-image";
import { useTranslation } from "react-i18next";
import { hoursOn } from "../ui/opening-hours";
import { type shopRequest } from "../../api/shop";

type Props = {
  shop: shopRequest;
  // この日の営業時間を出す。なければ今日
  date?: Date;
};

export function Card({ shop, date }: Props) {
  const router = useRouter();
  const { t } = useTranslation();

  const hours = hoursOn(shop.hours, date ?? new Date());

  const translatedName = t(`shops.${shop.id}.name`, {
    defaultValue: shop.name,
  });
  const translatedDescription = t(`shops.${shop.id}.description`, {
    defaultValue: shop.description,
  });

  return (
    <div
      className="rounded-2 bg-green mx-3 flex p-2 gap-x-3 cursor-pointer"
      onClick={() => {
        router.push(`/shop-info?id=${shop.id}`);
      }}
    >
      <div className="rounded-2 bg-white w-28 min-h-36 shrink-0 relative overflow-hidden">
        <ShopImage src={shop.image_urls[0]} alt={translatedName} />
      </div>
      <div className="min-w-0 flex-1 flex flex-col gap-1">
        <div className="w-full flex gap-x-2 items-start justify-between">
          <div className="text-black h4 leading-snug min-w-0 flex-1 line-clamp-2">
            {translatedName}
          </div>
          <Bookmark shopId={shop.id} />
        </div>
        <div className="w-full flex gap-x-2 items-center justify-between">
          <div className="text-black small whitespace-nowrap">
            {hours.length > 0
              ? hours.map((time) => <div key={time}>{time}</div>)
              : t("closed")}
          </div>
          <div className="bg-beige rounded-full text-black small w-fit shrink-0 px-2">
            {shop.min_budget === null ? "-" : `¥${shop.min_budget}~`}
          </div>
        </div>
        <div className="text-black text-sm leading-normal text-start line-clamp-3">
          {translatedDescription}
        </div>
      </div>
    </div>
  );
}
