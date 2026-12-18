import { describe, expect, it } from "vitest";

import { getAdjacentPosts, getSeriesPosts } from "@/lib/postNavigation";

const postsNewestFirst = [
  { slug: "c", createdAt: "2026.03.01" },
  { slug: "b", createdAt: "2026.02.01" },
  { slug: "a", createdAt: "2026.01.01" },
];

describe("getAdjacentPosts", () => {
  it("가운데 글은 더 최근 글을 newer, 더 오래된 글을 older로 돌려준다", () => {
    const { newer, older } = getAdjacentPosts(postsNewestFirst, "b");

    expect(newer?.slug).toBe("c");
    expect(older?.slug).toBe("a");
  });

  it("가장 최근 글에는 newer가, 가장 오래된 글에는 older가 없다", () => {
    expect(getAdjacentPosts(postsNewestFirst, "c").newer).toBeUndefined();
    expect(getAdjacentPosts(postsNewestFirst, "a").older).toBeUndefined();
  });

  it("목록에 없는 글이면 빈 객체를 돌려준다", () => {
    expect(getAdjacentPosts(postsNewestFirst, "none")).toEqual({});
  });
});

describe("getSeriesPosts", () => {
  const posts = [
    { slug: "s2", series: "제작기", createdAt: "2024.02.01" },
    { slug: "x", createdAt: "2024.03.01" },
    { slug: "s1", series: "제작기", createdAt: "2023.08.28" },
    { slug: "y", series: "다른 연재", createdAt: "2024.01.01" },
    { slug: "s3", series: "제작기", createdAt: "2026.07.24" },
  ];

  it("같은 연재의 글만 오래된 순으로 돌려준다", () => {
    expect(getSeriesPosts(posts, "제작기").map((post) => post.slug)).toEqual(["s1", "s2", "s3"]);
  });

  it("연재가 없으면 빈 배열을 돌려준다", () => {
    expect(getSeriesPosts(posts, undefined)).toEqual([]);
  });
});
