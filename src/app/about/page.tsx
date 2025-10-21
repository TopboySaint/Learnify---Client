import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-indigo-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
            About Learnify
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Empowering learners worldwide with accessible, high-quality education through innovative technology and expert instruction.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <div className="w-20 h-1 bg-indigo-600 mx-auto mb-8"></div>
          </div>
          
          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              At Learnify, we believe that education is the key to unlocking human potential. Our mission is to democratize learning by providing world-class educational content that&apos;s accessible to everyone, everywhere.
            </p>
            <p>
              We&apos;re committed to breaking down barriers to education and creating opportunities for lifelong learning. Whether you&apos;re looking to advance your career, explore a new passion, or master a new skill, we&apos;re here to support your journey.
            </p>
            <p>
              Founded in 2025, we&apos;ve grown from a small startup to a global platform serving millions of learners across 15+ countries. Our success is measured not in numbers, but in the transformative impact we have on individual lives.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-indigo-600 mb-2">5K+</div>
              <div className="text-gray-600 font-medium">Active Students</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-indigo-600 mb-2">120+</div>
              <div className="text-gray-600 font-medium">Expert Instructors</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-indigo-600 mb-2">15+</div>
              <div className="text-gray-600 font-medium">Countries Reached</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-indigo-600 mb-2">98%</div>
              <div className="text-gray-600 font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Core Values</h2>
            <div className="w-20 h-1 bg-indigo-600 mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These fundamental principles guide everything we do and shape the learning experience we create for millions of students worldwide.
            </p>
          </div>
          
          <div className="space-y-12">
            {/* Excellence */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Excellence in Education</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                We&apos;re committed to delivering the highest quality educational content, curated by industry experts and continuously updated to reflect the latest trends and best practices.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-indigo-600 flex-shrink-0" />
                  <span>Rigorous content review and quality assurance processes</span>
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-indigo-600 flex-shrink-0" />
                  <span>Industry-leading instructors with real-world experience</span>
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-indigo-600 flex-shrink-0" />
                  <span>Regular updates to keep content current and relevant</span>
                </li>
              </ul>
            </div>

            {/* Accessibility */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Universal Accessibility</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                Education should be available to everyone, regardless of their location, background, or circumstances. We work tirelessly to remove barriers and make learning accessible to all.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-purple-600 flex-shrink-0" />
                  <span>Affordable pricing with flexible payment options</span>
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-purple-600 flex-shrink-0" />
                  <span>Mobile-friendly platform for learning on the go</span>
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-purple-600 flex-shrink-0" />
                  <span>Multi-language support and subtitles for global reach</span>
                </li>
              </ul>
            </div>

            {/* Innovation */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Continuous Innovation</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                We leverage cutting-edge technology to create engaging, interactive learning experiences that adapt to your unique needs and learning style.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-pink-600 flex-shrink-0" />
                  <span>AI-powered personalized learning recommendations</span>
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-pink-600 flex-shrink-0" />
                  <span>Interactive exercises and hands-on projects</span>
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="h-5 w-5 text-pink-600 flex-shrink-0" />
                  <span>Advanced analytics to track your progress and growth</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
