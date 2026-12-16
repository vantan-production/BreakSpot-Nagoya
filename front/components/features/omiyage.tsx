import ShopImage from "../ui/shop-image";
import { type shopRequest, Shop } from "../../api/shop";
import { useEffect, useState } from "react";

export function Omiyage() {
  const [omiyageShops, setOmiyageShops] = useState<shopRequest[]>([]);
  const [selectedShopId, setSelectedShopId] = useState<number | null>(null);

  const handleClick = (shopId: number) => {
    setSelectedShopId(selectedShopId === shopId ? null : shopId);
  };

  useEffect(() => {
    const fetchShops = async () => {
      const shops = await Shop();
      if (shops.success && shops.data.length > 0) {
        const filteredOmiyageShops = shops.data.filter((shop) => {
          const isOmiyage = shop.is_cafe === false || !shop.is_cafe;
          return isOmiyage;
        });

        if (filteredOmiyageShops.length > 0) {
          setOmiyageShops(filteredOmiyageShops);
        }
      }
    };
    fetchShops();
  }, []);

  if (omiyageShops.length === 0) {
    return <div className="mx-3">お土産屋が見つかりませんでした</div>;
  }

  return (
    <div className="no-scrollbar flex snap-x snap-mandatory scroll-px-3 gap-x-2 w-full overflow-x-auto px-3">
      {omiyageShops.map((shop) => (
        <div
          key={shop.id}
          className={`w-[86%] shrink-0 snap-start bg-green radius-3 p-2 cursor-pointer ${
            selectedShopId === shop.id ? "border-[1.5px] border-black" : ""
          }`}
          onClick={() => handleClick(shop.id)}
        >
          <div className="flex gap-x-3">
            <div className="min-w-0 flex-1">
              <h2 className="h4 my-1 line-clamp-1">{shop.name}</h2>
              <div className="flex gap-x-1.5">
                <p className="w-fit whitespace-nowrap px-2 py-1 rounded-1 bg-beige small">
                  タグ1
                </p>
                <p className="w-fit whitespace-nowrap px-2 py-1 rounded-1 bg-beige small">
                  タグ2
                </p>
                <p className="w-fit whitespace-nowrap px-2 py-1 rounded-1 bg-beige small">
                  タグ3
                </p>
              </div>
              <p className="text-sm my-2 line-clamp-2">{shop.description}</p>
            </div>
            <div className="relative w-24 min-h-28 shrink-0 overflow-hidden radius-3">
              <ShopImage src={shop.image_urls[0]} alt={shop.name} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
