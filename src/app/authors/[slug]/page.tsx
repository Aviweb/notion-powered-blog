import { AuthorCardCompact } from "@/components/AuthorCard";
import BlogPost from "@/components/BlogPost";
import { D1 } from "@/components/Description";
import { H1 } from "@/components/Heading";
import { HorizontalBorder } from "@/components/HorizontalBorder";
// import { getAuthors, getAuthorDetails, getAuthorPosts } from "@/lib/notion";
import { log } from "console";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Post } from "@/lib/types";

export const revalidate = 3600; // Revalidate every hour

export async function generateStaticParams() {
  const { authors } = { authors: [{ id: "some id" }] };
  return authors.map((author) => ({
    slug: author.id,
  }));
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const { slug } = await params;
    // const author = await getAuthorDetails(slug);

    if (true) {
      notFound();
    }

    // const { posts } = await getAuthorPosts(slug);

    return <div className="container py-8 px-16"></div>;
  } catch (error) {
    console.error("Error fetching author:", error);
    notFound();
  }
}
