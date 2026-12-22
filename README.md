# A little something for you

A lightweight GitHub Pages site with 59 carefully selected quotations from public-domain philosophical texts: 10 funny, 24 inspirational, and 25 thought-provoking. Quotes are attributed to their speakers and works.

## Publish the site

In the repository's **Settings → Pages**, choose the `main` branch and `/ (root)` as the publishing source. No backend, account, API key, build step, or paid service is required.

## Message behavior

Shake the phone to get another unseen quotation. The browser remembers seen quotes in local storage; if storage is unavailable, the page continues with in-memory history. After all quotes have appeared, shaking starts a fresh random cycle without immediately repeating the last quote. On iPhone, tap anywhere once to grant motion access, then shake.

The site has no tracking, login, framework, backend, or third-party font dependency. The public-domain text editions used by the quote library are:

- [Marcus Aurelius, *Meditations*, translated by George Long (Project Gutenberg #2680)](https://www.gutenberg.org/ebooks/2680)
- [Epictetus, *The Golden Sayings*, translated by Hastings Crossley (Project Gutenberg #871)](https://www.gutenberg.org/ebooks/871)
- [Diogenes Laertius, *Lives and Opinions of Eminent Philosophers*, translated by C. D. Yonge (Project Gutenberg #57342)](https://www.gutenberg.org/ebooks/57342)
- [Seneca, *Minor Dialogues*, translated by Aubrey Stewart (Project Gutenberg #64576)](https://www.gutenberg.org/ebooks/64576)
- [Plato, *Apology*, translated by Benjamin Jowett (Project Gutenberg #1656)](https://www.gutenberg.org/ebooks/1656)
- [Confucius, *Analects*, translated by James Legge (Project Gutenberg #3330)](https://www.gutenberg.org/ebooks/3330)
- [François de La Rochefoucauld, *Reflections; or Sentences and Moral Maxims* (Project Gutenberg #9105)](https://www.gutenberg.org/ebooks/9105)

## Check the site locally

From this directory, run `python3 -m http.server 8000` and open `http://localhost:8000`.
