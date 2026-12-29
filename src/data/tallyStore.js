// Where the likes and the visits are counted: the address of a Firebase Realtime Database that holds nothing but
// two numbers for every day, under the rules in tally.rules.json. It is no secret, since every browser that opens
// the page asks there. As long as it is empty the site counts nothing and shows no counts.
export const TALLY_URL = '';
