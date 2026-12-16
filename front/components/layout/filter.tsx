"use client";

import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Select from "react-select";

export type FilterConditions = {
  min_budget?: number;
  max_budget?: number;
  day_of_week?: number;
  staying_time?: number;
  from_time?: string;
};

// 絞り込み画面で選んだ内容
export type FilterForm = {
  time: string | null;
  year: number | null;
  month: number | null;
  day: number | null;
  budget: number[];
};

export type ApplyFilter = (
  conditions: FilterConditions,
  params: URLSearchParams
) => void;

export const buildFilterParams = (
  conditions: FilterConditions,
  genre?: string | null
): URLSearchParams => {
  const params = new URLSearchParams();

  if (conditions.min_budget !== undefined) {
    params.append("min_budget", conditions.min_budget.toString());
  }
  if (conditions.max_budget !== undefined) {
    params.append("max_budget", conditions.max_budget.toString());
  }
  if (conditions.day_of_week !== undefined) {
    params.append("day_of_week", conditions.day_of_week.toString());
  }
  if (conditions.staying_time !== undefined) {
    params.append("staying_time", conditions.staying_time.toString());
  }
  if (conditions.from_time !== undefined) {
    params.append("from_time", conditions.from_time);
  }
  if (genre) {
    params.append("genre", genre);
  }

  return params;
};

type FilterProps = {
  initialForm: FilterForm | null;
  onFormChange: (form: FilterForm | null) => void;
  onClose?: () => void;
  onFilterApply?: ApplyFilter;
};

