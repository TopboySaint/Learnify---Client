"use client";

import Image from "next/image";
import { CheckCircle } from "lucide-react";

const benefits = [
  {
    title: "Flexible Schedule",
    description:
      "Study anytime, anywhere at your convenience. No fixed schedules or deadlines.",
  },
  {
    title: "Lifetime Access",
    description:
      "Access course materials forever with no time limits. Learn and review at your pace.",
  },
  {
    title: "Hands-On Projects",
    description:
      "Build real-world projects to solidify your skills and create an impressive portfolio.",
  },
  {
    title: "Expert Support",
    description:
      "Get help from instructors and mentors when you need it through our support system.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 tracking-tight">
              Learn at Your Own Pace
            </h2>
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      {benefit.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative h-full">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white h-full">
              <Image
                src="/tim-mossholder-WE_Kv_ZB1l0-unsplash.jpg"
                alt="Student learning"
                width={600}
                height={700}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-indigo-900/30"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-2xl font-bold mb-2">Flexible Learning</h3>
                <p className="text-indigo-100">Study at your own pace, anywhere, anytime</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
