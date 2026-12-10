/** Text for the People search (components/people/PeopleFilter.tsx): lower case, no accents, words only, so
 *  "lemaitre" finds Lemaître and "e=mc2" still finds Einstein. Shared by the server (data-search) and the browser. */
export const normalizeSearch = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
