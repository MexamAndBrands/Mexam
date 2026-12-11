// Brand data source.
// Add/edit brands here — no need to touch brands.js.
// `image` is optional: if missing or the file fails to load, the UI
// automatically falls back to a big initial letter filling the rectangle.
// `website` is optional: if present, the image links out to that site.
// `description` is the paragraph shown next to the image on wide screens.
// `colors` paints the brand's band in its own palette:
//   bg     — band background
//   text   — name and description (keep 4.5:1 or more against bg)
//   accent — the small tag line under the name
//   media  — optional backdrop behind the image (e.g. "#ffffff" for a
//            product shot on white)
// `logo` is optional: when set, the brand's logo replaces the text name.
// `fit` controls how the image fills its window:
//   "cover"   — crop to fill (photos, screenshots)
//   "contain" — show the whole image on the media backdrop (packshots, logos)
//   omitted   — decide from the image's shape: if it is much taller or
//               wider than the window it is shown whole, otherwise cropped

window.MEXA_BRANDS = [
  {
    name: "Ecomoist",
    tag: "Non-toxic electronics care",
    description: "We develop advanced, non-toxic cleaning solutions that not only enhance the lifespan of electronic devices but also contribute to a more sustainable and healthier future.",
    image: "assets/brands/ecomoist-product.webp",
    logo: "assets/brands/ecomoist-logo.webp",
    website: "https://ecomoist.online/",
    fit: "contain",
    // Sage, leaf green and forest from the Ecomoist logo and bottle
    colors: { bg: "#e0e8d9", text: "#303b2a", accent: "#4a6340", media: "#ffffff" },
  },
  {
    name: "Origin Vanilla",
    tag: "Hecho en México",
    description: "Mexican vanilla beans, extract and paste, grown and made in the birthplace of vanilla. Every bean is hand-picked and cured for months in Papantla, Veracruz, the traditional Mexican way.",
    image: "assets/brands/origin-vanilla-product.webp",
    logo: "assets/brands/origin-vanilla-logo.svg",
    website: "https://vanilla-brand.mexamltd.workers.dev/",
    fit: "contain",
    // The "Origen" palette from the Origin Vanilla site: Vainilla cream,
    // Cacao text, Canela oscura accent (passes AA at small sizes)
    colors: { bg: "#fce9d0", text: "#582725", accent: "#8f5419", media: "#ffffff" },
  },
];
