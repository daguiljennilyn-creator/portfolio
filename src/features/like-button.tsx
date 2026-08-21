import { useState } from "react";
import { cn } from "../lib/cn";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(12);

  const handleClick = () => {
    setLiked(!liked);
    setCount(liked ? count - 1 : count + 1);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-colors",
        liked
          ? "bg-indigo-600 text-white border-indigo-600"
          : "bg-white text-gray-600 border-gray-300 hover:border-indigo-400"
      )}
    >
      <span>{liked ? "❤️" : "🤍"}</span>
      <span className="text-sm font-medium">{count} Likes</span>
    </button>
  );
}