export type YouTubeMonetizationCluster = {
  id: string;
  title: string;
  description: string;
  entrySlug: string;
  slugs: string[];
};

export const YOUTUBE_MONETIZATION_CLUSTERS: YouTubeMonetizationCluster[] = [
  {
    id: "ypp-eligibility",
    title: "YouTube Partner Program eligibility and applications",
    description: "Thresholds, qualified watch hours, application steps, review timing, and rejection decisions.",
    entrySlug: "youtube-monetization-requirements-2026",
    slugs: [
      "can-you-monetize-youtube-with-1000-subscribers",
      "can-you-monetize-youtube-with-500-subscribers",
      "how-long-does-it-take-to-monetize-on-youtube",
      "how-to-monetize-a-small-youtube-channel",
      "youtube-monetization-mistakes-to-avoid",
      "youtube-monetization-rejection-appeal-reapply",
      "youtube-monetization-content-license-reused-content",
      "youtube-monetization-content-license-reused-content",
      "youtube-monetization-requirements-2026",
      "youtube-monetization-thresholds-2027",
      "youtube-monetization-watch-hours",
      "youtube-monetization-approved-not-earning",
      "youtube-partner-program-requirements",
      "youtube-expanded-ypp-apply-option-missing-second-channel",
    ],
  },
  {
    id: "shorts-monetization",
    title: "YouTube Shorts monetization and payouts",
    description: "Eligibility, revenue sharing, Shorts payouts, and comparisons with long-form video.",
    entrySlug: "youtube-shorts-monetization-guide",
    slugs: [
      "does-youtube-pay-for-shorts",
      "how-much-do-youtube-shorts-creators-make",
      "how-much-does-youtube-pay-for-shorts",
      "how-youtube-shorts-make-money",
      "youtube-rpm-vs-shorts-rpm",
      "youtube-shorts-fund-vs-ad-revenue",
      "youtube-shorts-monetization-guide",
      "youtube-shorts-vs-long-videos-rpm",
    ],
  },
  {
    id: "views-rpm-earnings",
    title: "YouTube views, RPM, and earnings estimates",
    description: "Understand estimated earnings by views, RPM, audience, niche, and calculation method.",
    entrySlug: "youtube-rpm-for-beginners",
    slugs: [
      "does-youtube-pay-more-for-longer-videos",
      "how-many-youtube-views-to-make-money",
      "how-much-does-1-million-youtube-views-pay",
      "how-much-does-youtube-pay-for-1-million-views",
      "how-much-does-youtube-pay-for-10000-views",
      "how-much-does-youtube-pay-for-100k-views",
      "how-much-does-youtube-pay-for-50000-views",
      "how-much-does-youtube-pay-per-1000-views",
      "how-much-money-is-100k-views-on-youtube",
      "how-to-calculate-youtube-rpm",
      "how-to-increase-youtube-rpm-fast",
      "how-to-increase-youtube-rpm",
      "youtube-earnings-by-subscriber-count",
      "youtube-rpm-benchmarks-by-niche",
      "youtube-rpm-by-country-2026",
      "youtube-rpm-by-country",
      "youtube-rpm-by-niche",
      "youtube-rpm-calculator-explained",
      "youtube-rpm-for-beginners",
      "youtube-rpm-for-finance-channels",
      "youtube-rpm-for-gaming-channels",
      "youtube-rpm-in-2026",
      "youtube-rpm-vs-cpm",
      "what-is-rpm-on-youtube",
      "why-is-my-youtube-rpm-low",
      "highest-paying-youtube-categories",
      "highest-rpm-niches-on-youtube",
      "best-youtube-rpm-niches",
      "youtube-channel-income-calculator-guide",
      "youtube-income-calculator-guide",
    ],
  },
  {
    id: "other-income",
    title: "Other YouTube income streams",
    description: "Affiliate income, sponsorships, faceless and automated channels, and alternatives to ads.",
    entrySlug: "best-youtube-income-sources",
    slugs: [
      "ai-youtube-channels-how-they-make-money",
      "best-youtube-income-sources",
      "faceless-youtube-channel-income-guide",
      "faceless-youtube-channels-make-money",
      "finance-youtube-channel-income",
      "youtube-automation-channels-make-money",
      "youtube-passive-income-ideas-for-creators",
      "youtube-sponsorship-income-guide",
      "youtube-monetization-without-ads",
      "how-youtubers-make-money-with-affiliate-links",
      "how-youtubers-make-money-with-affiliate-marketing",
      "affiliate-marketing-for-youtube-creators",
      "why-some-youtubers-make-more-money-than-others",
    ],
  },
];

export function getYouTubeMonetizationCluster(slug: string) {
  return YOUTUBE_MONETIZATION_CLUSTERS.find((cluster) =>
    cluster.slugs.includes(slug),
  );
}

export function isYouTubeMonetizationSlug(slug: string) {
  return YOUTUBE_MONETIZATION_CLUSTERS.some((cluster) =>
    cluster.slugs.includes(slug),
  );
}

