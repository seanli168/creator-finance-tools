export const metadata = {
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold">
        About Creator Finance Tools
      </h1>

      <div className="mt-10 prose prose-lg max-w-none">
        <p>
          Creator Finance Tools is a free online resource
          built for content creators, influencers, streamers,
          and digital entrepreneurs.
        </p>

        <p>
          Our mission is to help creators better understand
          monetization, advertising revenue, sponsorship pricing,
          and online business income.
        </p>

        <h2>What We Offer</h2>

        <ul>
          <li>YouTube money calculators</li>
          <li>TikTok revenue estimators</li>
          <li>CPM and RPM calculators</li>
          <li>Creator monetization guides</li>
          <li>Advertising income tools</li>
        </ul>

        <h2>Why We Built This Website</h2>

        <p>
          The creator economy is growing rapidly, but accurate
          monetization information is often difficult to find.
        </p>

        <p>
          We created Creator Finance Tools to provide free,
          easy-to-use tools for creators worldwide.
        </p>

        <h2>Disclaimer</h2>

        <p>
          All calculator results are estimates only.
          Actual earnings may vary depending on audience,
          platform policies, niche, and advertising demand.
        </p>
      </div>
    </main>
  );
}