import GenreTab from "./genre-tab";
import Language from "./language";
import Search from "./search";
import BackButton from "../ui/backButton";
import { FilterConditions } from "./filter";

type HeaderProps = {
  getGenreTab?: boolean;
  getLanguage?: boolean;
  getSearch?: boolean;
  getBackButton?: boolean;
  onFilterOpen?: (isOpen: boolean) => void;
  className?: string;
  onFilteredShopsChange?: (shops: ShopData[]) => void;
  filteredShops?: ShopData[];
  onGenreChange?: (genre: string) => void;
  onFilterApply?: (conditions: FilterConditions) => void;
};

function Header({
  getGenreTab,
  getLanguage,
  getSearch,
  getBackButton,
  onFilterOpen,
  className,
  onFilteredShopsChange,
  filteredShops,
  onGenreChange,
  onFilterApply,
}: HeaderProps) {
  return (
    <header
      className={`sticky top-0 z-50 w-full bg-green px-2 pb-2 rounded-b-[18px] box-shadow pt-[calc(env(safe-area-inset-top)+6px)] ${
        className ?? ""
      }`}
    >
      {/* 左右の端に分けて配置。戻るボタンがある画面では、ロゴを右に置く */}
      <div className="flex h-11 items-center justify-between">
        {getBackButton && <BackButton />}
        <img
          src="/break-spot-nagoya.png"
          alt="BreakSpot Nagoya"
          className="h-9 w-9"
        />
        {getLanguage && (
          // 高さを固定し、開いた一覧は下の検索欄に重ねて表示する
          <div className="relative z-10 h-10">
            <Language />
          </div>
        )}
      </div>
      {(getSearch || getGenreTab) && (
        <div className="mt-2 flex flex-col gap-2">
          {getSearch && (
            <Search
              onFilteredShopsChange={onFilteredShopsChange}
              filteredShops={filteredShops}
            />
          )}
          {getGenreTab && (
            <GenreTab
              onFilterOpen={onFilterOpen}
              onGenreChange={onGenreChange}
              onFilterApply={onFilterApply}
            />
          )}
        </div>
      )}
    </header>
  );
}

export default Header;
