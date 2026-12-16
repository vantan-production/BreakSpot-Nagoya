import { type TFunction } from "i18next";
import { type ShopHour } from "../../api/shop";

// アプリの言語コードを、日付の表示に使う名前に直す
export const DATE_LOCALES: Record<string, string> = {
  en: "en",
  ja: "ja",
  kr: "ko",
  cn: "zh-CN",
};

const ORDINALS = ["1st", "2nd", "3rd", "4th", "5th"];

const format = (hour: ShopHour) =>
  `${hour.opens_at.slice(0, 5)}-${hour.closes_at.slice(0, 5)}`;

// 名古屋の今の日時。海外から見ても、店のある日本の時刻で判定する
export function nagoyaNow(): Date {
  return new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Tokyo" })
  );
}

export const toTime = (date: Date) => date.toTimeString().slice(0, 5);

export const toDateParam = (date: Date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

const slotsOn = (hours: ShopHour[], date: Date) => {
  const week = Math.floor((date.getDate() - 1) / 7) + 1;
  return hours.filter(
    (hour) =>
      hour.day_of_week === date.getDay() &&
      (hour.weeks === null || hour.weeks.includes(week))
  );
};

// その日の営業時間。休憩があれば2つ以上、休みなら空になる。
// 日付がないときと今日のときは、前の晩から続いている営業も含める
export function hoursOn(hours: ShopHour[], date?: Date): string[] {
  const now = nagoyaNow();
  const day = date ?? now;
  const slots = slotsOn(hours, day);
  if (day.toDateString() === now.toDateString()) {
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const running = slotsOn(hours, yesterday).filter(
      (hour) =>
        hour.closes_at <= hour.opens_at && hour.closes_at.slice(0, 5) > toTime(now)
    );
    slots.unshift(...running);
  }
  return [...new Set(slots.map(format))];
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

    // どの時間帯も営業しない週だけを、休みとして書く
    const closedWeeks = [1, 2, 3, 4, 5].filter((week) =>
      rows.every((hour) => hour.weeks !== null && !hour.weeks.includes(week))
    );
    const note =
      closedWeeks.length > 0
        ? ` (${t("closedWeeks", {
            weeks: closedWeeks
              .map((week) => (language === "en" ? ORDINALS[week - 1] : week))
              .join(", "),
          })})`
        : "";
    return `${name}: ${rows.map(format).join(", ")}${note}`;
  });
}
