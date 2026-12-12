export const campaigns = [
  {
    slug: "fashion-editorial", title: "Traditional Fashion Design", alt: "Traditional fashion editorial",
    story: "Embroidered fabrics and traditional silhouettes in soft light.",
  },
  {
    slug: "fashionably-pernia",
    title: "Fashionably Pernia",
    alt: "Fashionably Pernia campaign",
    story: "A wedding story told through embroidered clothes, flowers and family.",
    poster: "https://www.cultreboat.com/Grids/FASHIONABLYPERNIA/FASHIONABLYPERNIA-insta1.png",
    video: "https://www.cultreboat.com/instareel/snapgram.io_9r97vfingss8.mp4",
  },
  {
    slug: "gur-organics", title: "Gur Organics", alt: "Gur Organics campaign",
    story: "Golden fields and weathered stone frame the collection.",
  },
  {
    slug: "fashion-photography", title: "Fashion Photography", alt: "Fashion photography portfolio image",
    story: "A fashion portrait shaped by warm light and deep shadow.",
  },
  {
    slug: "kalki-fashion",
    title: "Kalki Fashion",
    alt: "Kalki Fashion creative direction",
    story: "A black-and-white portrait in motion.",
    film: "https://www.youtube.com/watch?v=C-4C4VnyZco",
  },
  {
    slug: "product-photography", title: "Product Photography", alt: "Product photography portfolio image",
    story: "A close-up of red fabric and metallic embroidery.",
  },
];

// Homepage carousel: high-resolution photographs from the studio's shoots (files in /public/shoots).
export const homeCampaigns = [
  ["peach-lehenga-twirl", "Peach & Gold Lehenga", "Woman twirling in a peach and gold lehenga", "A peach and gold lehenga caught mid-turn."],
  ["embellished-lehenga-duo", "Embellished Pairs", "Two models in embellished lehenga sets", "Two embroidered sets in sage and bronze, framed by palm shadows."],
  ["scalloped-lehenga-haveli", "Haveli Festive Edit", "Couple in festive wear inside a rose-pink haveli", "Scalloped silk in every festive colour, scattered with rose petals."],
  ["tissue-drape-couture", "Tissue Drape Couture", "Model in a gold tissue drape and crystal-embellished bustier", "Gold tissue, crystal beading and hand chains in classical light."],
  ["chartreuse-tulle-gown", "Tulle in the Bamboo", "Model in a chartreuse tulle gown beside a four-poster bed", "Tiered chartreuse tulle beside a four-poster bed in a bamboo grove."],
  ["velvet-gown-appliques", "Velvet & Gold", "Model in a black velvet gown with gold appliqués on patterned tiles", "Black velvet and metal blossoms on painted cement tiles."],
  ["red-sequin-lehenga", "Red Sequins", "Model in a red sequinned lehenga in a painted hall", "Red sequins and a sheer dupatta in a painted hall."],
  ["printed-shirts-skate", "Printed Shirts", "Two men in printed shirts, one holding a skateboard", "Graphic prints and a skateboard at the quarry's edge."],
].map(([slug, title, alt, story]) => ({ slug, title, alt, story, poster: `/shoots/${slug}.webp` }));
