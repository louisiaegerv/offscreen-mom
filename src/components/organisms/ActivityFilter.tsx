"use client";

import { Button } from "@/components/atoms/Button";
import { Select } from "@/components/atoms/Select";
import { Pill } from "@/components/atoms/Pill";
import {
  AGE_OPTIONS,
  LOCATION_OPTIONS,
  TIME_OPTIONS,
} from "@/lib/constants/site";

export function ActivityFilter({
  ages,
  toggleAge,
  location,
  setLocation,
  time,
  setTime,
  materials,
  setMaterials,
  onFind,
  onReset,
}: {
  ages: string[];
  toggleAge: (age: string) => void;
  location: string;
  setLocation: (val: string) => void;
  time: string;
  setTime: (val: string) => void;
  materials: string;
  setMaterials: (val: string) => void;
  onFind: () => void;
  onReset: () => void;
}) {
  return (
    <div className="space-y-6 rounded-2xl bg-cream p-6 md:p-8">
      <div>
        <label className="mb-2 block text-sm font-medium">Ages</label>
        <div className="flex flex-wrap gap-2">
          {AGE_OPTIONS.map((age) => (
            <button
              key={age}
              type="button"
              onClick={() => toggleAge(age)}
              className="focus:outline-none"
            >
              <Pill active={ages.includes(age)}>{age}</Pill>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <label htmlFor="location" className="mb-2 block text-sm font-medium">Location</label>
          <Select
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Any</option>
            {LOCATION_OPTIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc.charAt(0).toUpperCase() + loc.slice(1)}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <label htmlFor="time" className="mb-2 block text-sm font-medium">Time</label>
          <Select id="time" value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="">Any</option>
            {TIME_OPTIONS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </Select>
        </div>
        <div>
          <label htmlFor="materials" className="mb-2 block text-sm font-medium">
            Materials
          </label>
          <Select
            id="materials"
            value={materials}
            onChange={(e) => setMaterials(e.target.value)}
          >
            <option value="">Any</option>
            <option value="paper">Paper</option>
            <option value="chalk">Chalk</option>
            <option value="box">Cardboard box</option>
            <option value="book">Books</option>
            <option value="bin">Bin/Sensory</option>
          </Select>
        </div>
      </div>

      <div className="flex gap-4">
        <Button onClick={onFind}>Find Activities</Button>
        <Button variant="outline" onClick={onReset}>Reset</Button>
      </div>
    </div>
  );
}
