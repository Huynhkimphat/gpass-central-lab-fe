export const isMatching = (string: string, keyword: string) => {
  return string.toLowerCase().trim().includes(keyword.toLowerCase().trim());
};

export const isNearlyExactMatching = (string: string, keyword: string) => {
  return string.toLowerCase().trim() === keyword.toLowerCase().trim();
};

export const serializeStringStorage = (value: unknown) => {
  return JSON.stringify(value);
};

export const deserializeStringStorage = (value: string) => {
  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
};
