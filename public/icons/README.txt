Tool Icons Directory (public/icons)
=====================================

Drop monochrome or brand SVG files here to replace the automatic initials
fallback boxes in the TOOLS panel of StatIndex.

Filename Slug Rule
------------------
1. Convert the tool name to lowercase.
2. Replace "&" with a space.
3. Replace any sequence of non-alphanumeric characters (spaces, dots, slashes)
   with a single hyphen "-".
4. Trim leading or trailing hyphens.
5. Append ".svg".

Expected Filenames for Current Tools (lib/constants.ts -> SKILL_CATEGORIES)
---------------------------------------------------------------------------
Editing & Content:
- video-editing.svg       ("Video Editing")
- motion-graphics.svg     ("Motion Graphics")
- color-grading.svg       ("Color Grading")
- audio-mixing.svg        ("Audio Mixing")
- scriptwriting.svg       ("Scriptwriting")
- audacity.svg            ("Audacity")

Frontend Development:
- html-css.svg            ("HTML & CSS")
- javascript.svg          ("JavaScript")
- typescript.svg          ("TypeScript")
- react.svg               ("React")
- next-js.svg             ("Next.js")
- tailwind-css.svg        ("Tailwind CSS")

Backend / Tools:
- node-js.svg             ("Node.js")
- express.svg             ("Express")
- mongodb.svg             ("MongoDB")
- postgresql.svg          ("PostgreSQL")
- git-github.svg          ("Git & GitHub")
- rest-apis.svg           ("REST APIs")

Other:
- ui-ux-design.svg        ("UI/UX Design")
- figma.svg               ("Figma")
- adobe-premiere-pro.svg  ("Adobe Premiere Pro")
- after-effects.svg       ("After Effects")
- davinci-resolve.svg     ("DaVinci Resolve")
