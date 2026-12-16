"use client";
import { useTranslation } from "react-i18next";

// 店舗写真は Unsplash のイメージ写真なので、実際の店舗のものではないことを伝える
export function PhotoNote() {
  const { t } = useTranslation();
  return <p className="mx-3 py-1 text-xs text-black/70">{t("photoNote")}</p>;
}

export default PhotoNote;
