"use client";
import { Card } from "../../../components/features/card";
import Header from "../../../components/layout/header";
import { PhotoNote } from "../../../components/ui/photo-note";
import TabBar from "../../../components/layout/navbar";
import { useBookmarks } from "../../../components/ui/use-bookmarks";
import { useListMemory } from "../../../components/ui/list-memory";
import { Shop, type shopRequest } from "../../../api/shop";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function Bookmark() {
  const { t } = useTranslation();
  const bookmarks = useBookmarks();
  const [shops, setShops] = useState<shopRequest[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  useListMemory("/bookmark", status === "ready");

  useEffect(() => {
    const fetchShops = async () => {
      const res = await Shop();
      setShops(res.success ? res.data : []);
      setStatus(res.success ? "ready" : "error");
    };
    fetchShops();
  }, []);

  // 新しく登録した店を上に並べる
  const bookmarkedShops = [...bookmarks]
    .reverse()
    .map((id) => shops.find((shop) => shop.id === id))
    .filter((shop): shop is shopRequest => shop !== undefined);

  const message = t(status === "ready" ? "noBookmarks" : status);

  return (
    <div className="bg-beige min-h-(--app-height) pb-[calc(var(--app-safe-bottom)+72px)]">
      <Header
        getGenreTab={false}
        getLanguage={false}
        getSearch={false}
        getBackButton={false}
      />
      <div className="h-2" />
      {bookmarkedShops.some((shop) => shop.image_urls.length > 0) && (
        <PhotoNote />
      )}
      {bookmarkedShops.length > 0 ? (
        bookmarkedShops.map((shop) => (
          <div key={shop.id} className="py-1">
            <Card shop={shop} />
          </div>
        ))
      ) : (
        <p className="text-center text-black py-4 p">{message}</p>
      )}
      <TabBar />
    </div>
  );
}
