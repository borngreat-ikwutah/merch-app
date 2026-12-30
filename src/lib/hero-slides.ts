const IMAGES = [
  "https://images.pexels.com/photos/19227245/pexels-photo-19227245.jpeg", // Kitchen
  "https://images.pexels.com/photos/36363112/pexels-photo-36363112.jpeg", // Living room
  "https://images.pexels.com/photos/6301172/pexels-photo-6301172.jpeg", // Bedroom
  "https://images.pexels.com/photos/10842806/pexels-photo-10842806.jpeg", // Bathroom
  "https://images.pexels.com/photos/5998040/pexels-photo-5998040.jpeg", // Living room sofa
  "https://images.pexels.com/photos/5008410/pexels-photo-5008410.jpeg", // Kitchen appliances
  "https://images.pexels.com/photos/8031884/pexels-photo-8031884.jpeg", // Storage shelves
  "https://images.pexels.com/photos/11775402/pexels-photo-11775402.jpeg", // Dining table
  "https://images.pexels.com/photos/10821421/pexels-photo-10821421.jpeg", // Lighting
  "https://images.pexels.com/photos/5825398/pexels-photo-5825398.jpeg", // Cozy living room
];

const TEXT_CONTENT = [
  {
    headline: "Make Every Room Feel Like Home.",
    subheading:
      "Shop kitchen, living, and bedroom essentials that bring comfort and style to every corner.",
  },
  {
    headline: "Beautiful Basics for Better Living.",
    subheading:
      "Quality housewares for cooking, dining, and relaxing — new arrivals every week.",
  },
  {
    headline: "Refresh Your Space, One Room at a Time.",
    subheading:
      "From cookware to cozy bedding, find pieces that make your house feel like home.",
  },
  {
    headline: "The Home Edit.",
    subheading:
      "Furniture, decor, and everyday essentials curated for modern living.",
  },
  {
    headline: "Gather, Cook, Relax, Repeat.",
    subheading:
      "Everything you need to host, dine, and unwind — shop the housewares collection.",
  },
];

/**
 * Plain (non-server-function) slide generator so the home route loader runs
 * identically during SSR and client-side navigation.
 */
export function getHeroSlides() {
  // Randomize images
  const shuffledImages = [...IMAGES].sort(() => 0.5 - Math.random());

  // Randomize text
  const shuffledText = [...TEXT_CONTENT].sort(() => 0.5 - Math.random());

  const slides = shuffledImages.slice(0, 5).map((url, index) => {
    const text = shuffledText[index % shuffledText.length];
    return {
      id: index,
      url,
      alt: "AOD Stores home collection",
      headline: text.headline,
      subheading: text.subheading,
    };
  });

  return slides;
}
