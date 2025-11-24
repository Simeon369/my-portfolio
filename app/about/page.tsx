import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { skills, personalInfo } from '@/data/portfolio';

export const metadata = {
  title: 'About',
  description: 'Learn more about my background, skills, and experience',
};

export default function About() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              About Me
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {personalInfo.longBio}
            </p>
          </div>
        </section>

        {/* Profile Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="relative w-full aspect-square max-w-md mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl transform rotate-6"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl transform -rotate-6"></div>
                  <div className="relative bg-white rounded-3xl p-8 shadow-2xl border-4 border-white">
                    <Image
                      src="/images/profile.jpg"
                      alt={personalInfo.name}
                      width={500}
                      height={500}
                      className="rounded-2xl object-cover w-full h-full"
                    />
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  {personalInfo.name}
                </h2>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Professional Title
                    </h3>
                    <p>{personalInfo.title}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Location
                    </h3>
                    <p>{personalInfo.location}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {skills.map((skillCategory) => (
                <div key={skillCategory.category} className="card p-8">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
                    {skillCategory.category}
                  </h3>
                  <div className="flex flex-wrap gap-3 justify-center">
                    {skillCategory.items.map((item) => (
                      <span
                        key={item}
                        className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg text-sm font-medium shadow-md"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience/Education Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Experience & Education
            </h2>
            <div className="space-y-8">
              <div className="card p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Senior Full Stack Developer
                </h3>
                <p className="text-gray-600 mb-2">Tech Company Inc. • 2021 - Present</p>
                <p className="text-gray-700">
                  Leading development of scalable web applications using React and
                  Node.js. Collaborated with cross-functional teams to deliver high-quality
                  software solutions.
                </p>
              </div>
              <div className="card p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Full Stack Developer
                </h3>
                <p className="text-gray-600 mb-2">Startup XYZ • 2019 - 2021</p>
                <p className="text-gray-700">
                  Developed and maintained multiple web applications. Implemented RESTful
                  APIs and optimized database queries for improved performance.
                </p>
              </div>
              <div className="card p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Bachelor of Science in Computer Science
                </h3>
                <p className="text-gray-600 mb-2">
                  University Name • 2015 - 2019
                </p>
                <p className="text-gray-700">
                  Focused on software engineering, algorithms, and web technologies.
                  Graduated with honors.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

