export const metadata = {
  alternates: { canonical: '/privacy-policy/' },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold">
        Privacy Policy
      </h1>

      <div className="mt-10 prose prose-lg max-w-none">
        <p>
          At Creator Finance Tools, we value your privacy.
          This Privacy Policy explains how we collect, use,
          and protect information when you use our website.
        </p>

        <h2>Information We Collect</h2>

        <p>
          We may collect non-personal information such as
          browser type, device information, and website usage
          statistics.
        </p>

        <h2>Cookies</h2>

        <p>
          Our website may use cookies to improve user experience
          and analyze website traffic.
        </p>

        <h2>Third-Party Services</h2>

        <p>
          We may use third-party services such as Google Analytics
          and Google AdSense, which may collect data according to
          their own privacy policies.
        </p>

        <h2>Advertising</h2>

        <p>
          Third-party vendors, including Google, may use cookies
          to serve ads based on users’ previous visits to this
          website or other websites.
        </p>

        <h2>Changes To This Policy</h2>

        <p>
          We may update this Privacy Policy from time to time.
          Changes will be posted on this page.
        </p>

        <h2>Contact</h2>

        <p>
          If you have any questions regarding this Privacy Policy,
          please contact us through the website contact page.
        </p>
      </div>
    </main>
  );
}