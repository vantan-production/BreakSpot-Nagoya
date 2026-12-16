"use client";
import ShopImage from "../ui/shop-image";
import { type shopRequest } from "../../api/shop";
import { useTranslation } from "react-i18next";

type Props = {
  shops: shopRequest[];
  selectedShopId: number | null;
  onSelect: (shopId: number | null) => void;
};

// 一緒に寄るお店を1つ選ぶ。選んだ店は「出発する」の道順に入る
export function Omiyage({ shops, selectedShopId, onSelect }: Props) {
  const { t } = useTranslation();

  if (shops.length === 0) return null;

  return (
    <div className="no-scrollbar flex snap-x snap-mandatory scroll-px-3 gap-x-2 w-full overflow-x-auto px-3">
      {shops.map((shop) => {
        const name = t(`shops.${shop.id}.name`, { defaultValue: shop.name });
        const isSelected = selectedShopId === shop.id;
        return (
          <button
            key={shop.id}
            type="button"
            aria-pressed={isSelected}
            className={`w-[86%] shrink-0 snap-start bg-green radius-3 p-2 text-left border-[1.5px] ${
              isSelected ? "border-black" : "border-transparent"
            }`}
            onClick={() => onSelect(isSelected ? null : shop.id)}
          >
            <div className="flex gap-x-3">
              <div className="min-w-0 flex-1">
                <h2 className="h4 my-1 line-clamp-1">{name}</h2>
                <div className="flex flex-wrap gap-1.5">
                  {shop.genres?.map((genre) => (
                    <p
                      key={genre}
                      className="w-fit whitespace-nowrap px-2 py-1 rounded-1 bg-beige small"
                    >
                      {t(`genres.${genre}`)}
                    </p>
                  ))}
                </div>
                <p className="text-sm my-2 line-clamp-2">
                  {t(`shops.${shop.id}.description`, {
                    defaultValue: shop.description,
                  })}
                </p>
              </div>
              <div className="relative w-24 min-h-28 shrink-0 overflow-hidden radius-3">
                <ShopImage src={shop.image_urls[0]} alt={name} />
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
