// SO Digital's own photographs, sent by the owner on 27–28 Dec 2026 and colour graded (exposure, white balance, contrast,
// colour only; no change to anyone's face or body). Files: public/images/work/photography, each with a "-thumb" twin.
// The owner also sent rice ceremony photos of a baby. They stay off the site until the parents have agreed.
const photo = (name, width, height, client, kind, alt) => ({
  src: `/images/work/photography/${name}.webp`,
  thumb: `/images/work/photography/${name}-thumb.webp`,
  width, height, client, kind, alt,
});

export const photos = {
  laughing: photo("bengali-wedding-couple-laughing", 1097, 1500, "Bengali wedding", "Couple portrait", "Bengali bride and groom laughing together in shola mukut and topor, wearing rose garlands"),
  portrait: photo("bengali-wedding-couple-portrait", 1027, 1500, "Bengali wedding", "Couple portrait", "Bengali bride in a red Benarasi saree and groom in a topor smiling at the camera"),
  khoi: photo("bengali-wedding-khoi-ritual", 1200, 873, "Bengali wedding", "Ritual", "Bride and groom offering khoi (puffed rice) together during a Bengali wedding ritual"),
  rings: photo("engagement-rings-silhouette", 1009, 1500, "Engagement", "Ring portrait", "Silhouette of a couple holding their two engagement rings together against bright light"),
  forestKiss: photo("couple-shoot-forest-kiss", 1033, 1500, "Couple shoot", "Outdoor", "Couple shoot among trees in soft sunlight, the woman in a long pink gown"),
  forestGown: photo("couple-shoot-forest-pink-gown", 1027, 1500, "Couple shoot", "Outdoor", "Couple looking at each other on a forest path, he in a black suit and she in a flowing pink gown"),
  bridge: photo("couple-shoot-howrah-bridge", 1200, 908, "Couple shoot", "Howrah Bridge", "Couple in a kurta and a red saree by the river in front of Howrah Bridge, with pigeons flying"),
  rain: photo("saree-portrait-in-the-rain", 1200, 1254, "Portrait shoot", "Saree in the rain", "Woman in a striped saree enjoying the rain on a tree-lined road"),
  mother: photo("rice-ceremony-mother-portrait", 1200, 1282, "Rice ceremony", "Candid portrait", "Candid portrait of a mother in a gold saree at her child's rice ceremony"),
};
