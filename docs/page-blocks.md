# Page blocks

Pages are built in Payload admin under **Pages**. Open a page, then use the **Hero** tab and the **Content** tab. Add, reorder, or remove blocks in **Layout**. Publish the page when the preview looks right.

The homepage is the page with the slug `home`. It uses the same hero and layout blocks as every other page.

The cinematic opening is separate from the page layout. Configure it under **Globals → Homepage Intro**.

Upload photographs in **Media** first, then choose them in the block. Use landscape or portrait images with a clear subject, and keep file sizes modest.

## Suggested homepage order

1. High Impact hero
2. How It Works
3. Three Item Grid or Featured Product, for the finishes
4. Lifestyle Gallery
5. What's Included
6. Any existing blocks you still want, such as Editorial Feature or Benefits Strip

This is only a starting point. You can change the order or leave a block out.

## How It Works

Use this for the interactive demonstration of the hook.

| Field | How to fill it |
| --- | --- |
| Anchor ID | Optional. Use `how-it-works` if a menu link should jump here. |
| Eyebrow | Short label, for example `How it works`. |
| Heading | One line, for example `Where does your bag go?` |
| Body | One or two sentences that set up the problem. |
| Steps | Two to five steps. Three works best. |

For each step:

- **Step label**: `01`, `02`, `03`
- **Title**: a short line, for example `Off the floor.`
- **Body**: one sentence explaining that moment
- **Image**: a photograph that shows that step clearly

On desktop, the image changes as the visitor scrolls or taps a step. On mobile, visitors tap each step. If someone prefers reduced motion, the steps appear as a simple stacked list.

## Lifestyle Gallery

Use this for editorial lifestyle photography.

| Field | How to fill it |
| --- | --- |
| Anchor ID | Optional, for example `lifestyle`. |
| Eyebrow | Short label, for example `In good company`. |
| Heading | One line, for example `For wherever life takes you.` |
| Body | A short supporting sentence, shown beside the heading on desktop. |
| Images | One to five photographs. |

The first image is the large photograph. Extra images stack beside it. Three images usually feels balanced: one tall lifestyle shot, then two supporting details.

Write useful alt text on each Media item. That text is what screen readers announce.

## What's Included

Use this to show what arrives with the purchase.

| Field | How to fill it |
| --- | --- |
| Anchor ID | Optional, for example `included`. |
| Eyebrow | Short label, for example `In the box`. |
| Heading | One line, for example `It's all in the details.` |
| Body | A sentence listing the main pieces. |
| Image | A kit photograph showing the hook, pouch, and cloth. |
| Included items | One to six items. Four is a good default. |
| Show button | Off by default. Turn it on if the section should end with a shop link. |

For the button, choose an internal page or a custom URL such as `/shop`, and give it a label such as `Shop the collection`.

## Three Item Grid

Use this for the collection of finishes.

| Field | How to fill it |
| --- | --- |
| Anchor ID | Optional, for example `collection`. |
| Eyebrow | Short label, for example `The collection`. |
| Heading | One line, for example `Find your finish.` |
| Body | A short supporting sentence. |
| Card link label | Text under each product, for example `View finish`. Leave empty to hide. |
| Products to show | One to three products, in display order. Satin Gold, Sterling Silver, then Slate Black matches the collection. |

Each card uses the product’s first gallery image, title, and price, and links to the product page.

## Other useful blocks

- **Three Item Grid**: show the three finishes in the “Find your finish.” layout and link through to each product.
- **Featured Product**: give one finish a larger editorial treatment.
- **Editorial Feature**: pair a heading and short text with one photograph.
- **Call to Action**: a simple closing invitation to shop.

## Linking to a section

If a block has an Anchor ID of `how-it-works`, a header or button link can use:

- `/#how-it-works` from another page
- `#how-it-works` on the same page

Keep Anchor IDs lowercase, with hyphens instead of spaces.

## Homepage Intro

Use **Globals → Homepage Intro** for the short opening film. This does not change the Home hero or layout blocks.

| Field | How to fill it |
| --- | --- |
| Show cinematic opening | On by default. Turn off to open straight onto the homepage. |
| Opening film | Optional. Upload a short muted video in **Media**, then choose it here. If empty, the existing intro film is used. |
| Poster image | Optional still shown while the film loads. |
| Wordmark | Overlay text, for example `ELLA'FÉ`. Leave empty to hide. |
| Skip label | Button text, for example `Skip`. |

The opening plays once per browser session, can be skipped, and stays off when someone prefers reduced motion.

## Reveal motion

The new blocks, and Editorial Feature, fade in gently as they enter the view. This respects reduced-motion settings. You do not need to turn it on in admin.
