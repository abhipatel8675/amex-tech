type TocItem = { id: string; text: string };

// Built from each post's H2 headings at render time, so every post, old or new, gets one
// without any change to its content. Short posts (fewer than 3 sections) skip it.
export default function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length < 3) return null;

  return (
    <nav aria-label="Table of contents" className="blog-toc">
      <details open>
        <summary>Table of contents</summary>
        <ol>
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.text}</a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
