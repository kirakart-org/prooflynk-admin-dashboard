export const FEEDBACK_CATEGORIES = [
  { value: "feature_request", label: "Feature request" },
  { value: "bug_report", label: "Bug report" },
  { value: "improvement", label: "Improvement" },
  { value: "user_experience", label: "User experience" },
  { value: "other", label: "Other" },
] as const;

export function formatFeedbackCategory(category: string | null | undefined) {
  if (!category) return "Uncategorized";
  const known = FEEDBACK_CATEGORIES.find((item) => item.value === category);
  if (known) return known.label;
  return category.replaceAll("_", " ");
}

export function getMostRequestedCategory(
  distribution: Record<string, number> | undefined,
) {
  if (!distribution) return null;
  const entries = Object.entries(distribution).filter(([, count]) => count > 0);
  if (entries.length === 0) return null;
  entries.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return {
    category: entries[0][0],
    count: entries[0][1],
  };
}

export function previewMessage(message: string | null | undefined, length = 72) {
  if (!message) return "—";
  const trimmed = message.trim();
  if (trimmed.length <= length) return trimmed;
  return `${trimmed.slice(0, length).trimEnd()}…`;
}

export function formatRating(rating: number | null | undefined) {
  if (rating === null || rating === undefined) return "Unrated";
  return `${rating} / 5`;
}
