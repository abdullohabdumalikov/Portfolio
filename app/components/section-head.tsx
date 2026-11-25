const STOPWORDS = new Set([
  "with",
  "in",
  "and",
  "of",
  "the",
  "for",
  "to",
  "va",
  "bilan",
  "uchun",
  "и",
  "с",
  "в",
  "на",
  "по",
  "для",
]);

function splitTitle(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return { lead: "", accent: title.trim() };

  let index = words.length - 1;
  const last = words[index].replace(/[.,!?;:]+$/, "").toLowerCase();
  if (STOPWORDS.has(last) && index > 0) index -= 1;

  return {
    lead: words.slice(0, index).join(" "),
    accent: words.slice(index).join(" "),
  };
}

export function AccentTitle({ text }: { text: string }) {
  const { lead, accent } = splitTitle(text);

  return (
    <>
      {lead ? `${lead} ` : null}
      <span className="title-accent">{accent}</span>
    </>
  );
}

export function SectionHead({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="sec-head">
      <p className="sec-label">
        <span className="sec-index">{index}</span>
        <span>{label}</span>
      </p>
      <h2 className="sec-title">
        <AccentTitle text={title} />
      </h2>
      {intro ? <p className="sec-intro">{intro}</p> : null}
    </header>
  );
}
