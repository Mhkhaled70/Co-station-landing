/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export const Terms: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto prose prose-teal">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-8 tracking-tight">Terms of Service</h1>
        <p className="text-slate-500 mb-8">Last updated: June 11, 2026</p>
        
        <div className="space-y-8 text-slate-700">
          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">1. Acceptance of Terms</h3>
            <p>By using the CoStation website or our coworking facilities, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">2. Membership Rules</h3>
            <p>Members must respect the workspace environment and other members. Loud conversations, disruptive behavior, or illegal activities are strictly prohibited.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">3. Access and Security</h3>
            <p>Your access credentials (QR codes, keys, passwords) are personal to you and must not be shared. You are responsible for any activity that occurs through your access credentials.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">4. Use of Facilities</h3>
            <p>CoStation facilities are for professional business use. While we provide high-speed internet and security, we are not responsible for any data loss, theft, or unforeseen interruptions in services.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">5. Payments and Cancellations</h3>
            <p>Membership fees are payable in advance. Cancellations must be made at least 7 days before the next billing cycle to avoid further charges. Refunds are processed according to our current refund policy.</p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4">6. Liability</h3>
            <p>CoStation and its employees shall not be liable for any direct, indirect, incidental, special or consequential damages resulting from the use or inability to use our services or for cost of procurement of substitute goods and services.</p>
          </section>
        </div>
      </div>
    </div>
  );
};
