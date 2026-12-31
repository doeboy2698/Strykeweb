# StrykeWeb

Portfolio and lead-generation website for StrykeWeb, a local web design studio in Mississauga and Brampton, Ontario, founded by Doubra Jeibor.

## What this site includes

- Marketing homepage with positioning, sample work, CAD pricing, process, and a project inquiry form
- Four clickable concept demos:
  - Meadowvale Cuts (`/work/meadowvale-cuts`)
  - Peel Pro Plumbing & Heating (`/work/peel-pro-plumbing`)
  - Heartland Spice Kitchen (`/work/heartland-spice-kitchen`)
  - Kids' Anime Corner (`/work/kids-anime-corner`)
- Inquiry API at `POST /api/inquiries` that validates submissions and appends them to `data/inquiries.jsonl`

The showcase projects are labeled concept demos. They are not real third-party businesses.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

## Contact shown on the site

- Doubra Jeibor
- Doubrajeibor6@gmail.com
- (647) 248-9281
- Serving Mississauga, Brampton, and the GTA
