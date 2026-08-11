Artwork exports for the results page.

Each section ships a CSS/SVG stand-in so the page is never broken by a missing
file. Dropping the real export here (exact filename) layers it over the
stand-in automatically — no code change.

Present (extracted from the design mocks):
  section-1-mirror.jpg        Section 1 backdrop, desktop. Full 1536x1024
                              frame with the mock's baked-in copy painted out
                              so the live text sits on clean black.
  section-1-mirror-mobile.jpg Section 1, mobile crop (mirror + pedestal only)
  section-8c-art.png          Carousel slide 3, portrait collage
  section-8d.png              Carousel slide 4, constellation (chrome trimmed
                              so the live sparkle badge and dots aren't doubled)
  section-8f.jpg              Carousel slide 6, memory wall, landscape
  section-8f-mobile.jpg       Carousel slide 6, memory wall, portrait
  section-6-dusk.jpg          Section 6 dusk path, signpost, doors, photographs
                              (cropped from section5.png, clear of the copy)

Still wanted — these sections fall back to the CSS scene. The mocks bake copy
and cards over the art, so a clean art-only export is needed:
  section-7-sunrise.jpg       Section 7 sunrise over mountain ridges
  section-8-doorway.jpg       Section 8 stone steps up to a sunlit doorway
  section-8a-bg.jpg           Carousel slide 1 sunrise mountains (optional)
  section-9-door.png          Section 9 golden doorway beside the CTA
