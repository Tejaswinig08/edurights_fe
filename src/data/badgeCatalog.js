/**
 * Complete Collectible Badge Catalog mapped 1:1 to real MongoDB badge records
 * created in server/src/controllers/quizController.js (MODULE_BADGES + LEVEL_BADGES).
 */
export const BADGE_CATALOG = [
  // Module Conquest Badges (Gold / Royal Enamel)
  {
    id: "safety-guardian",
    name: "Safety Guardian",
    tier: "gold",
    category: "Realm Conquest",
    description: "Conquered Safety Forest by scoring 70%+ on Protection & Identity.",
    condition: "Score 70%+ in Safety Forest (My Safety & Identity)",
  },
  {
    id: "life-protector",
    name: "Life Protector",
    tier: "gold",
    category: "Realm Conquest",
    description: "Mastered Survival, Health, Nutrition & Clean Water across Health & Care Island.",
    condition: "Score 70%+ in Health & Care Island (My Life & Well-being)",
  },
  {
    id: "knowledge-seeker",
    name: "Knowledge Seeker",
    tier: "gold",
    category: "Realm Conquest",
    description: "Unlocked the Education Kingdom and mastered the Right to Education & Development.",
    condition: "Score 70%+ in Education Kingdom (My Learning & Growth)",
  },
  {
    id: "voice-champion",
    name: "Voice Champion",
    tier: "gold",
    category: "Realm Conquest",
    description: "Spoke up respectfully in Children's Voice City for Participation & Expression.",
    condition: "Score 70%+ in Children's Voice City (My Voice & Freedom)",
  },
  {
    id: "equality-hero",
    name: "Equality Hero",
    tier: "gold",
    category: "Realm Conquest",
    description: "Built the Bridge of Belonging in Equality Village for Family Care & Inclusion.",
    condition: "Score 70%+ in Equality Village (My Family, Equality & Inclusion)",
  },
  {
    id: "play-privacy-star",
    name: "Play & Privacy Star",
    tier: "gold",
    category: "Realm Conquest",
    description: "Protected digital secrets & defended the Right to Play in Play & Privacy Peaks.",
    condition: "Score 70%+ in Play & Privacy Peaks (My Play & Privacy)",
  },

  // Level Milestone Badges (Bronze -> Silver -> Royal Gold -> Amethyst)
  {
    id: "welcome-explorer",
    name: "Welcome Explorer",
    tier: "bronze",
    category: "Explorer Rank",
    description: "Took the very first steps into the EduRights Adventure World.",
    condition: "Begin your EduRights journey (Level 1)",
  },
  {
    id: "quick-learner",
    name: "Quick Learner",
    tier: "silver",
    category: "Explorer Rank",
    description: "Reached Explorer Level 2 by earning 100+ XP across quests.",
    condition: "Earn 100 XP to reach Level 2",
  },
  {
    id: "rights-champion",
    name: "Rights Champion",
    tier: "gold",
    category: "Explorer Rank",
    description: "Ascended to Explorer Level 3 by earning 200+ XP.",
    condition: "Earn 200 XP to reach Level 3",
  },
  {
    id: "knowledge-hero",
    name: "Knowledge Hero",
    tier: "purple",
    category: "Explorer Rank",
    description: "Reached Explorer Level 4 with 325+ XP of legal wisdom.",
    condition: "Earn 325 XP to reach Level 4",
  },
  {
    id: "justice-master",
    name: "Justice Master",
    tier: "royal",
    category: "Explorer Rank",
    description: "Attained the highest Explorer Rank (Level 5, 450+ XP) across all realms!",
    condition: "Earn 450 XP to reach Level 5",
  },
];

export function matchCatalogBadge(badgeName = "") {
  const clean = String(badgeName || "")
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}\u{1F300}-\u{1FAFF}]/gu, "")
    .trim()
    .toLowerCase();
  if (!clean) return null;
  return BADGE_CATALOG.find((b) => b.name.toLowerCase() === clean) || null;
}
