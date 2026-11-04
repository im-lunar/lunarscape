import { markdownToHtml } from "./markdown";

const markdown = `
# Hello World

This is a **bold** statement.

## Features

- Markdown parsing
- HTML conversion
- GFM support

| Language | Type |
|---|---|
| TypeScript | Programming |
| Markdown | Markup |

- [x] Build parser
- [ ] Build reader

~~Old text~~
`;

async function main() {
  const html = await markdownToHtml(markdown);

  console.log(html);
}

main();