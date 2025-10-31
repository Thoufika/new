import React, { useRef } from 'react';
import image1 from '../assets/1.jpeg';
import image2 from '../assets/2.jpg';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';

const Home = () => {
  // Create refs for each section
  const heroRef = useScrollReveal();
  const newsRef = useScrollReveal();
  const nextRef = useScrollReveal();
  const servicesRef = useScrollReveal();

  // Ref for the card slider
  const cardSliderRef = useRef(null);

  // Function to handle sliding
  const slideCards = (direction) => {
    if (cardSliderRef.current) {
      const cardWidth = cardSliderRef.current.firstChild.offsetWidth + 24; // Card width + gap
      cardSliderRef.current.scrollBy({
        left: direction === 'left' ? -cardWidth : cardWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div
        ref={heroRef}
        className="section relative w-full h-screen bg-cover bg-center bg-blend-multiply animate-reveal"
        style={{ backgroundImage: `url(${image1})` }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black opacity-50"></div>
        {/* Content Container */}
        <div className="relative z-10 flex items-center h-full">
          <div className="max-w-xl ml-10 mt-20 text-white animate-slide-in-left">
            <h1 className="text-5xl font-bold mb-4">Be Safe, Controlled Environmental</h1>
            <p className="text-lg mb-2">Protecting our planet for a sustainable future.</p>
            <p className="text-lg mb-6">Join us in taking small steps towards big environmental changes.</p>
            <button className="bg-green-500 hover:bg-[#181c29] text-white font-semibold py-2 px-4 rounded-full transition-all duration-300 transform hover:translate-x-2">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Running News Section */}
      <section ref={newsRef} className="section bg-[#5EB511] py-4 overflow-hidden">
        <div className="container mx-auto relative">
          <div className="flex space-x-8 animate-marquee whitespace-nowrap">
            <span className="text-lg font-bold text-white">Environment News: Our planet is changing fast.</span>
            <span className="text-lg font-bold text-white">Eco Trends: New innovations in sustainability.</span>
            <span className="text-lg font-bold text-white">Green Tips: Save energy and reduce waste.</span>
            <span className="text-lg font-bold text-white">Sustainable Living: How to live greener.</span>
          </div>
        </div>
      </section>

      {/* Next Section */}
      <section ref={nextRef} className="section py-12 bg-white">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Side: Image */}
          <div>
            <img src={image2} alt="Sustainable Environment" className="w-full rounded-lg shadow-lg" />
          </div>
          {/* Right Side: Text and Button */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-green-700">Environmental Sustainable Forever Green Future</h2>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Economic Benefits</h3>
              <p className="text-gray-600">Save costs through energy efficiency and sustainable practices.</p>
              <p className="text-gray-600">Enjoy long-term savings while protecting our environment.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Safe Environment</h3>
              <p className="text-gray-600">Breathe cleaner air and enjoy safer communities.</p>
              <p className="text-gray-600">Join us to create a healthier future for everyone.</p>
            </div>
            <button className="bg-green-500 hover:bg-[#181c29] text-white font-semibold py-2 px-4 rounded-full transition-all duration-300 transform hover:translate-x-2">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section ref={servicesRef} className="section py-12 bg-gray-100">
        <div className="container mx-auto">
          {/* New Header with Top Arrow and Subheading */}
          <div className="flex items-center mb-6">
            <ChevronUp className="w-6 h-6 text-green-700 mr-2" />
            <div>
              <h2 className="text-3xl font-bold text-green-700">OTHER SERVICES</h2>
            </div>
          </div>

          <h1 className="text-3xl text-black font-medium py-4 pl-10">
            Echofy Provide Environment
            <br />
            Best Leading Services
          </h1>



          <div className="relative">
            {/* Arrow Buttons */}
            <div className="flex justify-around items-center mb-6 pl-220 gap-4">
              <button
                onClick={() => slideCards('left')}
                className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow transition duration-300"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => slideCards('right')}
                className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow transition duration-300"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Cards Container */}
            <div
              ref={cardSliderRef}
              className="flex space-x-6 overflow-hidden scrollbar-hide"
            >
              {/* Card 1 */}
              <div className="min-w-[300px] bg-white p-6 rounded-lg shadow-md transform transition duration-500 hover:scale-105 hover:shadow-2xl">
                <img
                  src={image1}
                  alt="Service 1"
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold text-green-700 mb-4">Service 1</h3>
                <p className="text-gray-600 mb-4">Description of the first service provided by Echofy.</p>
                <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-full transition duration-300">
                  Learn More
                </button>
              </div>
              {/* Card 2 */}
              <div className="min-w-[300px] bg-white p-6 rounded-lg shadow-md transform transition duration-500 hover:scale-105 hover:shadow-2xl">
                <img
                  src={image2}
                  alt="Service 2"
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold text-green-700 mb-4">Service 2</h3>
                <p className="text-gray-600 mb-4">Description of the second service provided by Echofy.</p>
                <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-full transition duration-300">
                  Learn More
                </button>
              </div>
              {/* Card 3 */}
              <div className="min-w-[300px] bg-white p-6 rounded-lg shadow-md transform transition duration-500 hover:scale-105 hover:shadow-2xl">
                <img
                  src={image1}
                  alt="Service 3"
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold text-green-700 mb-4">Service 3</h3>
                <p className="text-gray-600 mb-4">Description of the third service provided by Echofy.</p>
                <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-full transition duration-300">
                  Learn More
                </button>
              </div>
              {/* Card 4 */}
              <div className="min-w-[300px] bg-white p-6 rounded-lg shadow-md transform transition duration-500 hover:scale-105 hover:shadow-2xl">
                <img
                  src={image2}
                  alt="Service 4"
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold text-green-700 mb-4">Service 4</h3>
                <p className="text-gray-600 mb-4">Description of the fourth service provided by Echofy.</p>
                <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-full transition duration-300">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
