// Short list for the home page row. The full stories live on the Projects page.
// Titles, tags and facts match src/pages/CaseStudies.tsx.

export interface CaseSummary {
  rank: number;
  slug: string;
  tag: string;
  title: string;
  blurb: string;
}

export const caseSummaries: CaseSummary[] = [
  {
    rank: 1,
    slug: 'mcp-server',
    tag: 'Open source · MCP server · Live',
    title: "Sam's Market Research Agent",
    blurb:
      'Eleven read-only tools, no API key. Connect it to Claude, Grok or Gemini in 30 seconds.'
  },
  {
    rank: 2,
    slug: 'lh-payment-automation',
    tag: 'Davies Ember · Live in production',
    title: 'L&H Payment Automation',
    blurb:
      'AI reads invoices and forms, applies the rules, and sends only exceptions to a person.'
  },
  {
    rank: 3,
    slug: 'stock-research-bot',
    tag: "Side project · Sam's Stock Research Bot",
    title: 'A paper-trading bot that shows its reasons',
    blurb:
      'Every AI-written price is clamped to real market data, and every decision shows its reason.'
  },
  {
    rank: 4,
    slug: 'autosq',
    tag: 'Davies Ember · AutoSQ',
    title: 'Security questionnaires answered from approved answers',
    blurb:
      'Grounded answers from approved company material, with a confidence score on each one.'
  },
  {
    rank: 5,
    slug: 'schema-automapper',
    tag: 'Davies Ember · Schema Automapper',
    title: 'Insurance schemas mapped with a person in the loop',
    blurb:
      'Reviewers approve or reject each AI-suggested mapping, guided by a confidence score.'
  }
];
