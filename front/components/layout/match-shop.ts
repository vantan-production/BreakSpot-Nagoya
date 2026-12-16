import { type TFunction } from "i18next";

type SearchableShop = {
  id: number;
  name: string;
  description: string;
  address: string;
};

// 店名・説明・住所のどれかに、入力した言葉がすべて含まれているか調べる。
// 表示中の言語と、登録されている日本語の両方を対象にする
export function matchesShop(
  shop: SearchableShop,
  query: string,
  t: TFunction
): boolean {
  const text = (["name", "description", "address"] as const)
    .flatMap((key) => [
      shop[key],
      t(`shops.${shop.id}.${key}`, { defaultValue: shop[key] }),
    ])
    .join(" ")
    .normalize("NFKC")
    .toLowerCase();
  const words = query.normalize("NFKC").toLowerCase().split(/\s+/);
  return words.every((word) => text.includes(word));
}
