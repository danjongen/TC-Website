# tc.agency website

Treat everything in this repository as public. Never commit client names that are not already on the site, home or street addresses, keys, or private files.

## Facts the code does not make obvious

- Next.js 16 and React 19, deployed by Vercel. README.md still describes an older Vite site: ignore its tech stack section.
- There is no CI test run. The Vercel build is the only automatic check, so run the checks below yourself.
- `npm run lint` does not work: eslint is not installed.
- Motion follows docs/MOTION.md. Use its tokens and `data-reveal`, never new easings or reveal code.
- Product releases need the owner's approval first.

## Before you say it is done

- Types: `npx tsc --noEmit`
- Unit tests, one file at a time: `npx tsx --test lib/__tests__/<name>.test.ts`
- Build: `npm run build`
- For a visual change, open the page at phone and desktop width and attach both screenshots to the PR.
- Say what you ran and paste the result.
