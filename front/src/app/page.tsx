import { redirect } from "next/navigation";

// アプリの入口はお店の一覧
export default function Home() {
  redirect("/top");
}
