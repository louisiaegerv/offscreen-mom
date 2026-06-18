import { db } from "../index";
import { activities } from "../schema";
import { Activity } from "@/types";

export async function getAllActivities(): Promise<Activity[]> {
  return db.select().from(activities);
}
