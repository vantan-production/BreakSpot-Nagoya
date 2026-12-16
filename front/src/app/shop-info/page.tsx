"use client";

import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import Header from "../../../components/layout/header";
import Bookmark from "../../../components/ui/bookmark";
import { PhotoNote } from "../../../components/ui/photo-note";
import Navbar from "../../../components/layout/navbar";
import { Shop } from "../../../api/shop";
import { fetchGooglePlace, type GooglePlace } from "../../../api/google-place";
import { GoogleCredit } from "../../../components/ui/google-credit";
import { travelMap } from "../../../api/lib/travelMap";
import { useSearchParams } from "next/navigation";
import ShopDetailHead from "../../../components/features/shop-detail-head";
import { travelMapResponse } from "../../../api/lib/travelMap";
import { weeklyHours } from "../../../components/ui/opening-hours";
import { useTranslation } from "react-i18next";
import { Omiyage } from "../../../components/features/omiyage";
import { type shopRequest } from "../../../api/shop";
import { Go } from "../../../components/ui/go";

function ShopInfoContent() {
  const searchParams = useSearchParams();
  const shopId = searchParams.get("id");

  const [shopInfo, setShopInfo] = useState<shopRequest>();
  const [loading, setLoading] = useState(true);
  // 一緒に寄る候補（カフェ以外の店）と、その中で選んだ店
  const [nextShops, setNextShops] = useState<shopRequest[]>([]);
  const [nextShopId, setNextShopId] = useState<number | null>(null);
  const [travelTime, setTravelTime] = useState<travelMapResponse | null>(null);
  const [travelLoading, setTravelLoading] = useState(true);
  const [googlePlace, setGooglePlace] = useState<GooglePlace | null>(null);
  // Google の情報を待つ間は、仮の住所や電話番号を見せない
  const [googleLoading, setGoogleLoading] = useState(true);
  const { t, i18n } = useTranslation();

  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex > 0) {
      setSelectedImageIndex(selectedImageIndex - 1);
    }
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (shopInfo && selectedImageIndex < shopInfo.image_urls.length - 1) {
      setSelectedImageIndex(selectedImageIndex + 1);
    }
  };

  const fetchShop = async (isActive: () => boolean) => {
    setLoading(true);
    setShopInfo(undefined);
    try {
      const res = await Shop();
      // 続けて別の店を開いたときに、前の店の結果で上書きしない
      if (!isActive()) return;
      if (res.success && res.data.length > 0) {
        const selectedShop = shopId
          ? res.data.find((s) => s.id === parseInt(shopId))
          : res.data[0];

        if (selectedShop) {
          setShopInfo(selectedShop);
          setSelectedImageIndex(0); // 初期化
          setNextShopId(null);
          setNextShops(
            res.data.filter(
              (shop) => !shop.is_cafe && shop.id !== selectedShop.id
            )
          );
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      if (isActive()) setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetchShop(() => active);
    return () => {
      active = false;
    };
  }, [shopId]);

  useEffect(() => {
    if (!shopInfo) return;
    let active = true;

    const loadDetails = async () => {
      setGoogleLoading(true);
      setGooglePlace(null);
      setTravelTime(null);
      setTravelLoading(true);
      const place = shopInfo.google_place_id
        ? await fetchGooglePlace(shopInfo.id, i18n.language)
        : null;
      if (!active) return;
      setGooglePlace(place);
      setGoogleLoading(false);

      const time = await travelMap(place?.address ?? shopInfo.address);
      if (!active) return;
      setTravelTime(time);
      setTravelLoading(false);
    };
    loadDetails();

    return () => {
      active = false;
    };
  }, [shopInfo, i18n.language]);

  const translatedShopInfo = shopInfo
    ? {
        ...shopInfo,
        name: t(`shops.${shopInfo.id}.name`, { defaultValue: shopInfo.name }),
        description: t(`shops.${shopInfo.id}.description`, {
          defaultValue: shopInfo.description,
        }),
        address: t(`shops.${shopInfo.id}.address`, {
          defaultValue: shopInfo.address,
        }),
      }
    : null;

  // Google の写真があるときは、イメージ写真を並べない
  const showSamplePhotos =
    !googleLoading &&
    !googlePlace?.photo &&
    (shopInfo?.image_urls.length ?? 0) > 0;
  const address = googlePlace?.address ?? translatedShopInfo?.address;
  // Google に載っていない項目は、登録済みの情報を出す
  const phoneNumber =
    googlePlace?.phone_number ?? shopInfo?.phone_number ?? "-";

  // 読み込み中や、存在しない店を開いたときは、空の項目を並べない
  if (!shopInfo) {
    return (
      <div className="bg-beige min-h-(--app-height)">
        <Header getBackButton={true} />
        <p className="py-8 text-center text-black/60">
          {t(loading ? "loading" : "shopNotFound")}
        </p>
        <Navbar />
      </div>
    );
  }

  return (
    <div className="bg-beige min-h-(--app-height) pb-[calc(var(--app-safe-bottom)+56px)]">
      <Header
        getGenreTab={false}
        getLanguage={false}
        getSearch={false}
        getBackButton={true}
      />
      {translatedShopInfo && (
        <div className="pt-3">
          <ShopDetailHead
            shop={{
              ...translatedShopInfo,
              name: googlePlace?.name ?? translatedShopInfo.name,
              image_urls: googleLoading ? [] : translatedShopInfo.image_urls,
            }}
            googlePhotoUrl={googlePlace?.photo?.url}
          />
          {googlePlace && <GoogleCredit place={googlePlace} />}
          {showSamplePhotos && <PhotoNote />}
        </div>
      )}
      {shopInfo && shopInfo.image_urls.length > 0 && isModalOpen && (
        <div className="fixed inset-0 bg-white/70 flex items-center justify-center z-50">
          {selectedImageIndex > 0 && (
            <div
              className="absolute top-1/2 left-5 -translate-y-1/2 cursor-pointer z-10"
              onClick={goToPrevious}
            >
              <svg
                className="w-9 h-9 text-black"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 8 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M7 1 1.3 6.326a.91.91 0 0 0 0 1.348L7 13"
                />
              </svg>
            </div>
          )}
          <div className="relative max-w-[90%] max-h-[calc(var(--app-height)*0.9)]">
            <Image
              src={shopInfo.image_urls[selectedImageIndex]}
              width={250}
              height={250}
              alt={shopInfo.name}
              className="max-w-full max-h-[calc(var(--app-height)*0.9)] object-contain"
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white text-2xl font-bold bg-black/80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-70 z-10"
            >
              ×
            </button>
          </div>
          {selectedImageIndex < shopInfo.image_urls.length - 1 && (
            <div
              className="absolute top-1/2 right-5 -translate-y-1/2 cursor-pointer z-10"
              onClick={goToNext}
            >
              <svg
                className="w-9 h-9 text-black"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 8 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 13 5.7-5.326a.909.909 0 0 0 0-1.348L1 1"
                />
              </svg>
            </div>
          )}
        </div>
      )}

      <div className="flex justify-center flex-col my-2 mx-1">
        <div className="flex gap-2 overflow-x-auto px-2">
          {shopInfo && showSamplePhotos ? (
            shopInfo.image_urls.map((image, index) => (
              <Image
                key={index}
                src={image}
                width={110}
                height={110}
                alt={shopInfo.name}
                className="w-[110px] h-[110px] object-cover flex-shrink-0 cursor-pointer rounded"
                onClick={() => handleImageClick(index)}
              />
            ))
          ) : (
            null
          )}
        </div>
      </div>
      <Omiyage
        shops={nextShops}
        selectedShopId={nextShopId}
        onSelect={setNextShopId}
      />
      {/* 上の写真が Google のものでも、お土産の写真はイメージなので断りを入れる */}
      {!showSamplePhotos && !googleLoading && <PhotoNote />}
      <div className="flex flex-col justify-center my-2 mx-3">
        <div className="bg-green h-fit w-full radius-3">
          <div className="flex justify-end">
            <div className="p-2">
              <Bookmark shopId={shopInfo?.id}></Bookmark>
            </div>
          </div>
          <div className="grid grid-cols-[4fr_6fr] gap-x-3 text-black px-4 pb-3">
            <p className="font-bold h4">{t("description")}</p>
            <p className="p min-w-0 break-words">{translatedShopInfo?.description}</p>
          </div>

          <div className="bg-black h-[0.3px] mx-2"></div>

          <div className="grid grid-cols-[4fr_6fr] gap-x-3 text-black px-4 pt-3 pb-3">
            <p className="font-bold h4">{t("fromStation")}</p>
            <div className="p">
              {travelTime ? (
                <p>
                  {t("walkingMinutes", { minutes: travelTime.walk.time })}
                </p>
              ) : (
                <p>{travelLoading ? "…" : "-"}</p>
              )}
            </div>
          </div>

          <div className="bg-black h-[0.3px] mx-2"></div>

          <div className="grid grid-cols-[4fr_6fr] gap-x-3 text-black px-4 pt-3 pb-3">
            <p className="font-bold h4">{t("address")}</p>
            <p className="p min-w-0 break-words">
              {googleLoading ? "…" : address}
            </p>
          </div>

          <div className=" bg-black h-[0.3px] mx-2"></div>

          <div className="grid grid-cols-[4fr_6fr] gap-x-3 text-black px-4 pt-3 pb-3">
            <p className="font-bold h4">{t("businessHours")}</p>
            <div className="p min-w-0 break-words">
              {googleLoading ? (
                "…"
              ) : googlePlace && googlePlace.opening_hours.length > 0 ? (
                googlePlace.opening_hours.map((hours) => (
                  <p key={hours}>{hours}</p>
                ))
              ) : (
                weeklyHours(shopInfo.hours, i18n.language, t).map((hours) => (
                  <p key={hours}>{hours}</p>
                ))
              )}
            </div>
          </div>

          <div className="bg-black h-[0.3px] mx-2"></div>

          <div className="grid grid-cols-[4fr_6fr] gap-x-3 text-black px-4 pt-3 pb-3">
            <p className="font-bold h4">{t("budget")}</p>
            <p className="p min-w-0 break-words">
              {shopInfo.min_budget === null ? "-" : `¥${shopInfo.min_budget}~`}
            </p>
          </div>

          <div className="bg-black h-[0.3px] mx-2"></div>

          <div className="grid grid-cols-[4fr_6fr] gap-x-3 text-black px-4 pt-3 pb-2">
            <p className="font-bold h4">{t("phone")}</p>
            <p className="p min-w-0 break-words">
              {googleLoading ? "…" : phoneNumber}
            </p>
          </div>

          {googlePlace?.rating && (
            <>
              <div className="bg-black h-[0.3px] mx-2"></div>

              <div className="grid grid-cols-[4fr_6fr] gap-x-3 text-black px-4 pt-3 pb-3">
                <p className="font-bold h4">{t("rating")}</p>
                <p className="p min-w-0 break-words">
                  ★ {googlePlace.rating} ({googlePlace.rating_count})
                </p>
              </div>
            </>
          )}
        </div>
      </div>
      <Go
        shop={shopInfo}
        nextShop={nextShops.find((shop) => shop.id === nextShopId)}
      />
      <Navbar />
    </div>
  );
}

// useSearchParams() を使うページは Suspense で囲まないと本番ビルドが失敗するため
export default function ShopInfoPage() {
  return (
    <Suspense fallback={null}>
      <ShopInfoContent />
    </Suspense>
  );
}
