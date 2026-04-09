import React from 'react';
import { Link } from 'react-router-dom';
import CountdownTimer from '../components/CountdownTimer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-off-white mb-6">
            GADGET-O-MANIACS 2K26
          </h1>
          <p className="text-xl md:text-2xl text-muted-gray mb-4">
            The Ultimate Tech Fest Experience
          </p>
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="h-px bg-gradient-button w-20"></div>
            <p className="text-lg md:text-xl font-bold bg-gradient-button bg-clip-text text-transparent">
              May 1-2, 2026
            </p>
            <div className="h-px bg-gradient-button w-20"></div>
          </div>
        </div>

        {/* Countdown Timer */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-off-white text-center mb-8">
            Tech Fest Starts In
          </h2>
          <CountdownTimer />
        </div>

        {/* CTA Button */}
        <Link to="/events">
          <button className="bg-gradient-button text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
            Explore Events
          </button>
        </Link>
      </div>

      {/* About Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-off-white text-center mb-12">
            About GADGET-O-MANIACS 2K26
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-card border border-purple-500/30 rounded-xl p-6 transition-all duration-300 group-hover:border-purple-500/60 group-hover:shadow-lg group-hover:shadow-purple-500/20">
                <div className="w-12 h-12 bg-gradient-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-xl">💡</span>
                </div>
                <h3 className="text-xl font-semibold text-off-white mb-3">Innovation</h3>
                <p className="text-muted-gray">
                  Cutting-edge competitions that push the boundaries of technology and creativity.
                </p>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-card border border-cyan-500/30 rounded-xl p-6 transition-all duration-300 group-hover:border-cyan-500/60 group-hover:shadow-lg group-hover:shadow-cyan-500/20">
                <div className="w-12 h-12 bg-gradient-button rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-xl">🏆</span>
                </div>
                <h3 className="text-xl font-semibold text-off-white mb-3">Competition</h3>
                <p className="text-muted-gray">
                  Test your skills against the best minds in coding, robotics, and digital arts.
                </p>
              </div>
            </div>
            <div className="text-center group">
              <div className="bg-gradient-card border border-emerald-500/30 rounded-xl p-6 transition-all duration-300 group-hover:border-emerald-500/60 group-hover:shadow-lg group-hover:shadow-emerald-500/20">
                <div className="w-12 h-12 bg-gradient-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-xl">🤝</span>
                </div>
                <h3 className="text-xl font-semibold text-off-white mb-3">Community</h3>
                <p className="text-muted-gray">
                  Connect with fellow tech enthusiasts and build lasting professional relationships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
