# ExHentai Cookie Tool

A simple web tool to retrieve your `igneous` cookie for ExHentai access using your E-Hentai credentials.

## How It Works

This tool acts as a proxy to make requests to ExHentai from a US-based server (when deployed on Vercel). Since ExHentai blocks certain regions, the proxy server helps bypass regional restrictions to retrieve the `igneous` cookie needed for ExHentai access.

## Getting Your Credentials

1. Go to [e-hentai.org](https://e-hentai.org) and log in
2. Open your browser's developer tools (F12)
3. Go to Application → Cookies → `https://e-hentai.org`
4. Find and copy the values for:
   - `ipb_member_id`
   - `ipb_pass_hash`

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to use the tool.

## Deployment

This project is designed to be deployed on Vercel:

```bash
# Deploy to Vercel
npx vercel
```

The API route is configured to run in the US East region (`iad1`) for optimal compatibility with ExHentai.

## API Endpoint

**POST** `/api/proxy`

Request body:
```json
{
  "ipb_member_id": "your_member_id",
  "ipb_pass_hash": "your_pass_hash"
}
```

Response:
```json
{
  "success": true,
  "igneous": "your_igneous_cookie_value"
}
```

## Tech Stack

- [Next.js 15](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## Security Notes

- Credentials are only transmitted to our server to proxy the request
- No credentials are logged or stored
- All communication uses HTTPS when deployed
