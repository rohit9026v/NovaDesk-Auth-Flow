import React from "react";

const TermOfServices = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 sm:p-8 space-y-6 text-left">
      {/* Header */}
      <div className="border-b border-gray-200 pb-4 space-y-1.5">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#5246E5]/10 text-[#5246E5]">
          Legal Agreement
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Terms of Service
        </h1>
        <p className="text-xs text-gray-400">
          NovaDesk • Last updated: December 2026
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-1.5">01.</span>
            Acceptance of Terms
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            By accessing or creating an account on NovaDesk, you agree to be
            bound by these Terms of Service. If you do not agree with any part
            of these terms, please discontinue using the platform.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-1.5">02.</span>
            Account Registration &amp; Eligibility
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            To access workspace features, you must register using accurate
            details, including your name, a valid email address, and a secure
            password. You are responsible for keeping your login credentials
            confidential and for all activity under your account.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-1.5">03.</span>
            Acceptable Use
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            You agree to use NovaDesk strictly for lawful personal or workspace
            productivity purposes. Attempting to bypass authentication flows,
            disrupt platform functionality, or misuse user interfaces is
            prohibited.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-1.5">04.</span>
            Client-Side Storage &amp; Demo Notice
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            NovaDesk currently operates as a front-end web application. Account
            records, preferences, and active sessions are stored locally in your
            browser storage for workspace demonstration purposes.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-1.5">05.</span>
            Third-Party Sign-In
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            NovaDesk offers social sign-in options including Google, Facebook,
            and GitHub. Use of third-party authentication is also governed by
            the respective provider&apos;s terms and policies.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-1.5">06.</span>
            Termination &amp; Account Removal
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            You may end your session at any time by logging out or clearing your
            browser&apos;s local site data. NovaDesk reserves the right to
            restrict access if these terms are violated.
          </p>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">
            <span className="text-[#5246E5] mr-1.5">07.</span>
            Changes to Terms
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            These Terms of Service may be updated periodically as new features
            are added to NovaDesk. Continued use of the platform after updates
            constitutes acceptance of the revised terms.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermOfServices;
