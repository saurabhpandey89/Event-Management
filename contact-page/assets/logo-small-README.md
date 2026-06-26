# logo-small.webp

This folder should contain `logo-small.webp` — a smaller, optimized version of `logo.webp` used by the site header.

How to create a resized WebP using ImageMagick (Windows):

```powershell
magick "assets\logo.webp" -resize 64x64 "assets\logo-small.webp"
```

Or using `cwebp` (from libwebp) for quality control:

```powershell
# convert to PNG first (if needed), then to WebP
magick "assets\logo.webp" -resize 64x64 "tmp-resize.png"
cwebp -q 80 "tmp-resize.png" -o "assets\logo-small.webp"
Remove-Item tmp-resize.png
```

Choose a target size that fits your design (e.g., 56x56 or 64x64). After adding `logo-small.webp` the header will use it by default and fall back to `logo.webp` if not found.