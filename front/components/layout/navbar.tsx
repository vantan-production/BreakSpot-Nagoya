"use client";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { forgetReturn } from "../ui/list-memory";

export function TabBar() {
  const [active, setActive] = useState<number | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const openPage = (path: string) => {
    forgetReturn();
    router.push(path);
  };

  useEffect(() => {
    if (pathname === "/top") {
      setActive(1);
    } else if (pathname === "/map") {
      setActive(2);
    } else if (pathname === "/bookmark") {
      setActive(3);
    }
  }, [pathname]);

  return (
    <nav className="app-bottom z-40 bg-beige box-shadow">
      <div className="flex h-14 gap-2 px-2">
        <button
          onClick={() => {
            setActive(1);
            openPage("/top");
          }}
          className={`h-12 my-1 flex-1 rounded-md ${
            active === 1 ? "bg-white shadow-md" : "bg-beige shadow-none"
          }`}
        >
          <img
            className="w-8 h-8 m-auto"
            src="/images/coffeeShopInner.png"
            alt="home"
          />
        </button>
        <button
          onClick={() => {
            setActive(2);
            openPage("/map");
          }}
          className={`h-12 my-1 flex-1 rounded-md ${
            active === 2 ? "bg-white shadow-md" : "bg-beige shadow-none"
          }`}
        >
          <img
            className="w-8 h-8 m-auto"
            src="/images/mapInner.png"
            alt="map"
          />
        </button>
        <button
          onClick={() => {
            setActive(3);
            openPage("/bookmark");
          }}
          className={`h-12 my-1 flex-1 rounded-md ${
            active === 3 ? "bg-white shadow-md" : "bg-beige shadow-none"
          }`}
        >
          <img
            className="w-8 h-8 m-auto"
            src="/images/bookmarkInner.png"
            alt="keep"
          />
        </button>
      </div>
    </nav>
  );
}

export default TabBar;

{
  /*setActive(3);
router.push("/bookmark");*/
}
