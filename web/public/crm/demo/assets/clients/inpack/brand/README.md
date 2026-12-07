# Inpack brand files — TBD

Waiting for the client's logo (good quality, PNG/SVG). When it arrives, add:

- logo_wide.png, icon.png, favicon.png, icon-192.png, icon-512.png,
  icon-maskable-192.png, icon-maskable-512.png (scripts/make_client_brand_images.py
  can generate the set from one source logo)
- document/logo_wide.png and document/icon.png (used on quotation / PI / SO / DC)
- optional: signatory stamp, if the client wants it printed

Then re-pick LT_BRAND_* colours in ../client.env from the logo.
Until then the build uses the generic LeadTrack art in Assets/Brand/.
