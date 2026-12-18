import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  a: ({ href, children, ...props }) => (
    <a href={href} className="font-semibold underline" {...props}>
      {children}
    </a>
  ),
};
