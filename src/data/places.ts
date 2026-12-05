export interface Place {
  city: string;
  state: string;
  zip: string;
}

export const places = {
  seattle: { city: "Seattle", state: "WA", zip: "98101" },
  austin: { city: "Austin", state: "TX", zip: "78701" },
  denver: { city: "Denver", state: "CO", zip: "80202" },
  chicago: { city: "Chicago", state: "IL", zip: "60601" },
  atlanta: { city: "Atlanta", state: "GA", zip: "30303" },
  raleigh: { city: "Raleigh", state: "NC", zip: "27601" },
  boston: { city: "Boston", state: "MA", zip: "02108" },
  phoenix: { city: "Phoenix", state: "AZ", zip: "85004" },
  minneapolis: { city: "Minneapolis", state: "MN", zip: "55401" },
  portland: { city: "Portland", state: "OR", zip: "97204" },
  nashville: { city: "Nashville", state: "TN", zip: "37203" },
  columbus: { city: "Columbus", state: "OH", zip: "43215" },
  saltlake: { city: "Salt Lake City", state: "UT", zip: "84101" },
  pittsburgh: { city: "Pittsburgh", state: "PA", zip: "15222" },
  sandiego: { city: "San Diego", state: "CA", zip: "92101" },
  charlotte: { city: "Charlotte", state: "NC", zip: "28202" },
  dallas: { city: "Dallas", state: "TX", zip: "75201" },
  madison: { city: "Madison", state: "WI", zip: "53703" },
  kansascity: { city: "Kansas City", state: "MO", zip: "64106" },
  tampa: { city: "Tampa", state: "FL", zip: "33602" },
} satisfies Record<string, Place>;

export type PlaceKey = keyof typeof places;

export const stateNames: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado",
  CT: "Connecticut", DE: "Delaware", FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho",
  IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana",
  ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi",
  MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
  NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma",
  OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota",
  TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington",
  WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming", DC: "District of Columbia",
};
