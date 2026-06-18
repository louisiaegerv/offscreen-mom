"use client";

import { useState, useRef } from "react";
import { Heading } from "@/components/atoms/Heading";
import { ActivityFilter } from "@/components/organisms/ActivityFilter";
import { ActivityResult } from "@/components/organisms/ActivityResult";
import { useActivityFilter } from "@/hooks/useActivityFilter";
import { Activity } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/organisms/Dialog";
import { AdSensePlaceholder } from "@/components/molecules/AdSensePlaceholder";

export default function ActivityGeneratorPage({
  activities,
}: {
  activities: Activity[];
}) {
  const [showResults, setShowResults] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const filter = useActivityFilter(activities);

  function handleFind() {
    setShowResults(true);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  function handleReset() {
    filter.reset();
    setShowResults(false);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Heading as="h1" className="mb-4 text-center">Activity Generator</Heading>
      <p className="mx-auto mb-10 max-w-2xl text-center text-muted-foreground">
        Select your child&apos;s age, location, available time, and materials to get a
        curated screen-free activity idea.
      </p>

      <ActivityFilter
        ages={filter.ages}
        toggleAge={filter.toggleAge}
        location={filter.location}
        setLocation={filter.setLocation}
        time={filter.time}
        setTime={filter.setTime}
        materials={filter.materials}
        setMaterials={filter.setMaterials}
        onFind={handleFind}
        onReset={handleReset}
      />

      {showResults && (
        <div ref={resultRef} className="mt-10 space-y-6">
          <Heading as="h2" className="text-2xl">
            {filter.filtered.length} idea{filter.filtered.length !== 1 ? "s" : ""} found
          </Heading>
          {filter.filtered.length > 0 ? (
            filter.filtered.map((activity) => (
              <ActivityResult
                key={activity.id}
                activity={activity}
                showDisclaimer={() => setDisclaimerOpen(true)}
              />
            ))
          ) : (
            <p className="text-muted-foreground">
              No activities match those filters. Try relaxing one of your choices.
            </p>
          )}
          <AdSensePlaceholder className="h-32 w-full" />
        </div>
      )}

      <Dialog open={disclaimerOpen} onOpenChange={setDisclaimerOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Safety Disclaimer</DialogTitle>
            <DialogDescription>
              Activities are curated suggestions, not professional advice. Always
              supervise children, check materials for age-appropriateness, and use your
              own judgment. Adult supervision is required for small parts, hot surfaces,
              outdoor play near roads or water, and any activity involving tools.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
