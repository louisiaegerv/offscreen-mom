import {
  COLORING_ACCESSORIES,
  COLORING_BACKGROUNDS,
  COLORING_CATEGORIES,
  COLORING_ORIENTATIONS,
  COLORING_PAGE_STYLES,
  COLORING_PAPER_SIZES,
  COLORING_SUBJECTS,
} from "@/lib/constants/coloringOptions";

export type ColoringFormData = {
  category: string;
  subject: string;
  accessory: string;
  background: string;
  pageStyle: string;
  paperSize: string;
  orientation: string;
};

export const SYSTEM_PROMPT =
  "Bold clean line drawing coloring page for children. Thick clean outlines. Generous white space inside each shape. Simple shapes. No tiny details. White background. Black outlines only. Child-safe content only. No violence, no adult themes, no scary imagery.";

export function buildPrompt(data: ColoringFormData): string {
  const subject =
    data.subject || COLORING_SUBJECTS[data.category]?.[0] || "friendly animal";
  const parts = [subject];

  if (data.accessory && data.accessory !== "None") {
    parts.push(data.accessory.toLowerCase());
  }

  if (data.background && data.background !== "No background") {
    parts.push(`${data.background.toLowerCase()} background`);
  }

  if (data.pageStyle && data.pageStyle !== "Simple") {
    parts.push(`${data.pageStyle.toLowerCase()} style`);
  }

  if (data.orientation && data.orientation !== "Portrait") {
    parts.push(`${data.orientation.toLowerCase()} orientation`);
  }

  const paperSize = data.paperSize ? `, paper size ${data.paperSize.toLowerCase()}` : "";

  return `${SYSTEM_PROMPT} ${parts.join(", ")}${paperSize}.`;
}

export function isValidColoringForm(data: ColoringFormData): boolean {
  return (
    COLORING_CATEGORIES.includes(data.category) &&
    COLORING_SUBJECTS[data.category]?.includes(data.subject) &&
    COLORING_ACCESSORIES.includes(data.accessory) &&
    COLORING_BACKGROUNDS.includes(data.background) &&
    COLORING_PAGE_STYLES.includes(data.pageStyle) &&
    COLORING_PAPER_SIZES.includes(data.paperSize) &&
    COLORING_ORIENTATIONS.includes(data.orientation)
  );
}
