"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Memory = { scrollTop: number; conditions: unknown };

// 一覧を離れたときの位置と条件。ページごとに 1 つ、アプリを開いている間だけ覚える
const memories = new Map<string, Memory>();
// 「戻る」「進む」で開いたページ。メニューから開いたときは先頭から始めるので、区別する
let returnedTo: string | null = null;

if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    returnedTo = window.location.pathname;
  });
}

// メニューから移るときに呼ぶ。「戻る」の途中で読み込みに失敗していても、先頭から始める
export function forgetReturn() {
  returnedTo = null;
}

// PC ではスマホの枠の中、スマホではページ全体がスクロールする
function getScroller() {
  const frame = document.querySelector(".app-frame");
  if (frame && getComputedStyle(frame).overflowY === "auto") return frame;
  return document.scrollingElement ?? document.documentElement;
}

// 「戻る」で一覧に来たときだけ、離れたときの条件を返す
export function useReturnedConditions<T>(path: string): T | null {
  const [conditions] = useState(() =>
    returnedTo === path
      ? ((memories.get(path)?.conditions as T | undefined) ?? null)
      : null
  );
  return conditions;
}

// 離れるときに位置と条件を覚え、「戻る」で来たときは一覧が出てから元の位置へ動かす
export function useListMemory(
  path: string,
  isReady: boolean,
  conditions?: unknown
) {
  const latest = useRef({ isReady, conditions });
  useEffect(() => {
    latest.current = { isReady, conditions };
  });

  useLayoutEffect(() => {
    return () => {
      // 一覧が出る前に離れたときは、前に覚えた内容を消さない
      if (!latest.current.isReady) return;
      memories.set(path, {
        scrollTop: getScroller().scrollTop,
        conditions: latest.current.conditions,
      });
    };
  }, [path]);

  useLayoutEffect(() => {
    if (!isReady) return;
    const memory = memories.get(path);
    if (returnedTo === path && memory) {
      getScroller().scrollTop = memory.scrollTop;
    }
    returnedTo = null;
  }, [path, isReady]);
}
