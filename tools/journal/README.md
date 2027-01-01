# Journal article packages

SEO Content delivers each article as one Word file (DE + EN) with page data, link targets,
image suggestions and the text. `convert_articles.py` turns those files into
`src/data/tattooJournalPackages.js`; `verify_articles.py` proves that the converted text is
word for word the text of the Word files.

    python3 -I tools/journal/convert_articles.py <folder with a1.docx … aN.docx> src/data/tattooJournalPackages.js
    python3 -I tools/journal/verify_articles.py  <same folder> src/data/tattooJournalPackages.js

For a new article add, at the top of `convert_articles.py`: its journal paths in `JOURNAL_IDS`,
the anchor text of every "(Link: …)" marker in `ANCHORS` (the Word files mark only the target),
and its id, label and pictures in `META`. Then add the id to `ARTICLE_INFO` in
`src/data/tattooJournal.js` (publish switch and date). Overview, homepage block, sitemap,
structured data and "continue reading" follow by themselves.
