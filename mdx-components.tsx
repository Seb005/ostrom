import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-ink mt-0 mb-6">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="font-serif text-2xl md:text-3xl font-medium tracking-tight text-ink mt-12 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-serif text-xl md:text-2xl font-medium text-ink mt-8 mb-3">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-ink/85 leading-relaxed my-4">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc pl-6 space-y-2 my-4 text-ink/85">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal pl-6 space-y-2 my-4 text-ink/85">{children}</ol>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-forest pl-6 italic text-ink/80 my-6 font-serif text-xl">
        {children}
      </blockquote>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-ink">{children}</strong>
    ),
    a: ({ children, href }) => (
      <a href={href} className="text-forest underline underline-offset-4 hover:text-ocre transition-colors">
        {children}
      </a>
    ),
    ...components,
  };
}
