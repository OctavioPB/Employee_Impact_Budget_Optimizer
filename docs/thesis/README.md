# Thesis

An academic-style review of the platform, in the OPB Reference Series format (23 Letter pages). It covers the repository as of
2026-12-22: `master` at commit 5960e1c, after pull request #17.

| Language | PDF | Source |
|---|---|---|
| English | [Thesis.pdf](Thesis.pdf) | [Thesis.html](Thesis.html) |
| Español | [Thesis-esp.pdf](Thesis-esp.pdf) | [Thesis-esp.html](Thesis-esp.html) |

The two versions have the same structure: an abstract, 20 chapters and references. Every figure was measured on the repository by
one script run on one commit, so both editions cite the same numbers:

- the test suites in [tests/](../../tests/);
- the services in [backend/services/](../../backend/services/);
- the documents in [docs/](../).

All organizations are synthetic (the demo generator in [demo_data/](../../demo_data/)). No result comes from real employee data.

## Rebuilding the PDFs

The HTML files are self-contained apart from web fonts and the screenshots in [../images/screenshots/](../images/screenshots/).

Figures whose app screen has changed since this edition are frozen in [figures/](figures/), so the PDFs still rebuild with the
caption's numbers. `figures/pulse-2026-11-25.png` is the Pulse page before the CUSUM and Isolation Forest fixes (50 CUSUM alerts
for 50 people, Figure 15.3); the README screenshot now shows the fixed page.
Print them from any Chromium browser (paper size Letter, margins none, background graphics on), or from the command line:

```bash
msedge --headless --no-pdf-header-footer --print-to-pdf=Thesis.pdf Thesis.html
msedge --headless --no-pdf-header-footer --print-to-pdf=Thesis-esp.pdf Thesis-esp.html
```

A script at the end of each HTML file fills in the page numbers and the index.

## Checking that no page overflows

Open a file with `?check` appended to its URL. The script adds a line `OVERFLOW[...]` at the end of the document, listing any page whose
content runs into the footer.

That check runs before the web fonts finish loading, so it can miss overflows that appear once Fraunces and Plus Jakarta Sans are in
place. It also only checks vertical overflow. Before publishing an edition, measure again after `document.fonts.ready`, and also check
that no table or figure is wider than the page.
