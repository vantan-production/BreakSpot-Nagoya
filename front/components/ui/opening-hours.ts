import { type TFunction } from "i18next";
import { type ShopHour } from "../../api/shop";

// アプリの言語コードを、日付の表示に使う名前に直す
export const DATE_LOCALES: Record<string, string> = {
  en: "en",
  ja: "ja",
  kr: "ko",
  cn: "zh-CN",
};

const format = (hour: ShopHour) =>
  `${hour.opens_at.slice(0, 5)}-${hour.closes_at.slice(0, 5)}`;

// その日の営業時間。休憩があれば2つ以上、休みなら空になる
export function hoursOn(hours: ShopHour[], date: Date): string[] {
  const week = Math.floor((date.getDate() - 1) / 7) + 1;
  return hours
    .filter(
      (hour) =>
        hour.day_of_week === date.getDay() &&
        (hour.weeks === null || hour.weeks.includes(week))
    )
    .map(format);
}

// 月曜から日曜までの営業時間を、1日1行にする
export function weeklyHours(
  hours: ShopHour[],
  language: string,
  t: TFunction
): string[] {
  const weekday = new Intl.DateTimeFormat(DATE_LOCALES[language] ?? "en", {
    weekday: "long",
  });
  return [1, 2, 3, 4, 5, 6, 0].map((day) => {
    const rows = hours.filter((hour) => hour.day_of_week === day);
    // 2023年1月1日は日曜
    const name = weekday.format(new Date(2023, 0, 1 + day));
    if (rows.length === 0) return `${name}: ${t("closed")}`;

    const weeks = rows[0].weeks;
    const note = weeks
      ? ` (${t("closedWeeks", {
          weeks: [1, 2, 3, 4, 5].filter((n) => !weeks.includes(n)).join(", "),
        })})`
      : "";
    return `${name}: ${rows.map(format).join(", ")}${note}`;
  });
}
