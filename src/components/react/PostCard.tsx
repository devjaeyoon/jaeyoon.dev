import type { ResponsivePostCardData } from "@/lib/posts";

interface PostCardProps {
  post: ResponsivePostCardData;
  titleAs?: "h2" | "h3";
}

export default function PostCard({ post, titleAs: Title = "h2" }: PostCardProps) {
  return (
    <li className="mt-[30px] h-[380px] w-full list-none overflow-hidden rounded-[20px] bg-(--card-bg) text-left shadow-[0_15px_30px_0_rgba(0,0,0,0.05)] isolate dark:bg-gray-700">
      <a href={`/posts/${post.slug}/`} className="block h-full">
        <div className="h-[210px] w-full overflow-hidden">
          {post.thumbnail ? (
            <img
              src={post.thumbnail.src}
              srcSet={post.thumbnail.srcSet}
              sizes={post.thumbnail.sizes}
              width={post.thumbnail.width}
              height={post.thumbnail.height}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="h-full w-full bg-gray-200 dark:bg-gray-600" />
          )}
        </div>
        <div className="h-[170px] w-full px-[26px] pt-[26px] pb-[22px]">
          <p className="truncate text-[13px] font-semibold leading-4 tracking-[-1px]">
            {post.category}
          </p>
          <Title className="mt-1.5 line-clamp-2 h-14 text-[19px] font-bold leading-7 tracking-[-1px]">
            {post.title}
          </Title>
          <p className="mt-[22px] truncate text-[13px] font-medium leading-4 text-muted">
            {post.createdAt}
          </p>
        </div>
      </a>
    </li>
  );
}
