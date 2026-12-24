// A package that parses text it was given.
export const isInvalid = (text) => Number.isNaN(new Date(text).getTime());
