// Curated free Unsplash imagery for The Alchemist (dark, cinematic).
const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  heroCocktail: u("photo-1615553186013-06b13fe822e1", 1200),
  barCocktail: u("photo-1620818309871-6255570324d5", 1100),
  cocktailRed: u("photo-1648231839401-e46e880bce14", 1000),
  dish: u("photo-1565686481561-d8ceaa689e01", 1200),
  chef: u("photo-1621494548002-bfc916172ead", 1100),
  interiorPendant: u("photo-1684952058727-ec708af0eadf", 1600),
  interiorWarm: u("photo-1666600638841-4fe4a01ae260", 1200),
  interiorTables: u("photo-1698614082118-8e6eaecb08ef", 1200),
};
