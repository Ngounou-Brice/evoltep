import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function CookiePolicy() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Header */}
        <section className="pt-32 pb-16 bg-brand-light">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-brand-blue hover:text-brand-dark transition-colors mb-6"
              >
                <ArrowLeft size={16} />
                Back to Home
              </Link>
              <h1 className="text-4xl lg:text-5xl font-display font-bold text-brand-dark mb-4">
                Cookie Policy
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                This policy explains how we use cookies and similar technologies on our website.
              </p>
              <p className="text-sm text-gray-500 mt-4">
                Last updated: March 29, 2026
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="prose prose-lg max-w-none"
            >
              <h2>What Are Cookies</h2>
              <p>
                Cookies are small text files that are stored on your device when you visit our website.
                They help us provide you with a better browsing experience by remembering your preferences
                and understanding how you use our site.
              </p>

              <h2>How We Use Cookies</h2>
              <p>
                We use cookies for the following purposes:
              </p>
              <ul>
                <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our website</li>
                <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
                <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
              </ul>

              <h2>Types of Cookies We Use</h2>

              <h3>Essential Cookies</h3>
              <p>
                These cookies are necessary for our website to function and cannot be switched off in our systems.
                They are usually only set in response to actions made by you which amount to a request for services.
              </p>

              <h3>Analytics Cookies</h3>
              <p>
                These cookies allow us to count visits and traffic sources so we can measure and improve the
                performance of our site. They help us know which pages are the most and least popular and see
                how visitors move around the site.
              </p>

              <h3>Functional Cookies</h3>
              <p>
                These cookies enable the website to provide enhanced functionality and personalization.
                They may be set by us or by third-party providers whose services we have added to our pages.
              </p>

              <h3>Marketing Cookies</h3>
              <p>
                These cookies may be set through our site by our advertising partners. They may be used by
                those companies to build a profile of your interests and show you relevant adverts on other sites.
              </p>

              <h2>Managing Cookies</h2>
              <p>
                You can control and manage cookies in various ways:
              </p>
              <ul>
                <li>Most web browsers allow you to control cookies through their settings</li>
                <li>You can delete all cookies that are already on your computer</li>
                <li>You can set most browsers to prevent cookies from being placed</li>
                <li>You can opt out of cookies from specific providers</li>
              </ul>

              <h2>Third-Party Cookies</h2>
              <p>
                Some cookies on our website are set by third-party services that appear on our pages. We have
                no control over these cookies, and they are subject to the respective third party's privacy policy.
              </p>

              <h2>Updates to This Policy</h2>
              <p>
                We may update this cookie policy from time to time to reflect changes in our practices or for
                other operational, legal, or regulatory reasons. We will notify you of any material changes by
                posting the updated policy on this page.
              </p>

              <h2>Contact Us</h2>
              <p>
                If you have any questions about our use of cookies or this cookie policy, please contact us at:
              </p>
              <ul>
                <li>Email: privacy@evoltep.com</li>
                <li>Phone: +237 690 693 321</li>
                <li>Address: Yaoundé, Cameroon</li>
              </ul>

              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Cookie Settings</h3>
                <p className="text-sm text-gray-600 mb-4">
                  You can manage your cookie preferences at any time by adjusting your browser settings.
                  However, please note that disabling certain cookies may affect the functionality of our website.
                </p>
                <button
                  onClick={() => {
                    // Reset cookies or show cookie management interface
                    alert('Cookie management interface would open here');
                  }}
                  className="px-4 py-2 bg-brand-blue text-white rounded-lg hover:bg-brand-dark transition-colors"
                >
                  Manage Cookie Settings
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}