export interface Channel {
  id: string;
  name: string;
  /** What the remote shows, when the full name is too long for it. */
  short?: string;
  /** Network, for shows. */
  by?: string;
  years?: string;
  /** Official uploads on YouTube: video, whose channel it is on, and what the button says. */
  trailers?: [video: string, owner: string, label?: string][];
}

/** The running order. A channel's number is its place in this list. */
export const groups: { label: string; channels: Channel[] }[] = [
  {
    label: "Me",
    channels: [
      { id: "top", name: "Six games" },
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
      { id: "shows", name: "All twelve shows", short: "Twelve shows" },
      { id: "stranger-things", name: "Stranger Things", by: "Netflix", years: "2016 to 2025", trailers: [["b9EkMc79ZSU", "Netflix"]] },
      { id: "dark", name: "Dark", by: "Netflix", years: "2017 to 2020", trailers: [["ESEUoa-mz2c", "Netflix"]] },
      { id: "airbender", name: "Avatar: The Last Airbender", short: "Avatar", by: "Netflix", years: "2024 to now", trailers: [["ByAn8DF8Ykk", "Netflix"]] },
      { id: "designated-survivor", name: "Designated Survivor", short: "Desig. Survivor", by: "ABC, then Netflix", years: "2016 to 2019", trailers: [["TLEtDPiAoIM", "eOne"]] },
      { id: "house-of-cards", name: "House of Cards", by: "Netflix", years: "2013 to 2018", trailers: [["8QnMmpfKWvo", "Netflix"]] },
      { id: "newsroom", name: "The Newsroom", by: "HBO", years: "2012 to 2014", trailers: [["gRuYXaJ3OB0", "HBO Latino"]] },
      { id: "morning-show", name: "The Morning Show", short: "Morning Show", by: "Apple TV", years: "2019 to now", trailers: [["BeXtt2X6nDk", "Apple TV"]] },
      { id: "silicon-valley", name: "Silicon Valley", by: "HBO", years: "2014 to 2019", trailers: [["qYHp-5h1y5o", "HBO"]] },
      { id: "wonder-years", name: "The Wonder Years", short: "Wonder Years", by: "ABC", years: "until 1993" },
      { id: "pete-and-pete", name: "The Adventures of Pete & Pete", short: "Pete & Pete", by: "Nickelodeon", years: "1993 to 1996", trailers: [["RZNiBhCDSd4", "Nickelodeon", "Watch a clip"]] },
      { id: "all-that", name: "All That", by: "Nickelodeon", years: "1994 to 2020", trailers: [["G2HHBcl6xIU", "All That", "Watch the funny bits"]] },
      { id: "beavis", name: "Beavis and Butt-Head", short: "Beavis", by: "MTV", years: "from 1993", trailers: [["3DSSDUI0Cis", "Paramount+"]] },
    ],
  },
  {
    label: "Films",
    channels: [
      { id: "films", name: "All twelve films", short: "Twelve films" },
      { id: "pirates", name: "Pirates of Silicon Valley", short: "Pirates", years: "1999" },
      { id: "jobs", name: "The Steve Jobs films", short: "Jobs films", years: "2013, 2015", trailers: [["FrvkCS0ZGPU", "Rotten Tomatoes", "Trailer for Jobs"], ["aEr6K1bwIVs", "Universal Pictures", "Trailer for Steve Jobs"]] },
      { id: "antitrust", name: "Antitrust", years: "2001", trailers: [["I7hhqX1PANU", "Rotten Tomatoes"]] },
      { id: "blackberry", name: "BlackBerry", years: "2023", trailers: [["cXL_HDzBQsM", "IFC"]] },
      { id: "tschick", name: "Tschick", years: "2016", trailers: [["l_kEfmsJxTw", "Studiocanal"]] },
      { id: "stand-by-me", name: "Stand by Me", years: "1986", trailers: [["9UUcTNZKrks", "Sony Pictures"]] },
      { id: "crater", name: "Crater", years: "2023", trailers: [["0xKlE8dIk40", "Disney"]] },
      { id: "goldfinch", name: "The Goldfinch", years: "2019", trailers: [["IcG06hZooHM", "Warner Bros."]] },
      { id: "harry-potter", name: "Harry Potter", years: "2001 to 2011", trailers: [["l91Km49W9qI", "Harry Potter"]] },
      { id: "jack", name: "Jack", years: "1996" },
      { id: "peter-pan", name: "Peter Pan", years: "2003" },
      { id: "angels", name: "Angels & Demons", years: "2009", trailers: [["ekfTP1UQG1o", "Sony Pictures"]] },
    ],
  },
  { label: "Say hello", channels: [{ id: "find-me", name: "Connect with me", short: "Connect" }] },
];

export const channels = groups.flatMap((group) => group.channels);
export const numberOf = (id: string) => channels.findIndex((channel) => channel.id === id) + 1;
