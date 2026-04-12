# Personal Site

Silver-and-black personal website with:
- animated home sections and detail transitions
- infinite portfolio/gallery carousels
- admin page for content management
- local admin uploads (saved in browser local storage)

## 1) Run Locally

```bash
npm install
npm run dev
```

Open [https://www.flainpotter.com/](https://www.flainpotter.com/).

## 2) Admin Usage

- Open `/admin`
- Enter `NEXT_PUBLIC_ADMIN_PIN`
- Upload local image/files directly
- Add/edit/delete portfolio and gallery items
- Content persists in browser local storage

## 3) Deploy

```powershell
npx.cmd vercel@latest --prod
```

## Notes

- Current gallery/portfolio cards use native `<img>` to support dynamic uploaded URLs without strict domain whitelisting.
- To move back to `next/image`, add allowed domains/remote patterns in `next.config.ts`.
