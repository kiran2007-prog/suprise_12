const titles = [
  "Where It Began",
  "Getting Closer",
  "Little Things",
  "Late Night Talks",
  "Our Laughter",
  "Halfway to Forever",
  "Through It All",
  "Feeling Like Home",
  "Growing Together",
  "Quiet Moments",
  "Choosing You",
  "One Whole Year",
];

const descriptions = [
  "The first page of a story I never want to stop reading.",
  "Somewhere between hello and goodnight, you became my favourite person.",
  "The smallest moments with you somehow felt the biggest.",
  "Hours passed like minutes, and I never wanted to hang up.",
  "You gave me a kind of happiness I did not know I was missing.",
  "Six months in, and I was only falling deeper.",
  "Not every day was easy, but every day with you was worth it.",
  "I stopped looking for a place to belong. It was you.",
  "We changed, we learned, and we did it side by side.",
  "Even silence feels beautiful when I share it with you.",
  "Every single day, I would choose you all over again.",
  "Twelve months of us, and this is only the beginning.",
];

// To add a photo: put it in public/photos and set photo: "./photos/name.jpg"
export const months = titles.map((title, index) => ({
  number: index + 1,
  title,
  description: descriptions[index],
  photo: `./photos/PHOTO_${index + 1}.jpeg`,
  placeholder: null,
}));
