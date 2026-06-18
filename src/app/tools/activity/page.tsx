import { getAllActivities } from "@/lib/db/queries/activities";
import ActivityPageClient from "@/components/templates/ActivityPageClient";

export const metadata = {
  title: "Activity Generator",
  description: "Find fun, age-appropriate screen-free activity ideas in seconds.",
};

export default async function ActivityPage() {
  const activities = await getAllActivities();
  return <ActivityPageClient activities={activities} />;
}
