import { StarFilledIcon, StarIcon } from "@/icons";
import { cn } from "@/utils";

export default function RatingStars({
  rating,
}: {
  rating: number | null | undefined;
}) {
  if (rating === null || rating === undefined) {
    return <span className="text-sm text-slate-400">Unrated</span>;
  }

  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < rating;
        const Icon = filled ? StarFilledIcon : StarIcon;
        return (
          <Icon
            key={index}
            className={cn(
              "size-3.5",
              filled ? "text-amber-400" : "text-slate-600",
            )}
          />
        );
      })}
    </span>
  );
}
