// Central map of locally stored photos (public/images/...).
// Components fall back to <Placeholder> when a key is missing here,
// so adding/removing an image never breaks a page.
//
// To replace any photo: drop a new file at the same path (same name).

/** Tour card / detail photos, keyed by tour slug. */
export const tourPhotos: Record<string, string> = {
  "turkey-5-days": "/images/tours/turkey-5-days.jpg",
  "turkey-11-days": "/images/tours/turkey-11-days.jpg",
  "sri-lanka-maldives": "/images/tours/sri-lanka-maldives.jpg",
  "trio-thailand-malaysia-sri-lanka": "/images/tours/trio-thailand-malaysia-sri-lanka.jpg",
  "bali-indonesia": "/images/tours/bali-indonesia.jpg",
  "sri-lanka": "/images/tours/sri-lanka.jpg",
  "malaysia-5-days": "/images/tours/malaysia-5-days.jpg",
  "thailand-5-days": "/images/tours/thailand-5-days.jpg",
  "dubai-5-days": "/images/tours/dubai-5-days.jpg",
  egypt: "/images/tours/egypt.jpg",
  mauritius: "/images/tours/mauritius.jpg",
  "south-africa": "/images/tours/south-africa.jpg",
  uzbekistan: "/images/tours/uzbekistan.jpg",
  baku: "/images/tours/baku.jpg",
};

/** Hotel card photos, keyed by hotel name (lib/content.ts). */
export const hotelPhotos: Record<string, string> = {
  "Makkah Tower": "/images/hotels/makkah-tower.jpg",
  "Al Safwah Tower 3": "/images/hotels/al-safwah-tower-3.jpg",
  Voco: "/images/hotels/voco.jpg",
  "Pullman ZamZam Makkah": "/images/hotels/pullman-zamzam.jpg",
  "Doubletree By Hilton Jabal Omar Makkah": "/images/hotels/doubletree-jabal-omar.jpg",
  "Anjum Hotel": "/images/hotels/anjum-hotel.jpg",
  "M Hotel Makkah by Millennium": "/images/hotels/m-hotel-makkah.jpg",
  "Le Meridien Towers Makkah": "/images/hotels/le-meridien-towers.jpg",
  "Kiswah Tower": "/images/hotels/kiswah-tower.jpg",
  "Saif Al Majd": "/images/hotels/saif-al-majd.jpg",
  "Jadda al Khalil": "/images/hotels/jadda-al-khalil.jpg",
  "Bullorah al durrah hotel makkah": "/images/hotels/bullorah-al-durrah.jpg",
  "Dorrat Al Akhyar": "/images/hotels/dorrat-al-akhyar.jpg",
  "Emaar Grand": "/images/hotels/emaar-grand.jpg",
  "Emaar Al Khalil": "/images/hotels/emaar-al-khalil.jpg",
  "Emaar Al Andalusia": "/images/hotels/emaar-al-andalusia.jpg",
  "Emaar Worth Elite Hotel": "/images/hotels/emaar-worth-elite.jpg",
  "Emaar Al Manar Hotel": "/images/hotels/emaar-al-manar.jpg",
  // Madinah hotels
  "Dar Al Taqwa Hotel": "/images/hotels/dar-al-taqwa.jpg",
  "Anwar Al Madinah Mövenpick": "/images/hotels/movenpick-madinah.jpg",
  "Ritz Al Madinah": "/images/hotels/ritz-al-madinah.jpg",
  "Grand Zowar": "/images/hotels/grand-zowar.jpg",
  "Zowar International": "/images/hotels/zowar-international.jpg",
  "Odst Al Madinah": "/images/hotels/odst-al-madinah.jpg",
  "Diyafat Al Mokhtara": "/images/hotels/diyafat-al-mokhtara.jpg",
  "Waqf Outhman Bin Affan": "/images/hotels/waqf-outhman.jpg",
  "Gulnar Taiba": "/images/hotels/gulnar-taiba.jpg",
  "Rou Taiba": "/images/hotels/rou-taiba.jpg",
  "Marjan International": "/images/hotels/marjan-international.jpg",
};

/** Home "Popular Destinations" photos, keyed by destination name. */
export const destinationPhotos: Record<string, string> = {
  Dubai: "/images/tours/dubai-5-days.jpg",
  Istanbul: "/images/tours/turkey-5-days.jpg",
  "Kuala Lumpur": "/images/tours/malaysia-5-days.jpg",
  Maldives: "/images/tours/sri-lanka-maldives.jpg",
  Baku: "/images/tours/baku.jpg",
  Uzbekistan: "/images/tours/uzbekistan.jpg",
};

/** Visa detail-page landmark photos, keyed by visa slug. */
export const visaPhotos: Record<string, string> = {
  "saudi-arabia": "/images/destinations/madinah-nabawi.jpg",
  dubai: "/images/tours/dubai-5-days.jpg",
  uk: "/images/destinations/uk.jpg",
  schengen: "/images/destinations/schengen.jpg",
  turkey: "/images/tours/turkey-5-days.jpg",
  malaysia: "/images/tours/malaysia-5-days.jpg",
  usa: "/images/destinations/usa.jpg",
  australia: "/images/destinations/australia.jpg",
  canada: "/images/destinations/canada.jpg",
  thailand: "/images/tours/thailand-5-days.jpg",
  egypt: "/images/tours/egypt.jpg",
  "sri-lanka": "/images/tours/sri-lanka.jpg",
  mauritius: "/images/tours/mauritius.jpg",
  "south-africa": "/images/tours/south-africa.jpg",
  indonesia: "/images/tours/bali-indonesia.jpg",
  uzbekistan: "/images/tours/uzbekistan.jpg",
  azerbaijan: "/images/tours/baku.jpg",
};

