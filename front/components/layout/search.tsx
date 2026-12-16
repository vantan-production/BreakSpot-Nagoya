"use client";

import { useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";

type SearchProps = {
  onSearch?: (query: string) => void;
  initialQuery?: string;
};

function Search({ onSearch, initialQuery = "" }: SearchProps) {
  const { t } = useTranslation();
  const [search, setSearch] = useState(!initialQuery);
  const [inputPH, setInputPH] = useState<string>(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  // 前の検索を戻して表示するときは、キーボードを出さない
  const skipFocus = useRef(Boolean(initialQuery));

  // 入力するたびに結果へ反映する
  const handleChange = (value: string) => {
    setInputPH(value);
    onSearch?.(value);
  };

  const handleSearch = () => {
    onSearch?.(inputPH);
    inputRef.current?.blur();
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const closePH = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
    >
      <path
        d="M21 7L7 21M7 7L21 21"
        stroke="#050505"
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const handleClear = () => {
    handleChange("");
    inputRef.current?.focus();
  };

  useEffect(() => {
    if (skipFocus.current) {
      skipFocus.current = false;
      return;
    }
    if (inputPH) {
      setSearch(false);
    }
    if (!search && inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputPH, search]);

  return (
    <div className="w-full h-14 bg-beige radius-2 p-2 box-shadow">
      {search ? (
        <div className="w-full h-full flex">
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            onFocus={() => setSearch(false)}
            ref={inputRef}
            className="w-full min-w-0 flex-1 h-full bg-white radius-1 text-base text-black/60 pl-2 text-start outline-none !important auto-line: none !important drop-shadow-1"
          />
          <div className="w-12 shrink-0 h-full flex items-center justify-center">
            <div className="w-8 h-8">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
              >
                <path
                  d="M6.66667 14.6667C6.66667 20.5577 11.4423 25.3333 17.3333 25.3333C23.2244 25.3333 28 20.5577 28 14.6667C28 8.77563 23.2244 4 17.3333 4C11.4423 4 6.66667 8.77563 6.66667 14.6667Z"
                  stroke="#050505"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3.99999 28L9.79999 22.2"
                  stroke="#050505"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full h-full flex gap-2">
          <div className="relative min-w-0 flex-1 h-full">
            <input
              type="text"
              placeholder={t("searchPlaceholder")}
              value={inputPH}
              onChange={(e) => handleChange(e.target.value)}
              onKeyPress={handleKeyPress}
              ref={inputRef}
              className="w-full min-w-0 flex-1 h-full bg-white radius-1 text-base text-black/60 pl-2 text-start outline-none !important auto-line: none !important drop-shadow-1"
            />
            {inputPH && (
              <button
                onClick={handleClear}
                type="button"
                aria-label={t("clearSearch")}
                className="absolute right-2 top-1/2 -translate-y-1/2"
              >
                {closePH}
              </button>
            )}
          </div>
          <div className="w-12 shrink-0 h-full flex items-center justify-center border-green border-1 radius-2">
            <button className="w-8 h-8" onClick={handleSearch} type="button">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
              >
                <path
                  d="M6.66667 14.6667C6.66667 20.5577 11.4423 25.3333 17.3333 25.3333C23.2244 25.3333 28 20.5577 28 14.6667C28 8.77563 23.2244 4 17.3333 4C11.4423 4 6.66667 8.77563 6.66667 14.6667Z"
                  stroke="#050505"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M3.99999 28L9.79999 22.2"
                  stroke="#050505"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Search;
