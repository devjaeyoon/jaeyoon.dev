import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";

type HeadingTag = "h1" | "h2" | "h3";

/** 소제목으로 바로 가는 '#' 링크('#'은 CSS로 그린다). 목차와 같은 이동을 마우스로만 주는 보조 링크라 Tab 순서·보조기기에서 뺀다. */
function HeadingAnchor({ id }: { id: string }) {
  // biome-ignore lint/a11y/useAnchorContent: 일부러 aria-hidden으로 보조기기에서 뺀 보조 링크다
  return <a href={`#${id}`} className="heading-anchor" aria-hidden="true" tabIndex={-1} />;
}

function createHeading(Tag: HeadingTag) {
  return function Heading({ id, children, ...props }: ComponentPropsWithoutRef<HeadingTag>) {
    return (
      <Tag id={id} {...props}>
        {children}
        {id && <HeadingAnchor id={id} />}
      </Tag>
    );
  };
}

export const mdxComponents: MDXComponents = {
  a: ({ href, children, ...props }) => (
    <a href={href} className="font-semibold underline" {...props}>
      {children}
    </a>
  ),
  h1: createHeading("h1"),
  h2: createHeading("h2"),
  h3: createHeading("h3"),
};
