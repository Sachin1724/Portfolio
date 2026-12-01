Channel reel thumbnails
-----------------------
Drop 720x1280 (9:16) .webp files here, under 120KB each:
  reel-01.webp
  reel-02.webp
  reel-03.webp

Then edit CHANNEL_REELS in lib/constants.ts. For each card set:
  thumb: "/assets/channel/reel-01.webp"
  href:  "<the real reel or video URL>"   (optional; defaults to the channel link)

Cards without a thumb show a plain text card on the live site
(and a [REAL CONTENT] placeholder in development only).
