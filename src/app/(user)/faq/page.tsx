"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: "General",
      questions: [
        {
          question: "What is Learnify?",
          answer:
            "Learnify is an online learning platform that provides access to thousands of courses taught by industry experts. We offer courses in technology, business, design, and more.",
        },
        {
          question: "How much does Learnify cost?",
          answer:
            "We offer flexible pricing plans to suit your needs. You can access individual courses or subscribe to our premium plan for unlimited access to all courses.",
        },
        {
          question: "Can I try Learnify before purchasing?",
          answer:
            "Yes! We offer a 14-day free trial for new users. You can explore our platform and take courses without any commitment.",
        },
      ],
    },
    {
      category: "Courses",
      questions: [
        {
          question: "How do I enroll in a course?",
          answer:
            "Simply browse our course catalog, click on the course you're interested in, and click the 'Enroll' button. You'll get instant access to all course materials.",
        },
        {
          question: "Can I access courses on mobile devices?",
          answer:
            "Yes! Learnify is fully responsive and works on all devices. You can also download our mobile app for iOS and Android for the best mobile experience.",
        },
        {
          question: "Do courses have deadlines?",
          answer:
            "Most courses are self-paced with no deadlines. You can learn at your own speed and revisit materials anytime. Some specialized courses may have structured timelines.",
        },
        {
          question: "Can I download course videos?",
          answer:
            "Premium subscribers can download course videos for offline viewing through our mobile app. This feature is perfect for learning on the go.",
        },
      ],
    },
    {
      category: "Certificates",
      questions: [
        {
          question: "Do I get a certificate after completing a course?",
          answer:
            "Yes! You'll receive a verified certificate of completion after finishing a course. Certificates can be shared on LinkedIn or added to your resume.",
        },
        {
          question: "Are Learnify certificates recognized?",
          answer:
            "Our certificates are recognized by many employers and organizations. Each certificate includes a unique verification link to confirm authenticity.",
        },
      ],
    },
    {
      category: "Account & Billing",
      questions: [
        {
          question: "How do I cancel my subscription?",
          answer:
            "You can cancel your subscription anytime from your account settings. Your access will continue until the end of your billing period.",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely.",
        },
        {
          question: "Can I get a refund?",
          answer:
            "We offer a 30-day money-back guarantee. If you're not satisfied with your purchase, contact our support team for a full refund.",
        },
      ],
    },
    {
      category: "Technical",
      questions: [
        {
          question: "What are the system requirements?",
          answer:
            "Learnify works on any modern web browser (Chrome, Firefox, Safari, Edge). You'll need a stable internet connection for streaming video content.",
        },
        {
          question: "I'm having trouble accessing a course. What should I do?",
          answer:
            "Try clearing your browser cache and cookies. If the issue persists, contact our support team with details about the problem and we'll help you right away.",
        },
      ],
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  let globalIndex = 0;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-indigo-50">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600">
            Find answers to common questions about Learnify
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {category.category}
              </h2>
              <div className="space-y-4">
                {category.questions.map((faq) => {
                  const currentIndex = globalIndex++;
                  return (
                    <div
                      key={currentIndex}
                      className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleFAQ(currentIndex)}
                        className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition"
                      >
                        <span className="text-lg font-semibold text-gray-900 text-left">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 text-gray-500 transition-transform ${
                            openIndex === currentIndex ? "transform rotate-180" : ""
                          }`}
                        />
                      </button>
                      {openIndex === currentIndex && (
                        <div className="px-6 pb-5">
                          <p className="text-gray-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Still have questions?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Can&apos;t find the answer you&apos;re looking for? Please chat with our
            friendly team.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center bg-indigo-600 text-white px-8 py-4 rounded-xl hover:bg-indigo-700 transition-all font-semibold text-lg shadow-lg"
          >
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQPage;
