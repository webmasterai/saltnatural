# Natural Salt — Work Status

## Completed Changes

1. **Contact/Location Map Fix (No WebGL Required)**
   - Replaced the OpenStreetMap embed URL with a standard 2D Google Maps embed using the verified Khewra coordinates (`32.6410, 73.0080`).
   - Added the head office address (`Mian Kabir International: Karimia Building Khewra (Distt. Jhelum ), Pakistan.`) and an **Open in Google Maps** link below the responsive map iframe.

2. **Product Detail Page Image Viewer / Lightbox**
   - Created a reusable client component (`components/products/ProductImageGallery.tsx`) and integrated it into `app/products/[slug]/page.tsx`.
   - Made the main product image and all gallery images clickable with a subtle zoom icon and `"View Image"` overlay visible on both desktop and mobile.
   - Lightbox displays the full-resolution image without cropping (`object-contain`), includes Close, Previous/Next controls (hidden for single-image products), and an image counter (`1 / N`).
   - Supports `Escape` to close, `ArrowLeft`/`ArrowRight` keyboard navigation, mobile touch swipe, background scroll locking, and focus management/restoration.

3. **Homepage "Premium Salt Products" (6 Cards in Exact Order)**
   - Updated `data/site.json` (`featuredSlugs`) and `components/home/ProductsSection.tsx` to preserve the exact order:
     1. `himalayan-rock-salt` — Himalayan Rock Salt Dark Pink (Raw)
     2. `dark-pink-salt-granules` — Dark Pink Salt Granules
     3. `dark-pink-salt-fine` — Dark Pink Salt Fine
     4. `crystal-white-table-salt` — Rock Salt Crystal White (Fine)
     5. `salt-lamps-decor` — Salt Lamps, Bowls & Candle Holders
     6. `animal-lick-salt` — Animal Salt Licks Products
   - Removed `salt-cooking-slabs` and `natural-bath-salt-chunks` from the homepage section only while keeping their product pages and catalog entries intact.

4. **Homepage Card & Gallery Image Corrections**
   - Updated `salt-lamps-decor` main image to `/images/export-lamps-group.jpg` (grouped glowing salt lamps/candle holders).
   - Moved the misplaced heart-shaped salt candle-holder image (`/images/animal-lick-4.jpg`) from `animal-lick-salt` gallery to `salt-lamps-decor` gallery without deleting the asset file or duplicating it.

## Changed Files

- `app/contact/page.tsx`
- `app/products/[slug]/page.tsx`
- `components/products/ProductImageGallery.tsx` *(new)*
- `components/home/ProductsSection.tsx`
- `data/pages.json`
- `data/products.json`
- `data/site.json`
- `docs/natural-salt-work-status.md` *(new)*

## Pending Work

- **Live Browser Visual Verification**: Automated browser inspection via Chrome DevTools could not run in this environment because Chrome remote debugging (`DevToolsActivePort`) was not enabled. Manual visual verification on desktop and mobile is recommended after deployment or in a local browser.
- **Pull Request Merge & Production Deployment**: Intentionally held per request ("Do not merge or deploy yet").
