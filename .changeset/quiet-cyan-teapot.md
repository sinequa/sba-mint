---
"sinequa-mint": patch
---

Fix 3D (3DtoHTML / HOOPS) document previews staying blank: the off-screen skipping rule of the preview stylesheet no longer applies to previews that draw into a canvas, so the 3D model renders as soon as the preview opens.
