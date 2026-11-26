import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Camberley Wellness & Massage',
  description: 'How Camberley Wellness & Massage collects, uses, and protects your personal information.',
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-28 text-slate-800">
      <Link
        href="/"
        className="text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        ← Back to Home
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Last updated: November 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-semibold text-slate-900">1. Who We Are</h2>
          <p className="mt-2">
            Camberley Wellness &amp; Massage (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) provides massage and wellness treatments in Camberley, Surrey. For any privacy-related queries, please contact us using the details on our website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">2. Information We Collect</h2>
          <p className="mt-2">
            Our website itself does not store personal data on our servers or use advertising cookies. When you book an appointment, we collect the following information through our booking provider:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Your full name, email address, and telephone number</li>
            <li>Appointment details, treatment preferences, and relevant health/consultation notes</li>
            <li>Deposit payment confirmation (£20 booking deposit)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">3. How We Use Your Information &amp; Third Parties</h2>
          <p className="mt-2">
            We use your details solely to schedule and manage your appointments, ensure treatments are safe and suitable for you, and process booking deposits. Online scheduling and payments are powered by <strong>Square</strong> (Block, Inc.), which processes your payment details securely on our behalf. You can review Square&rsquo;s privacy practices via the links inside the booking widget.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">4. Cookies</h2>
          <p className="mt-2">
            Our main website pages do not set tracking or analytics cookies. When you visit the booking page, Square uses essential cookies to run the scheduling flow securely and provides its own cookie preference controls inside the booking frame.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">5. Data Retention &amp; Your UK GDPR Rights</h2>
          <p className="mt-2">
            We retain booking and consultation records only as long as necessary to provide our services and meet UK tax and professional insurance obligations. Under UK GDPR, you have the right to request access to, correction of, or deletion of your personal data, or to lodge a complaint with the Information Commissioner&rsquo;s Office (ICO).
          </p>
        </section>
      </div>
    </main>
  );
}