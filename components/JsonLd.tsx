/**
 * Server-rendered structured data. Kept out of the client bundle — crawlers
 * read the static HTML, so there is no reason to ship it twice.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Static, authored data only — nothing here comes from user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
