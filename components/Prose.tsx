import Markdown from "react-markdown";

/** Renders a Markdown fragment from content/ with the site's text styles. */
export function Prose({ markdown }: { markdown: string }) {
  return (
    <div className="space-y-4">
      <Markdown
        components={{
          p: ({ children }) => <p>{children}</p>,
          ul: ({ children }) => <ul className="list-disc space-y-2 pl-5">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal space-y-2 pl-5">{children}</ol>,
          strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
          a: ({ href, children }) => (
            <a href={href} className="text-accent underline underline-offset-4 hover:text-accent-hover">
              {children}
            </a>
          ),
          code: ({ children }) => (
            <code className="rounded bg-accent-soft px-1 py-0.5 text-[0.9em]">{children}</code>
          ),
        }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}
