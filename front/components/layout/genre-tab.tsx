"use client";

import Filter from "./filter";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { type ApplyFilter, type FilterForm } from "./filter";

const genreList = [
  "retro",
  "coffee",
  "sweets",
  "bakery",
  "breakfast",
  "morning",
];

type GenreTabProps = {
  initialGenre?: string | null;
  initialFilterForm?: FilterForm | null;
  onFilterFormChange?: (form: FilterForm | null) => void;
  onFilterOpen?: (isOpen: boolean) => void;
  onGenreChange?: (genre: string | null) => void;
  onFilterApply?: ApplyFilter;
};

function GenreTab({
  initialGenre = null,
  initialFilterForm = null,
  onFilterFormChange,
  onFilterOpen,
  onGenreChange,
  onFilterApply,
}: GenreTabProps) {
  const { t } = useTranslation();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(
    initialGenre ? genreList.indexOf(initialGenre) : null
  );
  const [modaleOpen, setModaleOpen] = useState(false);
  // 開き直したときに、前回選んだ条件を表示する
  const [filterForm, setFilterForm] = useState<FilterForm | null>(
    initialFilterForm
  );

  const handleFormChange = (form: FilterForm | null) => {
    setFilterForm(form);
    onFilterFormChange?.(form);
  };

  const handleModaleOpen = () => {
    setModaleOpen(true);
    onFilterOpen?.(true);
  };

  const handleModaleClose = () => {
    setModaleOpen(false);
    onFilterOpen?.(false);
  };

  const handleGenreClick = (index: number) => {
    const newSelectedIndex = index === selectedIndex ? null : index;
    setSelectedIndex(newSelectedIndex);
    onGenreChange?.(
      newSelectedIndex !== null ? genreList[newSelectedIndex] : null
    );
  };

  const genre = genreList.map((item, index) => (
    <div
      className="p w-fit px-3 h-11 radius-1 box-shadow flex items-center justify-center flex-shrink-0 cursor-pointer transition-colors"
      style={{
        backgroundColor: selectedIndex === index ? "#050505" : "#ffffff",
        color: selectedIndex === index ? "#ffffff" : "#050505",
      }}
      key={index}
      onClick={() => handleGenreClick(index)}
    >
      {t(`genres.${item}`)}
    </div>
  ));

  return (
    <>
      <div className="w-full h-13 bg-beige radius-2 box-shadow flex items-center gap-2 px-2.5 left-1">
        <button
          onClick={handleModaleOpen}
          aria-label={t("filter")}
          className="flex h-11 w-9 shrink-0 items-center justify-center"
        >
          <svg
            className="w-8 h-8"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill={filterForm ? "#050505" : "none"}
          >
            <path
              d="M22 3H2L10 12.46V19L14 21V12.46L22 3Z"
              stroke="#050505"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div className="w-[0.7px] h-8 bg-black flex-shrink-0"></div>
        <div className="no-scrollbar flex h-13 flex-1 min-w-0 items-center gap-2 overflow-x-auto px-px">{genre}</div>
      </div>
      {modaleOpen && (
        <>
          <div
            onClick={handleModaleClose}
            className="fixed inset-0 bg-black/50 z-30"
          />
          <Filter
            initialForm={filterForm}
            onFormChange={handleFormChange}
            onClose={handleModaleClose}
            onFilterApply={onFilterApply}
          />
        </>
      )}
    </>
  );
}

export default GenreTab;
