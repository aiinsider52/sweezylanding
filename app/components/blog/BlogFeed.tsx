"use client";

import { useMemo, useState } from "react";
import k from "../kit/kit.module.css";
import css from "./blog.module.css";
import { PostCard, type PostCardData } from "./PostCard";

export type FeedPost = PostCardData & { slug: string; topic: string };

/**
 * The blog grid with category chips. Every post is rendered on the server;
 * the chips only narrow the list in the browser.
 */
export function BlogFeed({ posts, readMore, allLabel, label }: {
  posts: FeedPost[]; readMore: string; allLabel: string; label: string;
}) {
  const [topic, setTopic] = useState<string | null>(null);
  const topics = useMemo(() => {
    const seen = new Map<string, { label: string; count: number }>();
    for (const post of posts) {
      const entry = seen.get(post.topic);
      if (entry) entry.count += 1;
      else seen.set(post.topic, { label: post.badge ?? post.topic, count: 1 });
    }
    return Array.from(seen.entries()).sort((a, b) => b[1].count - a[1].count);
  }, [posts]);
  const visible = topic ? posts.filter((post) => post.topic === topic) : posts;

  return (
    <>
      {topics.length > 1 ? (
        <div className={`${k.chips} ${css.filters}`} role="group" aria-label={label}>
          <button type="button" className={k.chip} aria-pressed={topic === null} onClick={() => setTopic(null)}>
            {allLabel} <small>{posts.length}</small>
          </button>
          {topics.map(([key, entry]) => (
            <button
              key={key}
              type="button"
              className={k.chip}
              aria-pressed={topic === key}
              onClick={() => setTopic(topic === key ? null : key)}
            >
              {entry.label} <small>{entry.count}</small>
            </button>
          ))}
        </div>
      ) : null}
      <ul className={css.grid}>
        {visible.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} cta={readMore} />
          </li>
        ))}
      </ul>
    </>
  );
}
