import { H1 } from "./Heading";
import { D2, D3 } from "./Description";
import { AuthorProfile } from "./AuthorCard";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type BlogPostProps = {
  title: string;
  description: string;
  authorName: string | undefined;
  authorAvatarUrl: string | undefined | null;
  publishedDate: string | undefined;
  imageUrl: string | undefined | null;
};

export default function BlogPost({
  title,
  description,
  authorName,
  authorAvatarUrl,
  publishedDate,
  imageUrl,
}: BlogPostProps) {
  return (
    <div className=" space-y-4">
      <div>
        <img
          src={imageUrl ?? "https://picsum.photos/seed/picsum/1600/900"}
          alt={title}
          className="w-full h-full aspect-video rounded-3xl object-cover border border-gray-100"
        />
      </div>
      <div className="space-y-1">
        <div className="space-y-1 min-h-29">
          <H1 styles="line-clamp-2">{title}</H1>
          <p className="font-medium text-gray-500 line-clamp-2">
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
  );
}

// TODO: create interface
export const AuthorBar = ({
  authorName,
  authorAvatarUrl,
}: {
  authorName: string;
  authorAvatarUrl: string;
}) => {
  return (
    <div className="flex justify-between py-4">
      <div className="flex items-center gap-2">
        <Image
          src={authorAvatarUrl}
          alt="Author_profile"
          width={38}
          height={38}
          className="aspect-square object-cover rounded-full"
        />
        <div className="flex flex-col ">
          <span className="m-0 leading-5">{authorName}</span>
          <span className="text-gray-500 leading-4 text-sm">5 min read</span>
        </div>
      </div>
      <button>
        <ArrowUpRight />
      </button>
    </div>
  );
};
