"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

export function BackButton() {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <div className="flex">
      <div
        className="w-12 h-11 flex items-center justify-center cursor-pointer rounded-2 bg-green border-2 border-white"
        role="button"
        aria-label={t("back")}
        onClick={() => {
          // 共有されたリンクから直接開いたときは戻る先がないので、一覧へ移る
          if (window.history.length > 1) router.back();
          else router.push("/top");
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M9 14L4 9L9 4"
            stroke="#FFF7EC"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 20V13C20 11.9391 19.5786 10.9217 18.8284 10.1716C18.0783 9.42143 17.0609 9 16 9H4"
            stroke="#FFF7EC"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default BackButton;
