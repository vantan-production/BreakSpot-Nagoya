"use client";
import { Card } from "../../../components/features/card";
import Header from "../../../components/layout/header";
import { PhotoNote } from "../../../components/ui/photo-note";
import TabBar from "../../../components/layout/navbar";
import { Shop } from "../../../api/shop";
import { FilterConditions } from "../../../components/layout/filter";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { type shopRequest } from "../../../api/shop";
import Cookies from 'js-cookie';

type UserInfo = {
  userId: number | null;
  userName: string | null;
  token: string | null;
};

export default function ShopList() {
  const { t } = useTranslation();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [shops, setShops] = useState<shopRequest[]>([]);
  const [filterParams, setFilterParams] = useState<URLSearchParams>(
    new URLSearchParams()
  );
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [userInfo, setUserInfo] = useState<UserInfo>({
    userId: null,
    userName: null,
    token: null,
  });

  useEffect(() => {
    const token = Cookies.get("token");
    const userId = Cookies.get("user_id");
    const userName = Cookies.get("user_name");

    setUserInfo({
      userId: userId ? parseInt(userId, 10) : null,
      userName: userName || null,
      token: token || null,
    });
  }, []);

  const fetchShops = async (params?: URLSearchParams) => {
    try {
      const res = await Shop(params);
      if (res.success && res.data.length > 0) {
        setShops(res.data);
      } else {
        setShops([]);
      }
    } catch (error) {
      console.error(error);
      setShops([]);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(filterParams);
    if (selectedGenre) {
      params.append("genre", selectedGenre);
    }
    fetchShops(params);
  }, [filterParams, selectedGenre, userInfo.token]);

  const handleFilterApply = (
    conditions: FilterConditions,
    params: URLSearchParams
  ) => {
    setFilterParams(params);
  };

  const handleGenreChange = (genre: string | null) => {
    setSelectedGenre(genre);
  };

  const handleFilteredShopsChange = (filteredShops: any[]) => {
    setShops(filteredShops);
  };

  const translatedShops = shops.map((shop) => ({
    ...shop,
    name: t(`shops.${shop.id}.name`, { defaultValue: shop.name }),
    description: t(`shops.${shop.id}.description`, {
      defaultValue: shop.description,
    }),
    address: t(`shops.${shop.id}.address`, { defaultValue: shop.address }),
  }));

  return (
    <div className="bg-beige min-h-dvh pb-[calc(env(safe-area-inset-bottom)+72px)]">
      <div className="bg-beige">
        <Header
          getGenreTab={true}
          getLanguage={true}
          getSearch={true}
          getBackButton={false}
          onFilterOpen={setIsFilterOpen}
        />
        <div className="h-2" />
        {translatedShops.some((shop) => shop.image_urls.length > 0) && (
          <PhotoNote />
        )}
        {translatedShops.length > 0 ? (
          translatedShops.slice(0, 20).map((item) => (
            <div className="py-1" key={item.id}>
              <Card shop={item} />
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-black/60">
            {t("noResults", { defaultValue: "結果がありません" })}
          </div>
        )}
        {!isFilterOpen && (
          <TabBar />
        )}
      </div>
    </div>
  );
}
