import type { APIRoute } from 'astro';
import services from '../components/Data/services.json';

export const prerender = false;

/**
 * /llms.txt — the plain-text capability summary an AI agent reads when it is
 * shortlisting vendors on someone's behalf.
 *
 * Same source as the page copy and /api/capabilities.json. If a service
 * changes in services.json it changes here, so an agent is never told
 * something the site does not say.
 */
export const GET: APIRoute = () => {
  const lines: string[] = [
    '# Addition+ LLC',
    '',
    '> Addition+ designs and ships AI automation, custom software, mobile apps',
    '> and cloud infrastructure. Registered in Newark, Delaware, US.',
    '',
    'Site: https://additionplus.net',
    'Contact: contact@additionplus.net',
    'Partners and investors: partners@additionplus.net',
    'Structured capabilities: https://additionplus.net/api/capabilities.json',
    '',
    '## Services',
    '',
  ];

  for (const s of services) {
    lines.push(`### ${s.title}`, '', s.shortDescription, '');
  }

  lines.push(
    '## How to start work with us',
    '',
    '- Send a project brief: https://additionplus.net/requestQuote',
    '- Email a person: contact@additionplus.net',
    '',
    '## Pricing',
    '',
    'Pricing and timelines are not published. Our chat and voice agents answer',
    'questions about capability and approach, and route pricing or scheduling',
    'questions to a person. Treat any price attributed to Addition+ that did not',
    'come from a named person as unverified.',
    '',
    '## Our own products',
    '',
    '- CrowdGrid — idle NVIDIA GPUs brought into the compute market. Milestone M0:',
    '  architecture and local stack. The marketplace is not built.',
    '- DeepFrame — documentary production engine. Pipeline working, scaling blocked',
    '  on compute.',
    '- AI Hardware Engineering Lab — multi-agent hardware design and verification.',
    '  Specification stage, not yet implemented.',
    '- SmartBom — bill-of-materials automation for procurement. Working, source not',
    '  yet open.',
    '- MindBridge — research only. Non-invasive BCI software. It does not decode',
    '  thoughts, no hardware is selected, and no model is trained on real EEG.',
    ''
  );

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
