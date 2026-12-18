import type { ResponsivePostCardData } from "@/lib/posts";

interface PostCardProps {
  post: ResponsivePostCardData;
  titleAs?: "h2" | "h3";
}

/**
 * 768px 미만에서는 오른쪽에 작은 썸네일이 붙는 가로형 행, 그 이상에서는 세로 카드로 보인다.
 * 목록(ul > li)은 쓰는 쪽에서 감싼다.
 */
export default function PostCard({ post, titleAs: Title = "h2" }: PostCardProps) {
  return (
    <a
      href={`/posts/${post.slug}/`}
      className="group flex h-full gap-4 py-5 md:flex-col md:gap-0 md:overflow-hidden md:rounded-[20px] md:bg-(--card-bg) md:py-0 md:shadow-[0_15px_30px_0_rgba(0,0,0,0.05)] md:isolate md:dark:bg-gray-700"
    >
      <div className="order-last aspect-[3/2] w-28 shrink-0 self-start overflow-hidden rounded-lg bg-gray-200 isolate md:order-none md:aspect-[2/1] md:w-full md:rounded-none md:border-b md:border-(--border-color) dark:bg-gray-600">
        {post.thumbnail && (
          <img
            src={post.thumbnail.src}
            srcSet={post.thumbnail.srcSet}
            sizes={post.thumbnail.sizes}
            width={post.thumbnail.width}
            height={post.thumbnail.height}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
            loading="lazy"
          />
        )}
      </div>
      <div className="min-w-0 flex-1 md:flex md:flex-col md:p-6">
        <p className="truncate text-[13px] leading-5 font-semibold">{post.category}</p>
        <Title className="mt-1 line-clamp-2 text-[17px] leading-6 font-bold tracking-tight underline-offset-4 group-hover:underline md:text-[19px] md:leading-7">
          {post.title}
        </Title>
        <p className="mt-1.5 line-clamp-1 text-sm leading-5 text-muted md:mt-2 md:line-clamp-2 md:leading-6">
          {post.description}
        </p>
        <p className="mt-2 text-[13px] leading-5 font-medium text-muted md:mt-auto md:pt-4">
          {post.createdAt}
        </p>
      </div>
    </a>
  );
}
