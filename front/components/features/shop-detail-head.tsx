import Tag from "../ui/tag";
import ShopImage from "../ui/shop-image";
import { useTranslation } from "react-i18next";
import { type shopRequest } from "../../api/shop";

type Props = {
  shop: shopRequest;
  googlePhotoUrl?: string;
};

export function ShopDetailHead({ shop, googlePhotoUrl }: Props) {
  const { t } = useTranslation();
  return (
    <div className="flex gap-x-4 mx-3 p-2 rounded-2 bg-green">
      <div className="flex flex-col gap-y-4 pt-1 pl-1 min-w-0 flex-1">
        <div className="text-black h2">{shop.name}</div>
        <div className="flex flex-wrap gap-1 p">
          {shop.genres?.length ? (
            shop.genres.map((genre) => (
              <Tag key={genre} content={t(`genres.${genre}`)} />
            ))
          ) : (
            <Tag content={t(shop.is_cafe ? "cafe" : "restaurant")} />
          )}
        </div>
      </div>
      <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-2 bg-white">
        {googlePhotoUrl ? (
          // Google の写真は保存できないため、next/image を通さずに直接表示する
          <img
            src={googlePhotoUrl}
            alt={shop.name}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <ShopImage src={shop.image_urls[0]} alt={shop.name} />
        )}
      </div>
    </div>
  );
}

export default ShopDetailHead;
