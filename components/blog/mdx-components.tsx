import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Link from "next/link";

const IMAGE_DIMS: Record<string, [number, number]> = {
  "/blog/diagram-leap-second.svg": [880, 360],
};

export const mdxComponents: MDXComponents = {
  a: ({ href, children, ...rest }) => {
    if (!href) return <span {...rest}>{children}</span>;
    const external = /^https?:\/\//.test(href);
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="dh-inline-link"
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className="dh-inline-link" {...rest}>
        {children}
      </Link>
    );
  },
  img: (props) => {
    const { src, alt, width, height } = props;
    if (!src || typeof src !== "string") return null;
    const isSvg = src.endsWith(".svg");
    const fallback = IMAGE_DIMS[src] ?? [960, 540];
    const w = typeof width === "number" && width > 0 ? width : fallback[0];
    const h = typeof height === "number" && height > 0 ? height : fallback[1];
    return (
      <figure className="dh-prose-figure">
        <Image
          src={src}
          alt={alt ?? ""}
          width={w}
          height={h}
          unoptimized={isSvg}
          className="dh-prose-img"
        />
        {alt ? (
          <figcaption className="dh-prose-caption">{alt}</figcaption>
        ) : null}
      </figure>
    );
  },
  h2: ({ id, children, ...rest }) => (
    <h2 id={id} className="dh-prose-h2" {...rest}>
      {children}
    </h2>
  ),
  h3: ({ id, children, ...rest }) => (
    <h3 id={id} className="dh-prose-h3" {...rest}>
      {children}
    </h3>
  ),
  h4: ({ id, children, ...rest }) => (
    <h4 id={id} className="dh-prose-h4" {...rest}>
      {children}
    </h4>
  ),
  p: ({ children, ...rest }) => (
    <p className="dh-prose-p" {...rest}>
      {children}
    </p>
  ),
  ul: ({ children, ...rest }) => (
    <ul className="dh-prose-ul" {...rest}>
      {children}
    </ul>
  ),
  ol: ({ children, ...rest }) => (
    <ol className="dh-prose-ol" {...rest}>
      {children}
    </ol>
  ),
  li: ({ children, ...rest }) => (
    <li className="dh-prose-li" {...rest}>
      {children}
    </li>
  ),
  blockquote: ({ children, ...rest }) => (
    <blockquote className="dh-prose-blockquote" {...rest}>
      {children}
    </blockquote>
  ),
  code: ({ children, ...rest }) => (
    <code className="dh-prose-code" {...rest}>
      {children}
    </code>
  ),
  pre: ({ children, ...rest }) => (
    <pre className="dh-prose-pre" {...rest}>
      {children}
    </pre>
  ),
  hr: (props) => <hr className="dh-prose-hr" {...props} />,
  strong: ({ children, ...rest }) => (
    <strong className="font-semibold" {...rest}>
      {children}
    </strong>
  ),
};
