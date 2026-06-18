"use client";

import { useState, useMemo } from "react";
import { Activity } from "@/types";

export function useActivityFilter(allActivities: Activity[]) {
  const [ages, setAges] = useState<string[]>([]);
  const [location, setLocation] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [materials, setMaterials] = useState<string>("");

  const filtered = useMemo(() => {
    return allActivities.filter((activity) => {
      const ageMatch = ages.length === 0 || ages.some((a) => activity.ages.includes(a));
      const locationMatch =
        !location || activity.location === location || activity.location === "both";
      const timeMatch = !time || activity.time === time;
      const materialsMatch =
        !materials ||
        activity.materials.some((m) => m.toLowerCase().includes(materials.toLowerCase()));
      return ageMatch && locationMatch && timeMatch && materialsMatch;
    });
  }, [allActivities, ages, location, time, materials]);

  function toggleAge(age: string) {
    setAges((prev) =>
      prev.includes(age) ? prev.filter((a) => a !== age) : [...prev, age]
    );
  }

  function reset() {
    setAges([]);
    setLocation("");
    setTime("");
    setMaterials("");
  }

  return {
    ages,
    toggleAge,
    location,
    setLocation,
    time,
    setTime,
    materials,
    setMaterials,
    filtered,
    reset,
  };
}