function Filter({
  initialForm,
  onFormChange,
  onClose,
  onFilterApply,
}: FilterProps) {
  const { t } = useTranslation();
  const today = new Date();
  const [defaultValues, setDefaultValues] = useState(
    initialForm?.budget ?? [0, 20000]
  );
  const minBudget = 0;
  const maxBudget = 20000;

  const [selectedTime, setSelectedTime] = useState<string | null>(
    initialForm?.time ?? null
  );

  const getButtonStyle = (value: string) => ({
    backgroundColor:
      selectedTime === value ? "var(--color-green)" : "var(--color-white)",
    color: selectedTime === value ? "var(--color-white)" : "var(--color-black)",
  });

  const [year, setYear] = useState<number | null>(
    initialForm?.year ?? today.getFullYear()
  );
  const [month, setMonth] = useState<number | null>(
    initialForm?.month ?? today.getMonth() + 1
  );
  const [day, setDay] = useState<number | null>(
    initialForm?.day ?? today.getDate()
  );

  const START_YEAR = 1980;
  const END_YEAR = new Date().getFullYear() + 10;
  const years = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, i) => {
    const y = START_YEAR + i;
    return { value: y, label: `${y}年` };
  });

  const months = Array.from({ length: 12 }, (_, i) => ({
    value: i + 1,
    label: `${i + 1}月`,
  }));

  const days = Array.from({ length: 31 }, (_, i) => ({
    value: i + 1,
    label: `${i + 1}日`,
  }));

  const handleClear = () => {
    onFormChange(null);
    onFilterApply?.({}, new URLSearchParams());
    onClose?.();
  };

  const handleApply = () => {
    const timeToMinutes: { [key: string]: number } = {
      "30 min": 30,
      "1h": 60,
      "1h 30min": 90,
      "2h": 120,
      "2h 30min": 150,
      "3h": 180,
    };
    const date = year && month && day ? new Date(year, month - 1, day) : null;
    const now = new Date();
    const isToday = date?.toDateString() === now.toDateString();

    const conditions: FilterConditions = {
      min_budget: defaultValues[0] !== minBudget ? defaultValues[0] : undefined,
      max_budget: defaultValues[1] !== maxBudget ? defaultValues[1] : undefined,
      day_of_week: date?.getDay(),
      staying_time: selectedTime ? timeToMinutes[selectedTime] : undefined,
      // 今日を選んだときは、今の時刻から閉店までの時間で調べる
      from_time:
        selectedTime && isToday ? now.toTimeString().slice(0, 5) : undefined,
    };

    onFormChange({ time: selectedTime, year, month, day, budget: defaultValues });
    onFilterApply?.(conditions, buildFilterParams(conditions));
    onClose?.();
  };

  return (
    <div className="app-bottom bg-beige max-h-[88dvh] overflow-y-auto rounded-t-[32px] px-6 z-90">
      <div className="flex justify-center items-center">
        <div className="bg-black w-[138px] h-[3px] mt-[8.5px]"></div>
      </div>
      <div className="text-black mt-6 text-xl">Staying time</div>
      {[
        [
          { label: "30 min", value: "30 min" },
          { label: "1h", value: "1h" },
          { label: "1h 30min", value: "1h 30min" },
        ],
        [
          { label: "2h", value: "2h", className: "border-green" },
          { label: "2h 30min", value: "2h 30min" },
          { label: "3h", value: "3h" },
        ],
      ].map((row, rowIdx) => (
        <div key={rowIdx} className="grid grid-cols-3 gap-2 text-black mt-2">
          {row.map((option) => (
            <div
              key={option.value}
              className={`text-base bg-white h-11 px-1 rounded-xl cursor-pointer flex items-center justify-center drop-shadow-1${
                option.className ? " " + option.className : ""
              }`}
              onClick={() =>
                setSelectedTime(
                  selectedTime === option.value ? null : option.value
                )
              }
              style={getButtonStyle(option.value)}
            >
              {option.label}
            </div>
          ))}
        </div>
      ))}
      <div className="text-black mt-6 text-xl">Staying date</div>
      <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-3 mt-2">
        <div className="min-w-0">
          <Select
            options={years}
            value={years.find((y) => y.value === year) || null}
            onChange={(v) => setYear(v?.value ?? null)}
            placeholder="年"
            components={{
              DropdownIndicator: () => null,
              IndicatorSeparator: () => null,
            }}
            menuPlacement="top"
            instanceId="year"
          />
        </div>

        <div className="min-w-0">
          <Select
            options={months}
            value={months.find((m) => m.value === month) || null}
            onChange={(v) => setMonth(v?.value ?? null)}
            placeholder="月"
            components={{
              DropdownIndicator: () => null,
              IndicatorSeparator: () => null,
            }}
            menuPlacement="top"
            instanceId="month"
          />
        </div>

        <div className="min-w-0">
          <Select
            options={days}
            value={days.find((d) => d.value === day) || null}
            onChange={(v) => setDay(v?.value ?? null)}
            placeholder="日"
            components={{
              DropdownIndicator: () => null,
              IndicatorSeparator: () => null,
            }}
            menuPlacement="top"
            instanceId="day"
          />
        </div>
      </div>
      <div className="text-black mt-6 text-xl">Budget</div>
      <div className="flex items-center justify-between w-full">
        <div className="w-fit">{minBudget.toLocaleString("ja-JP")}</div>
        <div className="w-fit">{maxBudget.toLocaleString("ja-JP")}</div>
      </div>
      <div className="px-2.5">
        <Slider
          className="rc-slider"
          range
          defaultValue={[0, 20000]}
          min={0}
          max={20000}
          styles={{
            handle: {
              height: 20,
              width: 20,
              marginTop: "-8px",
              opacity: 1,
            },
            rail: { height: 5 },
          }}
          value={defaultValues}
          onChange={(value) => setDefaultValues(value as number[])}
        />
      </div>
      <div className="flex items-center justify-start w-full gap-2 mt-1">
        <p>¥</p>
        <div className="w-[65px] p-2 text-center bg-white radius-3 box-shadow-1">
          {defaultValues[0].toLocaleString("ja-JP")}
        </div>
        <p>~</p>
        <div className="w-[65px] p-2 bg-white radius-3 box-shadow-1">
          {defaultValues[1].toLocaleString("ja-JP")}
        </div>
      </div>
      <div className="flex items-center w-full gap-3 mt-4 pb-5">
        <button
          type="button"
          onClick={handleClear}
          className="h-12 flex-1 radius-3 border-1 border-black bg-white text-base text-black"
        >
          {t("clearFilter", { defaultValue: "Clear" })}
        </button>
        <button
          type="button"
          onClick={handleApply}
          className="h-12 flex-[2] radius-3 bg-green text-base text-white"
        >
          Apply
        </button>
      </div>
    </div>
  );
}

export default Filter;
