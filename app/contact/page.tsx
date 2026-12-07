export const metadata = {
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold">
        Contact Us
      </h1>

      <div className="mt-10 prose prose-lg max-w-none">
        <p>
          Thank you for visiting Creator Finance Tools.
        </p>

        <p>
          If you have questions, feedback, partnership inquiries,
          or suggestions, feel free to contact us.
        </p>

        <h2>Email</h2>

        <p>
          contact@creatorfinancetools.com
        </p>

        <h2>Business Inquiries</h2>

        <p>
          For sponsorships, partnerships, or business opportunities,
          please email us directly.
        </p>

        <h2>Feedback</h2>

        <p>
          We are continuously improving our calculators and creator
          tools. User feedback is always appreciated.
        </p>
      </div>
    </main>
  );
}