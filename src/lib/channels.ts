export interface Channel {
  id: string;
  name: string;
  /** What the remote shows, when the full name is too long for it. */
  short?: string;
  /** Network, for shows. */
  by?: string;
  years?: string;
}

/** The running order. A channel's number is its place in this list. */
export const groups: { label: string; channels: Channel[] }[] = [
  {
    label: "Me",
    channels: [
      { id: "top", name: "Nine games" },
      { id: "about", name: "Hello" },
      { id: "faith", name: "Faith" },
      { id: "dots", name: "Connecting dots" },
      { id: "teaching", name: "Teaching" },
      { id: "computers", name: "Computers" },
      { id: "habits", name: "Small things" },
    ],
  },
  {
    label: "Shows",
    channels: [
      { id: "shows", name: "All thirteen shows", short: "Thirteen shows" },
      { id: "stranger-things", name: "Stranger Things", by: "Netflix", years: "2016 to 2025" },
      { id: "dark", name: "Dark", by: "Netflix", years: "2017 to 2020" },
      { id: "airbender", name: "Avatar: The Last Airbender", short: "Avatar", by: "Netflix", years: "2024 to now" },
      { id: "designated-survivor", name: "Designated Survivor", short: "Desig. Survivor", by: "ABC, then Netflix", years: "2016 to 2019" },
      { id: "touch", name: "Touch", by: "Fox", years: "2012 to 2013" },
      { id: "house-of-cards", name: "House of Cards", by: "Netflix", years: "2013 to 2018" },
      { id: "newsroom", name: "The Newsroom", by: "HBO", years: "2012 to 2014" },
      { id: "morning-show", name: "The Morning Show", short: "Morning Show", by: "Apple TV", years: "2019 to now" },
      { id: "silicon-valley", name: "Silicon Valley", by: "HBO", years: "2014 to 2019" },
      { id: "wonder-years", name: "The Wonder Years", short: "Wonder Years", by: "ABC", years: "until 1993" },
      { id: "pete-and-pete", name: "The Adventures of Pete & Pete", short: "Pete & Pete", by: "Nickelodeon", years: "1993 to 1996" },
      { id: "all-that", name: "All That", by: "Nickelodeon", years: "1994 to 2020" },
      { id: "beavis", name: "Beavis and Butt-Head", short: "Beavis", by: "MTV", years: "from 1993" },
    ],
  },
  {
    label: "Films",
    channels: [
      { id: "films", name: "All fifteen films", short: "Fifteen films" },
      { id: "pirates", name: "Pirates of Silicon Valley", short: "Pirates", years: "1999" },
      { id: "jobs", name: "The Steve Jobs films", short: "Jobs films", years: "2013, 2015" },
      { id: "antitrust", name: "Antitrust", years: "2001" },
      { id: "blackberry", name: "BlackBerry", years: "2023" },
      { id: "tschick", name: "Tschick", years: "2016" },
      { id: "stand-by-me", name: "Stand by Me", years: "1986" },
      { id: "crater", name: "Crater", years: "2023" },
      { id: "goldfinch", name: "The Goldfinch", years: "2019" },
      { id: "interstellar", name: "Interstellar", years: "2014" },
      { id: "inception", name: "Inception", years: "2010" },
      { id: "tenet", name: "Tenet", years: "2020" },
      { id: "harry-potter", name: "Harry Potter", years: "2001 to 2011" },
      { id: "jack", name: "Jack", years: "1996" },
      { id: "peter-pan", name: "Peter Pan", years: "2003" },
      { id: "angels", name: "Angels & Demons", years: "2009" },
    ],
  },
  { label: "Say hello", channels: [{ id: "find-me", name: "Connect with me", short: "Connect" }] },
];

export const channels = groups.flatMap((group) => group.channels);
export const numberOf = (id: string) => channels.findIndex((channel) => channel.id === id) + 1;
