# Customize your portfolio within 24 hours

This version edits **your uploaded CommunityPro repository**. Its website lives in **`docs/`**. Start by opening **`docs/index.html`**, then edit that same file in your code editor.

The centered introduction, navigation, six project tiles, and footer come from [CommunityPro / portfolio-html](https://github.com/CommunityPro/portfolio-html). The original CSS files and license are retained. New branding and sections sit alongside them.

## 1. Prioritize the evidence

| Work budget | Finish |
| --- | --- |
| 1 hour | Extract, back up your existing repository, and inspect the page. |
| 5 hours | Add at least two real outputs, screenshots, purpose, tools, and your contribution. |
| 2 hours | Fill identity, education, three strengths with examples, and five skills. |
| 1 hour | Add two certificate images and their details. |
| 1 hour | Add public contact, check metadata, and publish. |
| 2 hours | Test phone layout, links, filters, and both themes. |
| 2 hours | Complete optional goals/graph/future sections and make final corrections. |
| Remaining 10 hours | Rest, other responsibilities, and contingency. |

Publish once the required content works. Keep unfinished optional sections hidden until ready.

## 2. Know the actual files

| File | Your task |
| --- | --- |
| `docs/index.html` | Replace your content here; comments explain what each block does. |
| `docs/css/branding.css` | New teal/silver theme, Ubuntu typography, and added-section styling. |
| `docs/css/style.css` | Original CommunityPro CSS, retained unchanged. |
| `docs/css/utilities.css` | Original reusable styles, retained unchanged. |
| `docs/js/script.js` | Commented theme, keyboard/menu, and project-filter interactions. |
| `docs/assets/` | Add your real images, downloads, and graph export here. |
| `docs/assets/favicon/site.webmanifest` | Replace its two name placeholders; icon paths resolve from this file's folder. JSON does not support comments. |
| `LICENSE` | Original license; keep it unchanged. |
| `README-COMMUNITYPRO.md` | Original README and its design/artwork credits; keep it. |

Do not move the website to the repository root. Its relative paths already assume the `docs/` structure. In an existing repository, back up first and preserve unrelated projects and files. An existing root `index.html` has not been edited; selecting `/docs` in Pages will make this version the published homepage.

## 3. Replace content without changing code

In `docs/index.html`, search for **`REPLACE`** and visible **`[PLACEHOLDER TEXT]`**. Replace the words inside each content placeholder. Do not perform a global deletion of square brackets: brackets also have real meanings in JavaScript arrays and CSS selectors.

| Area | Supply |
| --- | --- |
| Browser/search metadata | Public name, accurate headline/description, and final URL where requested. |
| Navigation/branding | Your initials or text mark; keep its anchor destinations valid. |
| Home | Name, professional headline, and your own welcome message. |
| About | Program, institution, year level, interests, and career goal. |
| Strengths | At least three strengths, each with a true specific example and result. |
| Skills | At least five skills: what you can do and beginner/intermediate/advanced level. |
| Contact | A public professional email or professional profile URL. |
| Optional sections | Your own current SMART goals and genuinely planned projects. |

Personal prose is deliberately left for you to write. Do not publish the placeholders or editing notes. Keep heading tags, quotes, IDs, and closing tags intact when replacing text. The supplied comments explain the more complex HTML, CSS, and JavaScript; keep them while learning.

## 4. Fill the project gallery first

The six original tiles provide **two Technology, two GE, and two Multimedia Arts slots**. Fill at least two with actual original outputs, then remove unused tile blocks. Retain the category controls: they calculate visible counts and show an empty-category message automatically.

For every completed output, add:

- Title and subject/course.
- Purpose or question addressed.
- Actual tools used.
- Your individual contribution, especially for group work.
- Screenshot and/or a public output link.
- A short description or reflection in your own words.

Each tile has a Details link such as `href="#project-1-details"`; its matching `<details>` block has `id="project-1-details"`. Copy or remove **both blocks** together. Give copied pairs a unique matching ID. Their `data-project-category` values must match: `tech`, `ge`, or `multimedia`. Test after each change.

For a copied pair, change all three references together: the card's `href="#project-7-details"`, its `data-open-project="project-7-details"`, and the matching disclosure's `id="project-7-details"`. Also update its title, tools, accessible link label, and category.

Replace each tile’s visible image placeholder with its commented thumbnail markup after adding your image. Put assets inside `docs/assets/`, using lowercase names without spaces. In HTML, address a file there as `./assets/...`, without an extra `docs/` segment.

For a downloadable output, adapt the commented link example in the file. The following is a comment until you supply the real destination:

```html
<!-- Replace the destination and link label, then remove these comment markers.
<a href="[YOUR REAL PUBLIC OUTPUT URL]" target="_blank" rel="noopener noreferrer">[OUTPUT LINK LABEL]</a>
-->
```

A screenshot is evidence of appearance; add the output itself when possible. Test external links while signed out. Keep future ideas in Future projects, separate from completed work.

## 5. Check the supplied facts

The requested interests and practice PBs are retained. APB: **10.70 single, 14.33 average of five**. CFOP: **8.86 single, 12.26 average**; its average format was not specified, so confirm it before adding an Ao5 or other label. These are unofficial practice results. The visible [WCA profile link](https://www.worldcubeassociation.org/persons/2025ANDR22) is the source for official competition results.

Your supplied Big Five labels remain **Openness High; Conscientiousness Average; Extraversion Average; Agreeableness High; Neuroticism High**. No numeric scores are inferred. Your VIA ranking remains **Love of Learning, Humor, Curiosity, Appreciation of Beauty & Excellence, Love**. Add assessment source/date if desired. The interactive disclosures reveal content; they do not assess you.

Use the visual-learning section to describe your own preference and practice. Add your own examples where marked. Reading and interests are time-sensitive personal content, so update them when they change.

## 6. Add certificates and optional content

**Certificates:** Two image placeholders are provided. Add your actual files, follow the nearby commented image markup, and supply title, issuing organization, completion date, and what you learned. Include a verification URL only when one exists. Check that each image opens legibly.

**WCA:** Embedding could not be verified. Keep the official profile link visible outside the optional frame. If WCA refuses embedding, remove the iframe and retain that link.

**SMART goals:** Complete the Specific, Measurable, Achievable, Relevant, and Time-bound fields using goals you have actually chosen. Include a deadline and meaningful progress measure.

**Obsidian:** Your graph HTML was not supplied here. Copy its shareable HTML and all dependencies into the location specified by the commented iframe. Test the graph directly first, then uncomment the iframe and direct link. Publish only notes you intend to share. Parent-page styles do not automatically recolor an iframe; style the graph separately.

## 7. Keep branding and credit

The palette uses deep teal **`#123742`**, silver **`#D1D1D1`**, and black, with supporting shades for readable light/dark modes. Ubuntu handles body text; Ubuntu Mono supplies technical accents. System fallbacks work if web fonts cannot load. Additional Nerd Fonts can wait until after submission.

Keep `branding.css` after both original CSS links. Change its color variables to adjust branding without editing the original CSS. The JavaScript is already connected; do not add another theme/menu script.

Retain the visible CommunityPro footer acknowledgment, the original `LICENSE`, and `README-COMMUNITYPRO.md`, including credits for any original artwork you retain. Replace your own name beside the customization credit. Starring or forking the original project is optional.

## 8. Publish the `docs/` folder

1. Upload/commit the **extracted repository files**, not the ZIP. Keep `docs/index.html` inside `docs/`.
2. Open repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select **main** and **/docs**, then **Save**.
5. Check **Actions** for a successful Pages deployment, then open the URL GitHub displays.

The `docs/` folder is the publishing source; it is not normally part of the public URL. A `YOURNAME.github.io` repository publishes at `https://YOURNAME.github.io/`; a `portfolio` repository publishes at `https://YOURNAME.github.io/portfolio/`.

An empty `docs/.nojekyll` bypasses Jekyll for this plain HTML site. If present, `docs/_config.yml` is then bypassed too. No build tools or packages are required.

## 9. Final check and quick fixes

Preparation checks covered JavaScript syntax, HTML structure, matching project/detail IDs, local asset paths, and unchanged original CSS/license files. Browser preview was unavailable in this session; use the checklist below to verify rendering and interactive behavior on your device.

- [ ] Accurate identity, education, headline, contact, and metadata.
- [ ] Two or more actual outputs with purpose, tools, contribution, and evidence.
- [ ] Three strengths with real examples; five skills with honest levels.
- [ ] Two real certificate images with required details.
- [ ] No visible placeholders, empty descriptions, or unused draft tiles.
- [ ] Mobile menu, keyboard controls, filters, theme switch, links, and images work live.
- [ ] CommunityPro credit and original license remain intact.

| Problem | Check |
| --- | --- |
| Old site or wrong page appears | Pages is set to `main` → `/docs`, and deployment succeeded. |
| 404 | `docs/index.html` exists with exact lowercase spelling. |
| Missing image or unstyled page | Match filename case; use `./assets/...`, not `/assets/...` or `./docs/assets/...`. |
| CSS/JS MIME error | Open the failed file URL; a 404 HTML response usually means a wrong path. |
| Changes seem absent | Confirm deployment completed, then refresh the live page. |

Learn in this order: **HTML content → CSS rules → JavaScript interactions**. For each later update: edit → refresh locally → commit/upload → check deployment → test the live URL.

[GitHub publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Troubleshooting 404s](https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites)
