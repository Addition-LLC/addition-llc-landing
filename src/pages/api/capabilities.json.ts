import type { APIRoute } from 'astro';
import services from '../../components/Data/services.json';

export const prerender = false;

/**
 * Machine-readable capability statement.
 *
 * Generated from the same services.json the page copy is written against, so
 * the two cannot drift apart and start telling an agent something the site
 * does not say.
 *
 * Pricing is deliberately absent. Our agents do not quote, and neither does
 * this endpoint — quotes_pricing is false so a caller does not have to guess.
 */

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const GET: APIRoute = () => {
  const body = {
    provider: 'Addition+ LLC',
    legal_name: 'Addition Plus Technologies',
    location: 'Newark, Delaware, US',
    url: 'https://additionplus.net',
    updated: new Date().toISOString().slice(0, 10),
    services: services.map((s) => ({
      id: slug(s.title),
      name: s.title,
      summary: s.shortDescription,
    })),
    contact: {
      brief: 'https://additionplus.net/requestQuote',
      email: 'contact@additionplus.net',
      partners: 'partners@additionplus.net',
    },
    // Pricing and timelines are not published and our agents do not quote them.
    // Route a pricing question to a human.
    quotes_pricing: false,
  };

  return new Response(JSON.stringify(body, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
