import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-10 space-y-6 text-left">
      {/* Header */}
      <div className="border-b border-gray-200 pb-5 space-y-2">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#5246E5]/10 text-[#5246E5]">
          Privacy &amp; Data Protection
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Privacy Policy
        </h1>
        <p className="text-xs text-gray-400">
          NovaDesk • Last updated: December 2026
        </p>
      </div>

      {/* Quick Summary Box */}
      <div className="rounded-xl bg-[#5246E5]/5 border border-[#5246E5]/15 p-4">
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          Your privacy matters to us. This policy explains what information
          NovaDesk collects during sign-up and login, how it is stored, and how
          you remain in full control of your data.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-2">01.</span>
            Information We Collect
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            When you create an account or sign in to NovaDesk, we collect basic
            account details including your full name, email address, and login
            credentials needed to verify your identity and manage your workspace
            session.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-2">02.</span>
            How We Use Your Information
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            We use your information strictly to run core NovaDesk features:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-600 pl-1">
            <li>Authenticate your account and keep your session active.</li>
            <li>Display your name and profile details on your dashboard.</li>
            <li>Support password reset and account verification flows.</li>
          </ul>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-2">03.</span>
            Social Login Providers
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            If you sign in using Google, Facebook, or GitHub, NovaDesk only
            requests basic public profile information (such as your name and
            email address). Your third-party passwords are never accessed or
            stored.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-2">04.</span>
            Local Browser Storage &amp; Security
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            In this version of NovaDesk, account records and session states are
            stored locally inside your browser storage. Your personal data is
            not sold, rented, or shared with external advertising networks.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-2">05.</span>
            Your Control &amp; Data Deletion
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            You have complete control over your locally stored information.
            Logging out ends your active session, and clearing your
            browser&apos;s site data permanently deletes your saved profile from
            that device.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-2">06.</span>
            Updates to This Policy
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            We may update this Privacy Policy as new features are added to
            NovaDesk. Any changes will appear directly on this page with an
            updated revision date.
          </p>
        </div>
      </div>

      {/* Footer Note */}
      <div className="pt-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-400">
        <span>© 2026 NovaDesk. All rights reserved.</span>
        <span>Privacy Policy</span>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
