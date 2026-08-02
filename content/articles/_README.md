# Writing workflow

1. Copy `_template.md` to a lowercase, hyphenated filename such as `operating-gpu-workloads.md`.
2. Complete the frontmatter and write the article in Markdown.
3. Keep `published: false` while drafting. Drafts are visible with `npm run dev` but excluded from production and the sitemap.
4. Preview the article at `/writing/<filename-without-.md>`.
5. Run `npm run lint` and `npm run build`.
6. Change `published` to `true`, update the date, and merge the change to publish through Vercel.

## Supported formatting

- Headings, paragraphs, emphasis, links, blockquotes, ordered and unordered lists
- Tables, task lists, and fenced code blocks through GitHub Flavored Markdown
- Images placed under `public/images/articles/` and referenced as `/images/articles/file-name.jpg`

## Editorial checklist

- Do not use em dashes. Rewrite the sentence with commas, periods, or conjunctions
- Remove employer-confidential names, data, endpoints, screenshots, and metrics
- Explain the problem, constraints, decisions, tradeoffs, and outcomes
- Define acronyms on first use
- Use descriptive link text and image alt text
- Avoid claims that cannot be supported publicly
- Keep one clear idea per section and finish with practical takeaways
