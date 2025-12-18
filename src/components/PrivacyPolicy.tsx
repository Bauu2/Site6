import { Shield, Mail, Eye, Lock, FileText, Users } from 'lucide-react';

interface PrivacyPolicyProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicy({ isOpen, onClose }: PrivacyPolicyProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-blue-600 dark:text-blue-500" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Privacy Policy
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>

          {/* Introduction */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600 dark:text-blue-500" />
              Introduction
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              bau.digital ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website bau.digital and use our services. This policy complies with the EU General Data Protection Regulation (GDPR) and other applicable privacy laws.
            </p>
          </section>

          {/* Data Controller */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600 dark:text-blue-500" />
              Data Controller
            </h3>
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400">
                <strong>bau.digital</strong><br />
                Email: hello@bau.digital<br />
                Website: https://bau.digital
              </p>
            </div>
          </section>

          {/* Information We Collect */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-600 dark:text-blue-500" />
              Information We Collect
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">Personal Information</h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>Contact information (name, email address) when you contact us</li>
                  <li>Communication preferences</li>
                  <li>Any information you voluntarily provide in forms or communications</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">Technical Information</h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                  <li>IP address and browser information</li>
                  <li>Device type and operating system</li>
                  <li>Pages visited and time spent on our website</li>
                  <li>Referral source and exit pages</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Legal Basis for Processing */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-600 dark:text-blue-500" />
              Legal Basis for Processing
            </h3>
            <div className="space-y-3">
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-medium text-gray-900 dark:text-white">Legitimate Interest</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Website analytics and improvement, security monitoring
                </p>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-medium text-gray-900 dark:text-white">Consent</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Marketing communications, non-essential cookies
                </p>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-medium text-gray-900 dark:text-white">Contract Performance</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Providing requested services and support
                </p>
              </div>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              How We Use Your Information
            </h3>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
              <li>Respond to your inquiries and provide customer support</li>
              <li>Improve our website and services</li>
              <li>Analyze website usage and performance</li>
              <li>Ensure website security and prevent fraud</li>
              <li>Send service-related communications</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          {/* Cookies */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Cookies and Tracking
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              We use cookies and similar technologies to enhance your experience. You can manage your cookie preferences through our cookie consent banner.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">Essential Cookies</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Required for website functionality</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">Analytics Cookies</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Help us improve our website</p>
              </div>
            </div>
          </section>

          {/* Your Rights */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Your Rights Under GDPR
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Right to Access</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Request copies of your personal data</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Right to Rectification</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Correct inaccurate information</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Right to Erasure</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Request deletion of your data</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Right to Portability</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Transfer your data to another service</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Right to Object</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Object to processing of your data</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Right to Withdraw Consent</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Withdraw consent at any time</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Data Retention */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Data Retention
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              We retain personal information only as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce agreements. Contact information is typically retained for 3 years after last contact, unless you request earlier deletion.
            </p>
          </section>

          {/* Data Security */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Data Security
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure, and we cannot guarantee absolute security.
            </p>
          </section>

          {/* Contact Information */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-600 dark:text-blue-500" />
              Contact Us
            </h3>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                For any questions about this Privacy Policy or to exercise your rights, please contact us:
              </p>
              <p className="text-blue-600 dark:text-blue-400 font-medium">
                Email: hello@bau.digital
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                We will respond to your request within 30 days as required by GDPR.
              </p>
            </div>
          </section>

          {/* Updates */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Policy Updates
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date. Continued use of our website after changes constitutes acceptance of the updated policy.
            </p>
          </section>
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}