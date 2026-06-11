/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto prose prose-teal">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-8 tracking-tight">Privacy Policy</h1>
        <p className="text-slate-500 mb-8">Last updated: June 11, 2026</p>
        
        <div className="space-y-8 text-slate-700">
          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">1. Introduction</h3>
            <p>Welcome to CoStation. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website or use our facilities.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">2. The Data We Collect</h3>
            <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Identity Data includes first name, last name, username or similar identifier.</li>
              <li>Contact Data includes email address and telephone numbers.</li>
              <li>Financial Data includes payment card details (managed via secure payment gateways).</li>
              <li>Transaction Data includes details about payments to and from you and other details of services you have purchased from us.</li>
              <li>Technical Data includes internet protocol (IP) address, your login data, browser type and version.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">3. How We Use Your Data</h3>
            <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
              <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
              <li>Where we need to comply with a legal or regulatory obligation.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">4. Security</h3>
            <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">5. Contact Us</h3>
            <p>If you have any questions about this privacy policy, please contact us at hello@costation.com.bd.</p>
          </section>
        </div>
      </div>
    </div>
  );
};
