import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TermsPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-indigo-50">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xl text-gray-600">
            Last updated: October 20, 2025
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-600 leading-relaxed">
                By accessing and using Learnify, you accept and
                agree to be bound by the terms and provision of this agreement. If
                you do not agree to these Terms of Service, please do not use the
                Service.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                2. Use of Service
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Learnify provides an online learning platform that allows users to
                access educational content. You agree to use the Service only for
                lawful purposes and in accordance with these Terms.
              </p>
              <p className="text-gray-600 leading-relaxed">
                You are responsible for maintaining the confidentiality of your
                account and password. You agree to accept responsibility for all
                activities that occur under your account.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                3. User Accounts
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                To access certain features of the Service, you may be required to
                create an account. You must provide accurate, current, and complete
                information during the registration process.
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>You must be at least 13 years old to use the Service</li>
                <li>You are responsible for safeguarding your password</li>
                <li>You must not share your account with others</li>
                <li>You must notify us of any unauthorized use of your account</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                4. Content and Intellectual Property
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                All content on Learnify, including text, graphics, logos, images,
                audio clips, video clips, and software, is the property of Learnify
                or its content suppliers and is protected by intellectual property
                laws.
              </p>
              <p className="text-gray-600 leading-relaxed">
                You may not reproduce, distribute, modify, create derivative works
                of, publicly display, or exploit any of the content without express
                written permission from Learnify.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                5. Payment and Refunds
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Certain features of the Service require payment. You agree to pay
                all fees and charges associated with your account. All fees are
                non-refundable except as required by law or as explicitly stated in
                our refund policy.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We offer a 30-day money-back guarantee for first-time purchases. To
                request a refund, please contact our support team within 30 days of
                your purchase.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                6. Prohibited Conduct
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                You agree not to engage in any of the following prohibited
                activities:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Copying, distributing, or sharing course content</li>
                <li>Using the Service for any illegal purpose</li>
                <li>Attempting to gain unauthorized access to the Service</li>
                <li>Interfering with the proper working of the Service</li>
                <li>Impersonating any person or entity</li>
                <li>Harassing, abusing, or harming other users</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                7. Termination
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right to terminate or suspend your account and access
                to the Service at our sole discretion, without notice, for conduct
                that we believe violates these Terms or is harmful to other users,
                us, or third parties, or for any other reason.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                8. Limitation of Liability
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Learnify shall not be liable for any indirect, incidental, special,
                consequential, or punitive damages resulting from your use or
                inability to use the Service. In no event shall our total liability
                exceed the amount paid by you for the Service in the past twelve
                months.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                9. Changes to Terms
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right to modify these Terms at any time. We will
                notify users of any material changes by posting the new Terms on the
                Service. Your continued use of the Service after such modifications
                constitutes your acceptance of the updated Terms.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                10. Contact Information
              </h2>
              <p className="text-gray-600 leading-relaxed">
                If you have any questions about these Terms, please contact us at:
              </p>
              <div className="mt-4 p-6 bg-gray-50 rounded-xl">
                <p className="text-gray-900 font-semibold">Learnify</p>
                <p className="text-gray-600">Email: topboysaint1@gmail.com</p>
                <p className="text-gray-600">Phone: +234 (706) 337-1898</p>
                <p className="text-gray-600">
                  Address: Ogbomoso, Oyo State, Nigeria.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsPage;
