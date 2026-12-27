# 0-1xSchool

A C++ and competitive programming classroom by Chaitanya Madavi. The Next.js App Router generates the catalog, notes and solutions at build time. Search, filters, progress and backups run in the browser. The site uses TypeScript, Tailwind CSS, a shadcn-style button, Radix dialogs, Lucide icons, local Geist fonts and local WebP illustrations.

The starter catalog has 21 introductory lessons, 14 **sample** solutions and five practice sheets. These examples make no claims about the instructor’s submissions. The recording fields are empty until you add the real Google Drive links. Every lesson works as a reading page in the meantime.

## Run locally

Use Node.js 22.18+ or Node.js 24 with npm. No credentials, API keys, database, or environment file are required.

```sh
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000). Press **Ctrl+K** or **⌘K** to search both catalogs. Use the sun or moon button to switch themes. The sidebar collapses on desktop and opens from the menu on mobile.

Run these before publishing.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

The tests check roadmap coverage, sheet order, Drive URL conversion, import validation and lecture resume behavior. The production build generates every known lecture and problem route. Open a detail page directly and refresh it to check deep links.

## Publish content

| Path | What to edit |
| --- | --- |
| `content/lectures/*.md` | One lecture per file, with its video, notes and examples |
| `content/problems/*.md` | One original solution per file |
| `content/roadmap/index.ts` | Ordered stages and exact topic names |
| `content/sheets/index.ts` | Sheet titles and ordered lists of problem IDs |
| `content/instructor.ts` | Public profile URLs and projects |
| `app/about/page.tsx` | Instructor introduction |

Use a short, stable lowercase filename with letters, digits and hyphens. The filename without `.md` is the ID in URLs and progress backups. Renaming a file breaks those references. Each file begins with a valid JSON object, a line containing only `---`, then Markdown. Only commit trusted author content. The renderer skips raw HTML and highlights top-level fenced code as C++.

After changing Markdown, restart the development server if it still shows old data. Run the tests and rebuild to publish changes.

### Add a lecture

For an existing lesson, replace the empty `drive` value in its file. For a new lesson, copy a file or create one such as `content/lectures/read-input.md`. This template is ready to use without a recording.

````md
{
  "title": "Read an integer",
  "order": 15,
  "topic": "Introduction to C++",
  "description": "Read and echo one integer with standard streams.",
  "drive": "",
  "featured": false
}
---
Use `cin` to extract an integer. Try entering 42.

```cpp
#include <iostream>

int main() {
    int n;
    if (std::cin >> n) std::cout << n << '\n';
}
```
````

- Match `topic` exactly to a roadmap topic. Add new topic names to a stage and at least one related problem when expanding the syllabus.
- `order` controls lecture numbers and previous/next navigation. Use a number between existing values to insert a lesson.
- `drive` can be omitted or empty. Optionally add `"duration": "18:42"` for a recording.
- The homepage takes the first three lectures marked `featured` in lecture order. Change those flags to rotate the selection.

### Share a Google Drive recording

1. Open the video file in Drive and select **Share**. Make sure the recording is appropriate for public access.
2. Under **General access**, choose **Anyone with the link** and **Viewer**, then copy the sharing URL. An organization may restrict public sharing. See [Google Drive sharing help](https://support.google.com/drive/answer/7166529?hl=en).
3. Paste the complete link as the lecture’s `drive` value. The site accepts file links such as `https://drive.google.com/file/d/FILE_ID/view?usp=sharing`, preview URLs and `https://drive.google.com/open?id=FILE_ID`. It preserves the resource key when present. Folder links are invalid.
4. Verify the original link in a signed-out private window. Then check inline playback, fullscreen and **Open in Google Drive** on the lecture page. Confirm the video has finished processing in Drive.

The browser loads a lazy iframe from Drive’s preview URL. The website does not proxy files, grant permissions or bypass Drive playback limits. If playback is blocked, try the fallback link and check sharing settings, browser restrictions and Drive availability. The build checks URL shape only.

### Add a problem

Replace the starter example for the same problem or add a new file. For example, `content/problems/watermelon.md` uses this format.

````md
{
  "title": "Watermelon",
  "platform": "Codeforces",
  "link": "https://codeforces.com/problemset/problem/4/A",
  "difficulty": "Easy",
  "rating": 800,
  "tags": ["Math", "Conditionals"],
  "topics": ["Introduction to C++", "Operators and Conditionals"],
  "time": "O(1)",
  "space": "O(1)",
  "sample": true,
  "featured": true
}
---
Check evenness and exclude the one even weight too small for two positive even parts.

```cpp
#include <iostream>

int main() {
    int w;
    std::cin >> w;
    std::cout << (w > 2 && w % 2 == 0 ? "YES" : "NO");
}
```
````

- Use Codeforces, LeetCode or CSES and an HTTPS link to the original page. Write your own approach and source code. Omit the full problem statement.
- Choose Easy, Medium or Hard for consistent filtering. Use an optional numeric `rating` for rated problems. Difficulty labels for platforms without official tiers are editorial.
- `tags` populate the archive filters. `topics` connect the problem to matching lectures and roadmap sections.
- Set `sample` to false once you have supplied your own solution. Up to four featured problems appear on the homepage in filename order.
- Use the filename without its extension in `content/sheets/index.ts`. List easier problems first. Update sheet references before removing any file. Problems can appear on multiple sheets without duplicating progress.

### Instructor profiles

Paste the instructor’s public Codeforces, LeetCode and CSES profile URLs into `content/instructor.ts`. Blank entries stay hidden. The GitHub profile and project link use the repository owner. Review the introductory copy and add other projects with a name, URL and description.

## Progress and backups

Each origin and browser profile has separate storage. Completed lectures, solved problems, bookmarks and the last opened lecture are stored under `0-1xSchool:progress`. The theme uses `theme`. The site computes module counts and overall completion from current IDs. Each lecture and problem contributes one unit. Bookmarks do not count toward completion.

**Continue Learning** resumes the last opened lecture or finds the next unfinished lesson, wrapping to earlier gaps. The site tracks a lecture ID, not a playback timestamp inside Google Drive.

Use **My Progress → Export progress** to download versioned JSON. On another device, choose **Import progress**, inspect the counts and confirm **Replace progress**. Import replaces the local data. Export a backup first. Files over 1 MB, malformed lists and unsupported versions are rejected. Duplicate and unknown IDs are filtered out. Clearing browser storage removes progress. When persistent storage is unavailable the app warns you and keeps changes in memory until you leave.

## Deploy on Vercel Hobby

1. Push this repository to your own GitHub account. Use a project eligible for the [Hobby plan](https://vercel.com/docs/plans/hobby) and review [Vercel’s Hobby terms](https://vercel.com/legal/terms) for personal or non-commercial use.
2. In Vercel select **Add New → Project**, import the repository and choose the Next.js preset. Keep the repository root, npm lockfile, default output directory and `npm run build`. Choose Node.js 22 or 24.
3. Use the included Vercel subdomain. The sitemap and social previews use `VERCEL_PROJECT_PRODUCTION_URL` automatically. For another canonical domain set `SITE_URL` to its full HTTPS origin and redeploy.
4. Deploy. Check `/sitemap.xml`, one lecture and one problem, test a backup round trip and verify Drive playback signed out. Further pushes to the production branch trigger fresh builds.

There are no paid APIs, account services, hosted databases or video services beyond the supplied Drive files. Stay within the free allowances of Vercel and Google Drive. Quotas can limit access. See the [Next.js deployment guide](https://vercel.com/docs/frameworks/full-stack/nextjs).

## Licensing

The website source code is [MIT licensed](LICENSE). Educational materials, including explanations, recordings and code inside lessons or solutions, are covered separately by the [educational content notice](content/COPYRIGHT.md).
