export const memories = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  image: `./photos/PHOTO_${index + 1}.jpeg`,
  placeholder: null,
  date: `Month ${(index + 1) * 2}`,
  caption: `MEMORY_${index + 1}`,
}));
