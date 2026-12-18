import { comparePostDatesDescending } from "@/lib/dates";

/**
 * 최신순으로 정렬된 글 목록에서 slug 글의 바로 이전 글(더 오래된 글)과 다음 글(더 최근 글)을 찾는다.
 */
export function getAdjacentPosts<T extends { slug: string }>(
  postsNewestFirst: T[],
  slug: string,
): { older?: T; newer?: T } {
  const index = postsNewestFirst.findIndex((post) => post.slug === slug);

  if (index === -1) {
    return {};
  }

  return {
    newer: postsNewestFirst[index - 1],
    older: postsNewestFirst[index + 1],
  };
}

/**
 * 같은 연재(series)의 글을 오래된 순(1편부터)으로 돌려준다. 연재가 없으면 빈 배열.
 */
export function getSeriesPosts<T extends { series?: string; createdAt: string }>(
  posts: T[],
  series: string | undefined,
): T[] {
  if (!series) {
    return [];
  }

  return posts
    .filter((post) => post.series === series)
    .sort((left, right) => comparePostDatesDescending(right.createdAt, left.createdAt));
}
