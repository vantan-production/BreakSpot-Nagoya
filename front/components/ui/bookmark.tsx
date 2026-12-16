"use client";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { showToast } from "./toast";
import { addBookmark, removeBookmark, useBookmarks } from "./use-bookmarks";

type bookmarkProps = {
  shopId?: number;
};

export function Bookmark({ shopId }: bookmarkProps) {
  const { t } = useTranslation();
  const bookmarks = useBookmarks();
  const [modal, setModal] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  // キーボードでも操作できるよう、開いたら小窓へ、閉じたら元のボタンへ移る
  useEffect(() => {
    if (!modal) return;
    const trigger = triggerRef.current;
    cancelRef.current?.focus({ preventScroll: true });
    return () => trigger?.focus({ preventScroll: true });
  }, [modal]);
  const isBookmarked = shopId !== undefined && bookmarks.includes(shopId);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    // カード全体のクリック（詳細画面への移動）を動かさない
    e.stopPropagation();
    if (shopId === undefined) return;

    if (isBookmarked) {
      setModal(true);
    } else {
      addBookmark(shopId);
      showToast(t("bookmarkAdded"));
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        className="flex shrink-0 justify-center items-center w-11 h-11 bg-beige rounded-1 disabled:opacity-60"
        onClick={handleClick}
        disabled={shopId === undefined}
        aria-label={t("bookmark")}
        aria-pressed={isBookmarked}
      >
        {isBookmarked ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="30"
            viewBox="0 0 21 26"
            fill="none"
          >
            <path
              d="M19.6667 25L10.3333 18.3333L1 25V3.66667C1 2.95942 1.28095 2.28115 1.78105 1.78105C2.28115 1.28095 2.95942 1 3.66667 1H17C17.7072 1 18.3855 1.28095 18.8856 1.78105C19.3857 2.28115 19.6667 2.95942 19.6667 3.66667V25Z"
              fill="#F6CAA3"
            />
            <path
              d="M6 9.5H14.5M10.3333 5.5V14M19.6667 25L10.3333 18.3333L1 25V3.66667C1 2.95942 1.28095 2.28115 1.78105 1.78105C2.28115 1.28095 2.95942 1 3.66667 1H17C17.7072 1 18.3855 1.28095 18.8856 1.78105C19.3857 2.28115 19.6667 2.95942 19.6667 3.66667V25Z"
              stroke="#F6CAA3"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="30"
            viewBox="0 0 21 26"
            fill="none"
          >
            <path
              d="M6 9.5H14.5M10.3333 5.5V14M19.6667 25L10.3333 18.3333L1 25V3.66667C1 2.95942 1.28095 2.28115 1.78105 1.78105C2.28115 1.28095 2.95942 1 3.66667 1H17C17.7072 1 18.3855 1.28095 18.8856 1.78105C19.3857 2.28115 19.6667 2.95942 19.6667 3.66667V25Z"
              stroke="#F6CAA3"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
      {modal &&
        createPortal(
          <div
            className="fixed inset-0 z-100 bg-black/40"
            onClick={(e) => {
              e.stopPropagation();
              setModal(false);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              className="py-5 w-[calc(100%-32px)] max-w-[320px] bg-white border-[0.5px] border-black rounded-2 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 fixed"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <h2 className="text-black text-center h4">
                {t("bookmarkRemove")}
              </h2>
              <div className="flex justify-center gap-3 items-center mx-auto mt-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (shopId !== undefined) removeBookmark(shopId);
                    setModal(false);
                  }}
                  className="bg-green text-white p-2 rounded-2 p h-10 w-[100px]"
                >
                  {t("remove")}
                </button>
                <button
                  ref={cancelRef}
                  onClick={(e) => {
                    e.stopPropagation();
                    setModal(false);
                  }}
                  className="bg-black text-white h-10 px-3 p rounded-2"
                >
                  {t("cancel")}
                </button>
              </div>
            </div>
          </div>,
          document.getElementById("app-overlay") ?? document.body,
        )}
    </>
  );
}

export default Bookmark;
