import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Terms() {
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
          
          <h1 className="font-heading text-4xl font-bold text-cream mb-8">Terms of Service</h1>
          
          <div className="prose prose-invert max-w-none">
            <div className="space-y-6 font-body text-white/70 leading-relaxed">
              <p>
                <strong className="text-cream">Last updated:</strong> {new Date().toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using the Kitchen Fingers website and services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">2. Orders & Payments</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>All orders are subject to availability</li>
                <li>Prices are listed in Nigerian Naira (₦) and are subject to change</li>
                <li>Payment is required upon delivery or at the time of service</li>
                <li>We accept cash and bank transfers</li>
              </ul>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">3. Delivery</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Delivery is available across Kaduna</li>
                <li>Minimum order for delivery is ₦2,500</li>
                <li>Estimated delivery time is 30-45 minutes, subject to traffic and order volume</li>
                <li>You are responsible for providing accurate delivery information</li>
              </ul>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">4. Reservations & Events</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Reservations are subject to availability</li>
                <li>Event bookings require a deposit</li>
                <li>Cancellations must be made at least 48 hours in advance</li>
                <li>No-shows may result in forfeiture of deposit</li>
              </ul>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">5. Allergies & Dietary Requirements</h2>
              <p>
                While we take care to accommodate dietary requirements, we cannot guarantee that our kitchen is free from allergens. Please inform us of any allergies when ordering, but consume at your own risk.
              </p>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">6. Refunds & Complaints</h2>
              <p>
                We strive for customer satisfaction. If you have any issues with your order, please contact us immediately. Refunds or replacements are at our discretion and must be requested within 30 minutes of delivery.
              </p>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">7. Intellectual Property</h2>
              <p>
                All content on this website, including logos, images, and text, is the property of Kitchen Fingers and may not be used without permission.
              </p>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">8. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Continued use of our services after changes constitutes acceptance of the new terms.
              </p>

              <h2 className="font-heading text-2xl font-bold text-cream mt-8 mb-4">9. Contact</h2>
              <p>
                For questions about these Terms of Service, contact us at:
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
