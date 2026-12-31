# StrykeWeb

Portfolio and lead-generation website for StrykeWeb, a local web design studio in Mississauga and Brampton, Ontario, founded by Doubra Jeibor.

## What this site includes

- Marketing homepage with positioning, sample work, CAD pricing, process, and a project inquiry form
- Four clickable concept demos:
  - Meadowvale Cuts (`/work/meadowvale-cuts`)
  - Peel Pro Plumbing & Heating (`/work/peel-pro-plumbing`)
  - Heartland Spice Kitchen (`/work/heartland-spice-kitchen`)
  - Kids' Anime Corner (`/work/kids-anime-corner`)
- AI receptionist demo for a fictional Brampton barbershop (`/demo/barbershop`)
- Inquiry API at `POST /api/inquiries` that validates submissions and appends them to `data/inquiries.jsonl`

The showcase projects are labeled concept demos. They are not real third-party businesses.

## AI receptionist demo

`/demo/barbershop` is a fictional shop, Fresh Cutz Barber Studio. The floating chat answers prices, hours, location, walk-ins, and booking questions.

If no AI credentials are set, the chat uses a scripted fallback so the live demo still works.

To turn on the real model, set one of these in the Vercel project:

- `AI_GATEWAY_API_KEY` (preferred), optional `AI_GATEWAY_MODEL` such as `openai/gpt-5.4-mini`
- or `OPENAI_API_KEY`, optional `OPENAI_MODEL` such as `gpt-5.4-mini`

On Vercel, `VERCEL_OIDC_TOKEN` can also authenticate AI Gateway when the project is linked.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact shown on the site

- Doubra Jeibor
- Doubrajeibor6@gmail.com
- (647) 248-9281
- Serving Mississauga, Brampton, and the GTA
