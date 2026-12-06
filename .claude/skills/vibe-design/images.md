# Real pictures

A site about a place, a product or people needs real pictures. Grey boxes, empty halves and icon-only pages read as unfinished.

## Where pictures come from, in this order
1. **The person's own photos** (their place, their team, their product). Ask once: "Do you have photos? If yes, put them in `public/images/`." Real photos of the real place beat any stock photo.
2. **Free stock sites**, when the person has none. Licenses read on 2026-12-06: Pexels, Unsplash and Pixabay all allow free commercial use with no credit required, each with its own limits (no reselling the photo as it is, no building a competing photo library, no using it as a logo or trademark). Photos of people are not cleared for every use: do not present a stock person as the owner, a member or a customer.
   - Search the site (web search "gym weights Pexels"), open the photo page, take its size and license line
   - A direct file link works without an account key, for example `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=1600` (checked: returns the image)
   - Record the photo page link and photographer in `docs/design/images.md` even when credit is not required
3. **Wikimedia Commons** for places and things, with its license read per file (some need credit)
4. If nothing fits: a drawn or shaped visual from the plan (large type, shapes, pattern). Never a grey box.

## Use them well
- Save into `public/images/` as WebP or JPEG, about 1600 px wide at most, under 300 KB each. Use the framework's image part with width, height and a real description
- The first screen on a business site has a photo, a cut-out or a large image block, chosen in `docs/design/screens.md`; the picture sits with the text in the same frame, not far off to one side
- One look across the page: same crop style, same color mood. Tint or overlay with locked colors only
- Keep the file size honest: the largest picture on the first screen must still meet the speed targets in [web-vitals.md](../vibe-polish/web-vitals.md)
- The review looks at each picture: sharp, not stretched, nothing cut at the face, text readable over it
