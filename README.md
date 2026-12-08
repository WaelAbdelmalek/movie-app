# Movie App

A React application for browsing movies and TV shows using The Movie Database (TMDB). It includes category pages, media details, and saved favorites and watchlist items.

## Technologies

- React
- React Router
- Axios
- TMDB API

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set `REACT_APP_TMDB_API_KEY` to a TMDB API key.
3. Start the development server with `npm start`.
4. Create a production build with `npm run build`.

The app stores the API key in the client bundle at build time. Use a restricted key or a server-side proxy for a public deployment. Movie and TV information and artwork are provided by TMDB.
