"use client";

import { useSyncExternalStore } from "react";

// しおりは店舗の id だけを、この端末のブラウザ（localStorage）に保存する。
// 以前は店舗の全データを Cookie に入れていたが、Cookie の上限（約 4KB）を超えると
// 保存されず、一覧を開くたびに上書きもされていた。
const STORAGE_KEY = "breakspot:bookmarks";
const EMPTY: number[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedIds: number[] = EMPTY;

function getSnapshot(): number[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cachedIds;
  }
  if (raw === cachedRaw) return cachedIds;

  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedIds = Array.isArray(parsed)
      ? parsed.filter((id): id is number => Number.isInteger(id))
      : EMPTY;
  } catch {
    cachedIds = EMPTY;
  }
  return cachedIds;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function save(ids: number[]) {
  try {
    const raw = JSON.stringify(ids);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedIds = ids;
  } catch (error) {
    // 保存できない設定のブラウザでも、開いている間は使えるようにする
    console.error("ブックマークを保存できませんでした。", error);
    cachedIds = ids;
  }
  listeners.forEach((listener) => listener());
}

export function addBookmark(id: number) {
  const ids = getSnapshot();
  if (!ids.includes(id)) save([...ids, id]);
}

export function removeBookmark(id: number) {
  save(getSnapshot().filter((saved) => saved !== id));
}

export function useBookmarks(): number[] {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}
