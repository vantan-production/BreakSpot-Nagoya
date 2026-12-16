"use client";
import { Card } from "../../../components/features/card";
import Header from "../../../components/layout/header";
import { PhotoNote } from "../../../components/ui/photo-note";
import TabBar from "../../../components/layout/navbar";
import { Shop } from "../../../api/shop";
import {
  type FilterConditions,
  type FilterForm,
} from "../../../components/layout/filter";
import {
  useListMemory,
  useReturnedConditions,
} from "../../../components/ui/list-memory";
import { matchesShop } from "../../../components/layout/match-shop";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { type shopRequest } from "../../../api/shop";
import Cookies from 'js-cookie';

type UserInfo = {
  userId: number | null;
  userName: string | null;
  token: string | null;
};

type ListConditions = {
  filterParams: string;
  filterForm: FilterForm | null;
  genre: string | null;
  query: string;
};

export default function ShopList() {
  const { t } = useTranslation();
  const returned = useReturnedConditions<ListConditions>("/top");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [shops, setShops] = useState<shopRequest[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const [filterParams, setFilterParams] = useState<URLSearchParams>(
    () => new URLSearchParams(returned?.filterParams)
  );
  const [filterForm, setFilterForm] = useState<FilterForm | null>(
    returned?.filterForm ?? null
  );
  const [searchQuery, setSearchQuery] = useState(returned?.query ?? "");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(
    returned?.genre ?? null
  );
  useListMemory("/top", status === "ready", {
    filterParams: filterParams.toString(),
    filterForm,
    genre: selectedGenre,
    query: searchQuery,
  } satisfies ListConditions);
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

  useEffect(() => {
    const params = new URLSearchParams(filterParams);
    if (selectedGenre) {
      params.append("genre", selectedGenre);
    }
    // 時間がたってから調べ直したときも、今の時刻から閉店までで判定する
    if (params.has("from_time")) {
      params.set("from_time", new Date().toTimeString().slice(0, 5));
    }

    // 続けて条件を変えたときに、古い結果で上書きしない
    let active = true;
    setStatus("loading");
    Shop(params).then((res) => {
      if (!active) return;
      setShops(res.success ? res.data : []);
      setStatus(res.success ? "ready" : "error");
    });
    return () => {
      active = false;
    };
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

  const matchedShops = shops.filter((shop) => matchesShop(shop, searchQuery, t));

  const translatedShops = matchedShops.map((shop) => ({
    ...shop,
    name: t(`shops.${shop.id}.name`, { defaultValue: shop.name }),
    description: t(`shops.${shop.id}.description`, {
      defaultValue: shop.description,
    }),
    address: t(`shops.${shop.id}.address`, { defaultValue: shop.address }),
  }));

  return (
    <div className="bg-beige min-h-(--app-height) pb-[calc(var(--app-safe-bottom)+72px)]">
      <div className="bg-beige">
        <Header
          getGenreTab={true}
          getLanguage={true}
          getSearch={true}
          getBackButton={false}
          onFilterOpen={setIsFilterOpen}
          onSearch={setSearchQuery}
          onGenreChange={handleGenreChange}
          onFilterApply={handleFilterApply}
          onFilterFormChange={setFilterForm}
          initialQuery={returned?.query}
          initialGenre={returned?.genre}
          initialFilterForm={returned?.filterForm}
        />
        <div className="h-2" />
        {translatedShops.some((shop) => shop.image_urls.length > 0) && (
          <PhotoNote />
        )}
        {translatedShops.length > 0 ? (
          translatedShops.map((item) => (
            <div className="py-1" key={item.id}>
              <Card shop={item} />
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-black/60">
            {t(status === "ready" ? "noResults" : status)}
          </div>
        )}
        {!isFilterOpen && (
          <TabBar />
        )}
      </div>
    </div>
  );
}
