
  # Категорійний сайт з фільмами

  This is a code bundle for Категорійний сайт з фільмами. The original project is available at https://www.figma.com/design/s3mO8y78XG81S30vNNuNVv/%D0%9A%D0%B0%D1%82%D0%B5%D0%B3%D0%BE%D1%80%D1%96%D0%B9%D0%BD%D0%B8%D0%B9-%D1%81%D0%B0%D0%B9%D1%82-%D0%B7-%D1%84%D1%96%D0%BB%D1%8C%D0%BC%D0%B0%D0%BC%D0%B8.

 ## Running the code

 Run `npm i` to install the dependencies.

 Run `npm run dev` to start the development server.

 ## AI generation

 The project can generate jokes and images via OpenAI. Create a `.env` file next to `package.json` and add:

 ```
 VITE_OPENAI_API_KEY=YOUR_OPENAI_KEY
 ```

 Restart the dev server. Note: without a backend proxy, the key is exposed to the browser and should not be used in production.

  ## TMDB integration

  To fetch movies and images from TMDB, add your API key to `.env`:

  ```
  VITE_TMDB_API_KEY=YOUR_TMDB_BEARER_TOKEN
  ```

  The app uses TMDB for:
  - Random movies in `RandomMovie.tsx`
  - Random backdrops in `RandomMemeImage.tsx` (falls back to AI if TMDB fails)
  # randomimho
