# Asset Provenance

## Signature artwork

- Files: `public/signature-logo.svg`, `src/components/common/SignatureLogo.tsx`, and `src/app/favicon.ico/route.ts`
- Source: handwritten signature image supplied by Faraz Hussain, the portfolio owner
- Transformation: manually refined vector outline derived from the supplied image (plus a static 32x32 PNG-in-ICO build render for `/favicon.ico`)
- Rights: original personal mark retained by Faraz Hussain; all rights reserved
- Embedded material: no raster image, external font, or third-party path is embedded

## Generated social preview

- File: `src/app/opengraph-image.tsx`
- Source: original repository code and portfolio content
- Transformation: rendered by Next.js at build/runtime

## Interface icons

- Source: `lucide-react` for interface icons and `react-icons/fa6` for GitHub,
  LinkedIn, and X brand symbols
- Use: navigation, status, action, and social-service symbols
- License: Lucide is ISC with applicable Feather MIT notices; React Icons is MIT.
  Consult the installed package notices for the authoritative text

## Brand names

GitHub, LinkedIn, X, Vercel, Resend, and Prisma are used only to identify relevant
services or destinations. Their trademarks remain the property of their respective
owners. No endorsement is implied.

## Resume document

- File: `public/resume/faraz-hussain-resume.pdf`
- Source: `Resume - Faraz Hussain.pdf`, supplied by Faraz Hussain
- Transformation: renamed and copied without content modification for same-origin web
  viewing and download
- Rights: personal resume content retained by Faraz Hussain; all rights reserved

## README showcase screenshots

- Files: `development-plans/screenshots/home-desktop-light.png`, `development-plans/screenshots/home-desktop-dark.png`, `development-plans/screenshots/projects-desktop-light.png`, and `development-plans/screenshots/resume-desktop-light.png`
- Source: original rendered application views captured locally via Playwright against the production Next.js build
- Rights: original interface presentation retained by Faraz Hussain; all rights reserved
