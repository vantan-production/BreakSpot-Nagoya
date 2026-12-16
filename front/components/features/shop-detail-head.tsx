import Tag from "../ui/tag";
import ShopImage from "../ui/shop-image";
import { Shop } from "../../api/shop";

type shopRequest = {
  id: number;
  is_cafe: boolean;
  name: string;
  description: string;
  image_urls: string[];
  min_budget: number | null;
  opens_at: string;
  closes_at: string;
  address: string;
  phone_number: string;
  latitude: number;
  longitude: number;
};

type Props = {
  shop: shopRequest;
  googlePhotoUrl?: string;
};

export function ShopDetailHead({ shop, googlePhotoUrl }: Props) {
  return (
    <div className="flex gap-x-4 mx-3 p-2 rounded-2 bg-green">
      <div className="flex flex-col gap-y-4 pt-1 pl-1 min-w-0 flex-1">
        <div className="text-black h2">{shop.name}</div>
        <div className="flex flex-wrap gap-1 p">
          {shop.is_cafe ? (
            <Tag content="カフェ"></Tag>
          ) : (
            <Tag content="その他"></Tag>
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
