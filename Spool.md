# 🧵 Threads from the Spool

---

↖ [Home](README.md) ↖ [Framework](framework/README.md) → [Framework plans](framework/plans/00_INDEX.md)

---

> A lightweight queue for ideas and tasks to revisit at the right time.

---

## Ideas

- Add her image references when available; use me and her in project text, never our personal names.
- Plan a dedicated website for the comic later.
- A new series: The railroad nomads parked in different places of the planet.
- A freight ride, an in-movement event. People arriving in mini trains propperly dreesd to the running party / encounter.
- Explore the Optical daylight

# Threads

---

The generated sheet is simply great! I love them!

You see, you have generated 3 sheets of me, but I only see one in the filesystem. The second one is slightly better and is the one I'll choose as canon reference. Can you save in the filesystem the 3 generated images withou generate a new one or will I have to do it manually here in the UI?

Now, base on body types, generate the same sheet reference images for our body types: tow images, one for her, another for me.

And then, a third one, with us together. I am slightly taller than her (slightly) and we have almost the same body type. References of we together follows (no need to add this uploads to the references; only the sheet).

And with that I am wondering in delete the persoal photos and keep only the sheets as references; what do you think?

---

Good news! I have found ALL images you generated in `/Users/blagus/.codex/generated_images/`
The three sheets of me are in `01a24426-6238-7722-ac13-6507045d9dc6/`:
- `exec-219e24ea-3f21-4186-9809-1d8524f2880a.png`
- `exec-232b222c-5583-4fa8-83c6-f0a804fcd1e9.png`
- `exec-0631414a-c3bd-49b9-b067-65099ec1f28b.png`

By the way, scan `generated_images` and let me know if I missed any generated image in the repo. Just let me know the images, do not add them to the "codebase" yet.

I am quite happy with the reference sheets. Lets remove the personal photos and keep only the reference sheets (3 of me – `me-13` is the favorite one to use, keep other two as archive; 1 of her, one for us). Reset file numbering of these sheets (starting by 00 like others). I see no big deal that figuring in the Git history.

By the way 2, I don't think we need the "Environmental and robotics references", robots are pretty well defined and, if needed, we make new reference sheets.

---

"found three Compound images": can you guess where they fit in the generated image names and serial number? If you are confident, please copy to the repo!

Please check if the prompts doesn't refer a deleted image of references. Fix accordingly.

---

Reference sheets were great work! Thanks for that!

Now, lets go back to the documents.

The "Project introduction" in navigation links must be rename to "Home". The only exception where the link text does not match the page title.

Also, add breadcrumbs to the navigation system. 02 · World and Society spec navigation would become:

`↖ Home ↖ Framework ↖ Specification ← 01 · Concept → 03 · Planetary World`

Also rename "Framework home" to simply "Framework".
"Specification index" to simply "Specification".

Also remove "·" as links (tokens) separator (as above). Use that character only as _number · title_  separator

---

Today we have changed the project to be more human-consumable. Did our work make the agentic-readility worse?

---

I would like to add more spec images, just like we generated in series 10:
- We'll continue series 10 by 08 following the series numbering.
- Framework index could have a diagram (as image, not as markdown diagram code) that shows the workflow:
	- **Specs**: World creation and text edition
	- **Promps**: Derived prompt text from spect to create scenes or illustrations
	- **References**: Reference images attached to the prompt generation
	- **Images**: Generated images
- Extract `framework/prompts/10-specs` folder and add its files into `framework/prompts`.
	- `README.md` can become `10-00-README.md`.
	- Rename `08-README.md` to `08-00-README.md`
	- Move `05-03-03-coastal-cliff-reference.png` to `../references` (and update file references and links)
- Generic images would be great in specs home and in 01 Concept. Not the compound hero image; maybe some sort of master for the planet (not the image of the planet but maybe a high altitude where cities and railroads can be seen? Some sort of panoramic or birds-eye view of the main features of this world, including compunds, caves, railrodas, auto-industry plants, etc.
- 02 World and Society with images that would be generated for 01-03-04
- More two or three pictures of different chapters in…
	- 03 Planetary World
	- 04 Society and Time
	- 05 Architecture and Sites
	- 06 Transportation
		- Make a image side-by-side of the different train sizes in the pertinent section. No labels, but infographic-like (or product-catalog like). Then again, no text labels.
	- 09 Visual Language
- One more in 07 Technology and Industry
- One for each section of 11 Future Explorations
- Extract the full index of home in a separated md file in root, `full-index.md`. Update the the root README/index to link this file.
