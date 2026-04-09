export const getSuggestions = async (query) => {
  try {
    return ["apple", "banana", "car", "dog"].filter((item) =>
      item.includes(query.toLowerCase())
    );
  } catch (err) {
    console.error(err);
    return [];
  }
};