import { useCallback, useMemo, useRef } from "react";
import CategoryTabs from "@/components/react/CategoryTabs";
import PostCard from "@/components/react/PostCard";
import { useCategorySearchParam } from "@/components/react/useCategorySearchParam";
import { CATEGORY_ALL } from "@/constants";
import type { ResponsivePostCardData } from "@/lib/posts";

interface PostsListProps {
  posts: ResponsivePostCardData[];
  categories: string[];
}

export default function PostsList({ posts, categories }: PostsListProps) {
  const listRootRef = useRef<HTMLDivElement>(null);
  const { selectedCategory, setCategorySearchParam } = useCategorySearchParam(categories);

  const handleCategorySelect = useCallback(
    (category: string) => {
      setCategorySearchParam(category);
      listRootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [setCategorySearchParam],
  );

  const filteredPosts = useMemo(
    () =>
      posts.filter(
        (post) => selectedCategory === CATEGORY_ALL || post.category === selectedCategory,
      ),
    [posts, selectedCategory],
  );

  return (
    <div ref={listRootRef} className="mt-8">
      <CategoryTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategorySelect}
      />
      <ul className="mt-4 grid list-none grid-cols-1 divide-y divide-(--border-color) p-0 md:grid-cols-2 md:gap-6 md:divide-y-0 lg:grid-cols-3 md:mt-8">
        {filteredPosts.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </div>
  );
}
