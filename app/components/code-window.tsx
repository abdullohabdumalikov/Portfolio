type Token = { text: string; tone?: "key" | "str" | "fn" };

const lines: Token[][] = [
  [
    { text: "export async function ", tone: "key" },
    { text: "POST", tone: "fn" },
    { text: "(" },
  ],
  [{ text: "  request: NextRequest," }],
  [{ text: ") {" }],
  [{ text: "  const ", tone: "key" }, { text: "parsed = contactSchema.safeParse(" }],
  [{ text: "    await request.json()," }],
  [{ text: "  );" }],
  [],
  [{ text: "  const ", tone: "key" }, { text: "response = " }, { text: "await ", tone: "key" }, { text: "fetch(telegramUrl, {" }],
  [{ text: "    method: " }, { text: '"POST"', tone: "str" }, { text: "," }],
  [{ text: "    body: JSON.stringify(telegramMessage)," }],
  [{ text: "  });" }],
  [],
  [{ text: "  if ", tone: "key" }, { text: "(!response.ok) {" }],
  [{ text: "    return ", tone: "key" }, { text: "sendWithResend(parsed.data);" }],
  [{ text: "  }" }],
  [],
  [{ text: "  return ", tone: "key" }, { text: "Response.json(" }, { text: "{ success: true }", tone: "str" }],
  [{ text: "  );" }],
  [{ text: "}" }],
];

export function CodeWindow() {
  return (
    <figure className="code-card" aria-label="TypeScript source from the contact endpoint">
      <div className="code-head">
        <span className="code-file">app/api/contact/route.ts</span>
        <span className="code-lang">TypeScript</span>
      </div>
      <div className="code-body">
        {lines.map((line, index) => (
          <div className="code-line" key={index}>
            <span className="code-n">{index + 1}</span>
            <span className="code-t">
              {line.map((token, tokenIndex) => (
                <span key={tokenIndex} className={token.tone ? `tk-${token.tone}` : undefined}>
                  {token.text}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </figure>
  );
}
