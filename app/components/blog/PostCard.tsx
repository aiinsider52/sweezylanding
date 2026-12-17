import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import css from "./blog.module.css";

export type PostCardData = {
  href: string;
  image: string;
  alt: string;
  title: string;
  badge?: string;
  description?: string;
  date?: string;
  dateText?: string;
  minutes?: string;
};

/** Photo card for the blog feed and "continue reading": photo, badge, meta, title, short text. */
export function PostCard({ post, cta, as: Heading = "h2", sizes }: {
  post: PostCardData; cta: ReactNode; as?: "h2" | "h3"; sizes?: string;
}) {
  return (
    <Link href={post.href} className={css.card}>
      <div className={css.photo}>
        <Image
          src={post.image}
          alt={post.alt}
          fill
          sizes={sizes ?? "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, (min-width: 1900px) 20vw, 25vw"}
        />
        {post.badge ? <span className={css.badge}>{post.badge}</span> : null}
      </div>
      <div className={css.body}>
        {post.dateText || post.minutes ? (
          <span className={css.meta}>
            {post.date && post.dateText ? <time dateTime={post.date}>{post.dateText}</time> : null}
            {post.minutes ? <span>{post.minutes}</span> : null}
          </span>
        ) : null}
        <Heading className={css.title}>{post.title}</Heading>
        {post.description ? <p className={css.text}>{post.description}</p> : null}
        <span className={css.more}>{cta} <span aria-hidden="true">↗</span></span>
      </div>
    </Link>
  );
}
