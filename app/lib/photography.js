// SO Digital's own photographs, sent by the owner on 27–28 Dec 2026 and colour graded (exposure, white balance, contrast,
// colour only; no change to anyone's face or body). Files: public/images/work/photography, each with a "-thumb" twin.
// The owner confirmed on 28 Dec 2026 that the couples and models, and the baby's parents, agreed to these being public.
// If anyone changes their mind, delete the entry here and both image files.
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
  mother: photo("rice-ceremony-mother-portrait", 1200, 1282, "Annaprashan", "Candid portrait", "Candid portrait of a mother in a gold saree at her child's annaprashan (rice ceremony)"),
  closeUp: photo("couple-shoot-close-up-laughing", 1200, 1255, "Couple shoot", "Close-up", "Close-up of a couple laughing, nose to nose, under a white veil"),
  reflection: photo("model-shoot-water-reflection", 1080, 1500, "Model shoot", "Reflection", "Upside-down reflection of a woman in a white and black saree on still water"),
  muralGreen: photo("saree-shoot-durga-mural-green", 1166, 1500, "Saree shoot", "Old Kolkata wall", "Woman in a white jamdani saree beside an old wall painted with Durga's face, pigeons at her feet"),
  muralWalk: photo("saree-shoot-durga-mural-walk", 1109, 1500, "Saree shoot", "Old Kolkata wall", "Barefoot model in a black and white jamdani saree walking past a painted face of Durga"),
  haldiLaugh: photo("haldi-bride-laughing", 1200, 1294, "Haldi", "Candid", "Bride with turmeric on her face laughing out loud at her haldi ceremony"),
  haldiHands: photo("haldi-turmeric-hands", 1200, 1278, "Haldi", "Ritual", "Four hands putting turmeric on a smiling bride's cheeks at her gaye holud"),
  haldiPetals: photo("haldi-flower-petals", 1085, 1276, "Haldi", "Flower shower", "Family in yellow sarees showering flower petals on the bride during haldi"),
  haldiGlasses: photo("haldi-bride-sunglasses", 1200, 1255, "Haldi", "Candid", "Smiling bride in sunglasses and flower jewellery at her haldi"),
  nightCouple: photo("bengali-wedding-night-couple", 1200, 1266, "Bengali wedding", "Night portrait", "Bride in a red Benarasi saree touching the groom's face in warm low light after a Bengali wedding"),
  bride: photo("bengali-bride-portrait", 1158, 1500, "Bengali wedding", "Bridal portrait", "Bengali bride in a white and red mukut, red veil and gold jewellery, smiling outdoors"),
  redGown: photo("couple-shoot-red-gown-dusk", 1200, 1447, "Couple shoot", "Dusk", "Couple forehead to forehead under a stormy evening sky, her red gown flying in the wind"),
  walkway: photo("couple-shoot-garden-walkway", 1200, 768, "Couple shoot", "Garden", "Couple in a green kurta and a yellow saree under a bamboo-roofed garden walkway"),
  silhouette: photo("couple-silhouette", 1200, 829, "Couple shoot", "Silhouette", "Silhouette of a man kissing a woman's forehead against a dim wall"),
  redLight: photo("bride-in-red-light", 1200, 1345, "Bengali wedding", "Creative light", "Bride's profile in darkness, lit by two beams of red light"),
  babySmile: photo("annaprashan-baby-topor-smile", 1200, 1273, "Annaprashan", "Baby portrait", "Smiling baby in a decorated topor and white flower garland at his annaprashan"),
  babyTopor: photo("annaprashan-baby-topor-portrait", 1200, 1287, "Annaprashan", "Baby portrait", "Baby in a topor and jasmine garland looking to the side at a rice ceremony"),
  babyFunny: photo("annaprashan-baby-funny-face", 1200, 1267, "Annaprashan", "Candid", "Baby in a topor making a funny face after tasting food at the rice ceremony"),
  babyParents: photo("annaprashan-parents-and-baby", 1200, 969, "Annaprashan", "Family", "Parents sitting on stage with their baby at his annaprashan, the mother in a gold saree"),
  babyFamily: photo("annaprashan-family-portrait", 1200, 917, "Annaprashan", "Family", "Family portrait of parents and baby in front of a red flower wall at an annaprashan"),
  babyFather: photo("annaprashan-father-kiss", 1200, 1083, "Annaprashan", "Candid", "Father kissing his baby on the cheek at the annaprashan"),
};
