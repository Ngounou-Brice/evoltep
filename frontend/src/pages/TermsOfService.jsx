import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function TermsOfService() {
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
                Terms of Service
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                These terms govern your use of our services and website. Please read them carefully.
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
              <h2>Acceptance of Terms</h2>
              <p>
                By accessing and using Evoltep's services, you accept and agree to be bound by the terms and
                provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>

              <h2>Services</h2>
              <p>
                Evoltep provides digital solutions including web development, full-stack applications, UI/UX design,
                digital transformation consulting, and maintenance services. We reserve the right to modify or
                discontinue any service at any time without notice.
              </p>

              <h2>User Responsibilities</h2>
              <p>
                You agree to:
              </p>
              <ul>
                <li>Provide accurate and complete information when requesting services</li>
                <li>Use our services only for lawful purposes</li>
                <li>Not attempt to gain unauthorized access to our systems</li>
                <li>Respect intellectual property rights</li>
                <li>Not transmit harmful or malicious code</li>
              </ul>

              <h2>Intellectual Property</h2>
              <p>
                All content, features, and functionality of our services are owned by Evoltep and are protected
                by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute,
                or create derivative works without our express written permission.
              </p>

              <h2>Project Deliverables</h2>
              <p>
                Upon completion of a project, ownership of deliverables transfers to the client according to the
                terms specified in the project agreement. Source code ownership and licensing terms will be
                clearly defined in each project contract.
              </p>

              <h2>Payment Terms</h2>
              <p>
                Payment terms are specified in individual project agreements. Late payments may result in
                project suspension or additional fees. All prices are quoted in the agreed currency and are
                subject to applicable taxes.
              </p>

              <h2>Limitation of Liability</h2>
              <p>
                Evoltep shall not be liable for any indirect, incidental, special, or consequential damages
                arising out of or in connection with the use of our services. Our total liability shall not
                exceed the amount paid for the specific service in question.
              </p>

              <h2>Confidentiality</h2>
              <p>
                Both parties agree to maintain confidentiality of proprietary information shared during the
                course of our business relationship. This includes client data, project details, and business
                strategies.
              </p>

              <h2>Termination</h2>
              <p>
                Either party may terminate services with written notice. Upon termination, all outstanding
                payments become due immediately. We reserve the right to terminate services for breach of
                these terms.
              </p>

              <h2>Governing Law</h2>
              <p>
                These terms shall be governed by and construed in accordance with the laws of Cameroon.
                Any disputes shall be resolved through amicable negotiation or legal proceedings in
                competent Cameroonian courts.
              </p>

              <h2>Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Changes will be effective immediately
                upon posting on our website. Continued use of our services constitutes acceptance of the
                modified terms.
              </p>

              <h2>Contact Information</h2>
              <p>
                For questions about these terms, please contact us at:
              </p>
              <ul>
                <li>Email: legal@evoltep.com</li>
                <li>Phone: +237 690 693 321</li>
                <li>Address: Yaoundé, Cameroon</li>
              </ul>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}