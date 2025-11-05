"use client";
import { useEffect, useState } from "react";

type DeviceType = "ios" | "android" | "web";

export function useDevice() {
  const [device, setDevice] = useState<DeviceType>("web");

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();

    console.log(ua);

    let detected: DeviceType = "web";

    if (/android/.test(ua)) {
      detected = "android";
    } else if (/iphone|ipad|ipod/.test(ua)) {
      detected = "ios";
    }

    setDevice(detected);
    localStorage.setItem("device", detected);
  }, []);

  return device;
}
