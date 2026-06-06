import { cn } from "@/lib/utils";
import React from "react";
import { H1 } from "./Heading";
import { AuthorBar } from "./BlogPost2";
import { Badge } from "./ui/badge";

interface FeaturedPostProps {
  className?: string;
  title: string;
  description: string;
  authorName: string | undefined;
  authorAvatarUrl: string | undefined | null;
  publishedDate: string | undefined;
  imageUrl: string | undefined | null;
}

const FeaturedPost: React.FC<FeaturedPostProps> = ({
  className = "",
  title,
  description,
  authorAvatarUrl,
  authorName,
  publishedDate,
  imageUrl,
}) => {
  console.log(description);
  return (
    <div
      className={cn(
        className,
        "w-full flex-col md:flex-row flex gap-5  items-center"
      )}
    >
      <img
        src={imageUrl ?? "https://placehold.co/600x400"}
        alt=""
        className="md:w-[60%] max-h-75 p-2 md:p-4 rounded-[2.5rem] bg-cover"
      />
      <div className="md:w-[40%] py-4 px-8 md:px-0 md:pr-4">
        <div className="space-y-1">
          <div className="space-y-2 min-h-29">
            <Badge className="rounded-full px-3 py-0.75 bg-indigo-50 text-indigo-700 text-xs font-medium">
              Featured
            </Badge>
            <H1 styles="line-clamp-3 ">{title}</H1>
            <p className="font-medium text-gray-500 line-clamp-2 text-justify">
              {description}
            </p>
          </div>

          <AuthorBar
            authorAvatarUrl={
              authorAvatarUrl ?? "https://picsum.photos/id/237/200/300"
            }
            authorName={authorName ?? "Unknown"}
          />
        </div>
      </div>
    </div>
  );
};

export default FeaturedPost;
