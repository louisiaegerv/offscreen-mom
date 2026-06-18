"use client";

import { Activity } from "@/types";
import { Pill } from "@/components/atoms/Pill";
import { Check, ExternalLink, AlertCircle } from "lucide-react";
import Link from "next/link";

export function ActivityResult({
  activity,
  showDisclaimer,
}: {
  activity: Activity;
  showDisclaimer: () => void;
}) {
  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm md:p-8">
      <div className="mb-4 flex flex-wrap gap-2">
        {activity.ages.map((age) => (
          <Pill key={age}>{age}</Pill>
        ))}
        <Pill>{activity.location}</Pill>
        <Pill>{activity.time}</Pill>
      </div>
      <h3 className="mb-2 font-serif text-2xl font-semibold">{activity.title}</h3>
      {activity.quote && (
        <p className="mb-6 italic text-muted-foreground">&ldquo;{activity.quote}&rdquo;</p>
      )}
      <ul className="mb-6 space-y-3">
        {activity.steps.map((step, i) => (
          <li key={i} className="flex gap-3 border-l-4 border-sage pl-4">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
            <span>{step}</span>
          </li>
        ))}
      </ul>
      {activity.affiliateLink && (
        <Link
          href={activity.affiliateLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-4 inline-flex items-center gap-2 text-sage hover:underline"
        >
          Shop related supplies <ExternalLink className="h-4 w-4" />
        </Link>
      )}
      <button
        onClick={showDisclaimer}
        className="mt-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-sage"
      >
        <AlertCircle className="h-4 w-4" /> Safety disclaimer
      </button>
    </div>
  );
}
