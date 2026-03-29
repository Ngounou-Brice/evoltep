import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cookie } from 'lucide-react';

const CookieConsent = () => {
  const [show, setShow] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShow(true);
    }
  }, []);

  const acceptAll = () => {
    const allPreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
    };
    localStorage.setItem('cookie-consent', JSON.stringify(allPreferences));
    setShow(false);
  };

  const acceptNecessary = () => {
    const necessaryOnly = {
      necessary: true,
      analytics: false,
      marketing: false,
    };
    localStorage.setItem('cookie-consent', JSON.stringify(necessaryOnly));
    setShow(false);
  };

  const savePreferences = () => {
    localStorage.setItem('cookie-consent', JSON.stringify(preferences));
    setShow(false);
  };

  const handlePreferenceChange = (type, value) => {
    if (type === 'necessary') return; // Necessary cookies can't be disabled
    setPreferences(prev => ({ ...prev, [type]: value }));
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm flex items-end justify-center p-4"
        onClick={() => setShow(false)}
      >
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center">
                <Cookie size={20} className="text-brand-blue" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-brand-dark">Cookie Preferences</h3>
                <p className="text-sm text-gray-600">Manage your cookie settings</p>
              </div>
            </div>
            <button
              onClick={() => setShow(false)}
              className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            <div>
              <h4 className="font-display font-semibold text-brand-dark mb-2">We use cookies</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                We use cookies to enhance your browsing experience, analyze site traffic, and personalize content.
                You can choose which types of cookies to accept below.
              </p>
            </div>

            {/* Cookie Types */}
            <div className="space-y-4">
              {/* Necessary Cookies */}
              <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="flex-shrink-0 w-5 h-5 rounded bg-green-500 flex items-center justify-center mt-0.5">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h5 className="font-semibold text-brand-dark mb-1">Necessary Cookies</h5>
                  <p className="text-sm text-gray-600">
                    Required for the website to function properly. These cannot be disabled.
                  </p>
                </div>
                <div className="text-xs text-gray-500 font-medium">Always Active</div>
              </div>

              {/* Analytics Cookies */}
              <div className="flex items-start gap-4 p-4 border border-gray-200 rounded-xl">
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) => handlePreferenceChange('analytics', e.target.checked)}
                  className="w-5 h-5 text-brand-blue rounded border-gray-300 focus:ring-brand-blue mt-0.5"
                />
                <div className="flex-1">
                  <h5 className="font-semibold text-brand-dark mb-1">Analytics Cookies</h5>
                  <p className="text-sm text-gray-600">
                    Help us understand how visitors interact with our website to improve user experience.
                  </p>
                </div>
              </div>

              {/* Marketing Cookies */}
              <div className="flex items-start gap-4 p-4 border border-gray-200 rounded-xl">
                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={(e) => handlePreferenceChange('marketing', e.target.checked)}
                  className="w-5 h-5 text-brand-blue rounded border-gray-300 focus:ring-brand-blue mt-0.5"
                />
                <div className="flex-1">
                  <h5 className="font-semibold text-brand-dark mb-1">Marketing Cookies</h5>
                  <p className="text-sm text-gray-600">
                    Used to deliver personalized advertisements and track campaign effectiveness.
                  </p>
                </div>
              </div>
            </div>

            {/* Learn More Link */}
            <div className="text-center">
              <a
                href="/cookies"
                className="text-brand-blue hover:text-brand-dark text-sm underline"
              >
                Learn more about our cookie policy
              </a>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 p-6 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
            <button
              onClick={acceptNecessary}
              className="flex-1 px-6 py-3 text-gray-700 font-medium border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Accept Necessary Only
            </button>
            <button
              onClick={savePreferences}
              className="flex-1 px-6 py-3 text-brand-blue font-medium border border-brand-blue rounded-xl hover:bg-brand-blue/5 transition-colors"
            >
              Save Preferences
            </button>
            <button
              onClick={acceptAll}
              className="flex-1 px-6 py-3 bg-brand-blue text-white font-medium rounded-xl hover:bg-brand-dark transition-colors"
            >
              Accept All
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CookieConsent;