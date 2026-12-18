import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

import { postDateSchema } from "@/lib/dates";

const posts = defineCollection({
  loader: glob({ pattern: ["**/*.mdx", "!company/**"], base: "./content" }),
  schema: ({ image }) =>
    z.object({
      slug: z
        .string()
        .regex(
          /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
          "Slug must use lowercase letters, numbers, and hyphens",
        ),
      title: z.string(),
      description: z.string(),
      thumbnail: image().optional(),
      category: z.string(),
      // 연재 이름. 같은 값을 가진 글끼리 날짜순으로 묶여 글 끝에 시리즈 목록이 보인다.
      series: z.string().optional(),
      createdAt: postDateSchema,
      // 홈 '대표 글'에 보일 글. 3개까지 날짜순으로 보인다.
      recommended: z.boolean().optional().default(false),
    }),
});

const about = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./about" }),
  schema: z.object({
    category: z.string(),
  }),
});

export const collections = { posts, about };
