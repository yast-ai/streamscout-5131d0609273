const entries = [
  ['dune', 'Dune: Part Two', 'movie', 2024, 'Sci-fi', 'Max', 'Paul Atreides joins the Fremen in a fight for the future of Arrakis.'],
  ['interstellar', 'Interstellar', 'movie', 2014, 'Sci-fi', 'Prime Video', 'A team ventures beyond Earth in search of a new home for humanity.'],
  ['severance', 'Severance', 'tv', 2022, 'Thriller', 'Apple TV', 'Office workers begin to question a procedure that splits their work and personal memories.'],
  ['spider', 'Spider-Man: Across the Spider-Verse', 'movie', 2023, 'Animation', 'Netflix', 'Miles Morales meets a new team of Spider-People and sets out to write his own story.'],
  ['last', 'The Last of Us', 'tv', 2023, 'Drama', 'Max', 'A smuggler escorts a teenager across a country transformed by an outbreak.'],
  ['oppenheimer', 'Oppenheimer', 'movie', 2023, 'Drama', 'Prime Video', 'A physicist faces the consequences of leading the Manhattan Project.'],
  ['stranger', 'Stranger Things', 'tv', 2016, 'Sci-fi', 'Netflix', 'A disappearance exposes a secret experiment and a world beyond Hawkins.'],
  ['loki', 'Loki', 'tv', 2021, 'Fantasy', 'Disney+', 'The god of mischief is pulled into a bureaucracy charged with protecting the timeline.'],
  ['arrival', 'Arrival', 'movie', 2016, 'Sci-fi', 'Prime Video', 'A linguist is recruited to communicate with visitors whose ships have appeared around the world.'],
] as const;

export const catalog = entries.map(([id, title, kind, year, genre, provider, synopsis]) => ({
  id, title, kind, year, genre, provider, synopsis,
  poster: `assets/posters/${id}.jpg`,
  url: `https://www.justwatch.com/us/search?q=${encodeURIComponent(title)}`,
}));
