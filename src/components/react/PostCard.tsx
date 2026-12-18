import type { ResponsivePostCardData } from "@/lib/posts";

interface PostCardProps {
  post: ResponsivePostCardData;
  titleAs?: "h2" | "h3";
  /**
   * responsive: 768px 미만에서는 오른쪽에 작은 썸네일이 붙는 가로형 행, 그 이상에서는 세로 카드.
   * card: 화면 크기와 상관없이 세로 카드 (홈 '대표 글').
   */
  layout?: "responsive" | "card";
}

const LAYOUT_CLASSES = {
  responsive: {
    root: "flex h-full gap-4 py-5 md:flex-col md:gap-0 md:overflow-hidden md:rounded-[20px] md:bg-(--card-bg) md:py-0 md:shadow-[0_15px_30px_0_rgba(0,0,0,0.05)] md:isolate md:dark:bg-gray-700",
    thumbnail:
      "order-last aspect-[3/2] w-28 shrink-0 self-start rounded-lg md:order-none md:aspect-[2/1] md:w-full md:rounded-none md:border-b md:border-(--border-color)",
    body: "min-w-0 flex-1 md:flex md:flex-col md:p-6",
    description: "mt-1.5 line-clamp-1 md:mt-2 md:line-clamp-2",
    date: "mt-2 md:mt-auto md:pt-4",
  },
  card: {
    root: "flex h-full flex-col overflow-hidden rounded-[20px] bg-(--card-bg) shadow-[0_15px_30px_0_rgba(0,0,0,0.05)] isolate dark:bg-gray-700",
    thumbnail: "aspect-[2/1] w-full border-b border-(--border-color)",
    body: "flex flex-1 flex-col p-5 md:p-6",
    description: "mt-2 line-clamp-2",
    date: "mt-auto pt-4",
  },
} as const;

export default function PostCard({
  post,
  titleAs: Title = "h2",
  layout = "responsive",
}: PostCardProps) {
  const classes = LAYOUT_CLASSES[layout];

  return (
    <a href={`/posts/${post.slug}/`} className={`group ${classes.root}`}>
      <div className={`overflow-hidden bg-gray-200 isolate dark:bg-gray-600 ${classes.thumbnail}`}>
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
      <div className={classes.body}>
        <p className="truncate text-[13px] leading-5 font-semibold">{post.category}</p>
        <Title className="mt-1 line-clamp-2 text-[17px] leading-6 font-bold tracking-tight underline-offset-4 group-hover:underline md:text-[19px] md:leading-7">
          {post.title}
        </Title>
        <p className={`text-sm leading-5 text-muted md:leading-6 ${classes.description}`}>
          {post.description}
        </p>
        <p className={`text-[13px] leading-5 font-medium text-muted ${classes.date}`}>
          {post.createdAt}
        </p>
      </div>
    </a>
  );
}
