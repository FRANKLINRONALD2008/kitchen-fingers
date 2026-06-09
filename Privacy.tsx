import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-dark min-h-screen pt-20">
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link to="/" className="text-amber hover:text-amber-light text-sm">
              <i className="fa-solid fa-arrow-left mr-2" />
              Back to Home
            </Link>
          </div>
          
          <h1 className="font-heading text-4xl font-bold text-cream mb-8">Privacy Policy</h1>
          
          <div className="prose prose-invert max-w-none">
            <div className="space-y-6 font-body text-white/70 leading-relaxed">
              <p>
                <strong className="text-cream">Last updated:</strong> {new Date().toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">1. Information We Collect</h2>
              <p>
                At Kitchen Fingers, we collect information you provide directly to us, such as when you:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Place an order through our website or WhatsApp</li>
                <li>Make a reservation or book an event</li>
                <li>Subscribe to our VIP list or newsletter</li>
                <li>Contact us with inquiries or feedback</li>
              </ul>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Process and fulfill your orders</li>
                <li>Confirm reservations and event bookings</li>
                <li>Send you promotional offers and updates (with your consent)</li>
                <li>Improve our services and customer experience</li>
                <li>Respond to your inquiries and provide customer support</li>
              </ul>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">3. Information Sharing</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share your information only:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>With delivery partners to fulfill your orders</li>
                <li>When required by law or to protect our rights</li>
                <li>With your consent for specific purposes</li>
              </ul>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">4. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.
              </p>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">5. Your Rights</h2>
              <p>You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of marketing communications</li>
              </ul>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">6. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <p className="mt-4">
                <strong className="text-cream">Kitchen Fingers</strong><br />
                Barnawa, near Juthang, Kaduna, Nigeria<br />
                Email: hello@kitchenfingers.com<br />
                Phone: +234 800 000 0000
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