/**
 * Tour detail-page gallery photos, keyed by tour slug.
 * Array index = gallery slot; `undefined` slots fall back to the main
 * tour photo (slot 0) or the gradient Placeholder.
 */
export const tourGalleryPhotos: Record<string, (string | undefined)[]> = {
  "turkey-5-days": [
    undefined, // slot 0 → main Istanbul photo
    "/images/tours/gallery/blue-mosque.jpg",
    "/images/tours/gallery/bosphorus.jpg",
    "/images/tours/gallery/cappadocia.jpg",
  ],
  "turkey-11-days": [
    undefined, // slot 0 → main Istanbul photo
    "/images/tours/gallery/cappadocia.jpg",
    "/images/tours/gallery/blue-mosque.jpg",
    "/images/tours/gallery/bosphorus.jpg",
  ],
  uzbekistan: [
    undefined, // slot 0 → main Registan photo
    "/images/tours/gallery/shah-i-zinda.jpg",
    "/images/tours/gallery/bukhara.jpg",
    "/images/tours/gallery/tashkent.jpg",
  ],
  "sri-lanka-maldives": [
    undefined, // slot 0 → main overwater-villa photo
    "/images/tours/gallery/bentota.jpg",
    "/images/tours/gallery/colombo.jpg",
    "/images/tours/gallery/coral-reef.jpg",
  ],
  "trio-thailand-malaysia-sri-lanka": [
    undefined, // slot 0 → main Bangkok photo
    "/images/tours/gallery/kl-twin-towers.jpg",
    "/images/tours/gallery/pattaya.jpg",
    "/images/tours/gallery/colombo.jpg",
  ],
  "bali-indonesia": [
    undefined, // slot 0 → main Ubud terraces photo
    "/images/tours/gallery/nusa-penida.jpg",
    "/images/tours/gallery/tanah-lot.jpg",
    "/images/tours/gallery/bali-swing.jpg",
  ],
  "sri-lanka": [
    undefined, // slot 0 → main Kandy/resort photo
    "/images/tours/gallery/tea-hills.jpg",
    "/images/tours/gallery/bentota.jpg",
    "/images/tours/gallery/colombo.jpg",
  ],
  baku: [
    undefined, // slot 0 → main Flame Towers photo
    "/images/tours/gallery/baku-old-city.jpg",
    "/images/tours/gallery/gobustan.jpg",
    "/images/tours/gallery/gabala.jpg",
  ],
  "malaysia-5-days": [
    undefined, // slot 0 → main Petronas photo
    "/images/tours/gallery/batu-caves.jpg",
    "/images/tours/gallery/genting.jpg",
    "/images/tours/gallery/kl-skyline.jpg",
  ],
  "thailand-5-days": [
    undefined, // slot 0 → main Grand Palace photo
    "/images/tours/gallery/pattaya.jpg",
    "/images/tours/gallery/floating-market.jpg",
    "/images/tours/gallery/coral-island.jpg",
  ],
  "dubai-5-days": [
    undefined, // slot 0 → main Burj Khalifa photo
    "/images/tours/gallery/desert-safari.jpg",
    "/images/tours/gallery/dubai-marina.jpg",
    "/images/tours/gallery/sheikh-zayed-mosque.jpg",
  ],
  egypt: [
    undefined, // slot 0 → main Pyramids photo
    "/images/tours/gallery/sphinx.jpg",
    "/images/tours/gallery/egyptian-museum.jpg",
    "/images/tours/gallery/nile-cruise.jpg",
  ],
  mauritius: [
    undefined, // slot 0 → main Île aux Cerfs photo
    "/images/tours/gallery/chamarel.jpg",
    "/images/tours/gallery/grand-baie.jpg",
    "/images/tours/gallery/catamaran.jpg",
  ],
  "south-africa": [
    undefined, // slot 0 → main Table Mountain photo
    "/images/tours/gallery/cape-of-good-hope.jpg",
    "/images/tours/gallery/garden-route.jpg",
    "/images/tours/gallery/wine-lands.jpg",
  ],
};

/** Umrah package card photos, keyed by package name (lib/content.ts). */
export const umrahPhotos: Record<string, string> = {
  "Economy Umrah": "/images/umrah/economy-umrah.jpg",
  "Premium Umrah": "/images/umrah/premium-umrah.jpg",
  "Ramadan Special": "/images/umrah/ramadan-special.jpg",
};

/**
 * Homepage hero background slideshow (auto-rotates).

 * `pos` = CSS object-position focus point, so the subject (Kaaba / green dome)
 * stays in frame when tall mobile screens crop the wide photo.
 */
export const heroPhotos = [
  { src: "/images/destinations/makkah-hero.jpg", alt: "Masjid al-Haram, Makkah", pos: "48% 62%" },
  { src: "/images/destinations/madinah-hero.jpg", alt: "Masjid an-Nabawi, Madinah", pos: "60% 50%" },
  { src: "/images/destinations/makkah-hero-2.jpg", alt: "Masjid al-Haram, Makkah", pos: "50% 45%" },
  { src: "/images/destinations/madinah-hero-2.jpg", alt: "Masjid an-Nabawi, Madinah", pos: "50% 35%" },
];
