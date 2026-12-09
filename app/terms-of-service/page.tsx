import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  alternates: { canonical: '/terms-of-service/' },
};

export default function TermsOfServicePage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
      <div className="prose prose-lg mt-8 max-w-none">
        <p>By using Creator Finance Tools, you agree to use this website and its calculators lawfully and responsibly.</p>
        <h2>Tools and information</h2>
        <p>Calculators and articles provide general informational estimates. They are not financial, tax, or legal advice, and actual creator earnings and eligibility can differ from estimates.</p>
        <h2>YouTube publishing utility</h2>
        <p>The YouTube upload utility is operated by the site owner to publish content to the Creator Finance Tools channel. It is not a public channel-status checker and does not provide access to another person&apos;s channel. The channel owner is responsible for the videos and metadata they choose to upload and for setting each video&apos;s visibility.</p>
        <h2>Availability and changes</h2>
        <p>We may update or discontinue site features. These terms may also be updated; the current version will be posted on this page.</p>
        <h2>Contact</h2>
        <p>Questions about these terms can be sent through the <a href="/contact/">contact page</a>.</p>
      </div>
    </main>
  );
}
