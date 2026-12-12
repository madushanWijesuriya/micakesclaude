# Cake photos

How a raw order photo becomes a cake cutout for the site. The owner edits each photo in **Gemini** with a solid green (or magenta) background, then `npm run photos` (task T12) keys that background out and finishes the image. See DESIGN.md "Images" for where each kind of photo is used.

## Why Gemini + green screen (test of 2026-12-12)
On the same photo (#9, alphabet blocks), Gemini stayed closest to the original: the same cream icing colour, the cracks in the fondant pencils, the large board, and a higher resolution (1728×2304 against 1086×1448). ChatGPT made the cake "prettier" than it is: whiter icing, smoothed details, a smaller board. Neither tool gives a reliable transparent PNG, so we ask for a flat key colour and remove it in the script.

## Rules
- Only cakes Mi Cakes made. No stock, borrowed or AI-invented cakes, and no AI-invented angles.
- The edited cake must look like the real one: same decorations, colours, lettering, shape and board. Customers order what they see.
- Keep the original photo. Gallery uses the originals.
- Use the same tool (Gemini) for every photo, so all cutouts share one look.

## Workflow
1. Raw photos live in `C:\Users\Dell\Pictures\MI cakes\Raw photos`, named `NN-cake-name.ext` (the undo map is in `rename-log.csv`).
2. **Crop** the photo to the cake and its board before uploading. Then the AI spends its pixels on the cake.
3. Start a **new Gemini chat for each photo**. Paste the prompt and attach the photo.
4. **Key colour:** use green `#00FF00`. If the cake has bright green on it (for example #21 teddy, #28 "Thirty something"), use magenta `#FF00FF` instead: change both places in the prompt.
5. Check the result (see "Check before use").
6. Save it to `C:\Users\Dell\Pictures\MI cakes\edited photos` as `NN.jpg` or `NN.png`, using the raw photo's number. Claude copies it into `assets/raw/cutouts/<cake-name>.<ext>`.
7. `npm run photos` measures the key colour from the corners and makes it transparent. It cleans the green or magenta from the edges only (green parts of the cake stay green), makes the cake fully opaque, trims it, centres it on a square with the same margin as every other cake, and writes WebP to `src/assets/cutouts/`.

## Prompt: cake (side view)

```
Edit this cake photo for a bakery website product image. This is a background replacement and light clean-up, not a new image.

KEEP THE CAKE EXACTLY AS IT IS:
- Do not change, add, remove or rearrange any decoration, topper, flower, heart, butterfly, pearl, letter, number, colour or lettering. Same number of each, in the same places.
- Keep all text on the cake and toppers exactly as written (same spelling, same letters, same handwriting).
- Keep the cake's real shape, size, proportions and camera angle. Do not invent a new view of the cake.
- Keep the cake board as it is. If the original shows a turntable, stand or plate, replace it with a plain white, round, flat cake board of a matching size.

PRESERVE DETAIL:
- Keep the cake's original pixels, texture and detail wherever possible.
- Do not redraw, re-render, beautify, denoise or smooth the cake. Keep the buttercream texture, fondant creases and cracks, piping lines, sugar pearls and sharp lettering edges.
- Keep the original sharpness. No blur, no soft glow, no painterly look.

LIGHT CLEAN-UP ONLY:
- Remove crumbs, smudges and fingerprints. Fix small cracks in the icing surface but keep its natural texture.

REMOVE:
- The whole background (walls, furniture, plants, floor, table) and any hand, fingers or arm holding the cake.
- Any watermark or logo.

NEW BACKGROUND:
- A completely flat, solid, pure green background, hex #00FF00, edge to edge.
- No shadow, no gradient, no reflection, no green tint on the cake, and no glow around it.
- Sharp, clean edges between the cake and the green.

LIGHT AND COLOUR:
- Soft, even, natural daylight from the front-left. Keep the original colours of the icing and decorations: do not whiten, warm up or saturate them.

FRAMING:
- Portrait orientation, at the largest resolution you can output.
- The cake and its board fill about 85% of the image height, centred.

It must look like a real photograph of this exact cake.
```

## Prompt changes: cupcakes and boxes (top-down)

Replace the cake-board line under KEEP with:

```
- Keep the box exactly as it is. Do not add a cake board.
```

Replace FRAMING with:

```
FRAMING:
- Portrait orientation, top-down view as in the original, at the largest resolution you can output.
- The box or cupcakes centred, filling about 85% of the width.
```

## Prompt: slice photo (one per flavour, also for plain cakes)

Take a new photo of one cut slice on a plain white plate, from the side at about 45°, so the layers show. Then use:

```
Edit this photo of a cake slice for a bakery website. This is a background replacement, not a new image.
- Keep the slice exactly as it is: same layers, cream, colours, crumbs inside the cake and texture. Do not add fruit, cream or decoration.
- Keep the plain white plate. Remove everything else (table, props, hands).
- New background: completely flat, solid, pure green, hex #00FF00, edge to edge. No shadow, no gradient, no green tint on the slice.
- Soft, even, natural daylight; keep the original colours.
- Landscape orientation, at the largest resolution you can output, slice centred, filling about 70% of the width.
- It must look like a real photograph.
```

## Check before use
Put the edit next to the original and check:
- [ ] The decorations match the original: the number and position of toppers, flowers, hearts and pearls, and the lettering.
- [ ] The icing colour matches the original (not whiter, not more yellow) and its texture is not plastic-smooth.
- [ ] The background is one flat colour edge to edge, with no shadow or gradient.
- [ ] No hand, stand, watermark or extra prop is left.
If a check fails, ask again in the same chat ("keep X exactly as in the original"), or use the original photo in Gallery only.
