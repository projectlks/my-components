"use client";

import BackBtn from "@/comp/BackBtn";
import { useViewContext } from "@/context/ViewContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProjectFullScreenView() {
  const { component } = useViewContext();
  const router = useRouter();

  useEffect(() => {
    if (!component) {
      // history နဲ့ပြန်မရသေးရင် home page သို့ redirect
      if (window.history.length > 1) {
        router.back();
      } else {
        router.replace("/"); // home page သို့ redirect
      }
    }
  }, [component, router]);

  if (!component) return null;

  return (
    <div className="w-screen h-screen bg-white dark:bg-gray-950 overflow-auto">
      <div className="absolute top-4 left-4">
        <BackBtn />
      </div>

      <div>{component}</div>
    </div>
  );
}
