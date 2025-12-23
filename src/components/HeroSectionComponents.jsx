import React from "react";

const HeroSectionComponents = () => {
  return (
    <main className="flex items-center justify-center">
        <section id="hero-section" className="flex items-center">
            <div className="w-1/2 flex flex-col items-start">
                <h1 className="max-w-[480px] text-6xl leading-tight mb-4">Want anything to be easy with LaslesVPN.</h1>
                <p className="max-w-[480px] mb-8 text-gray-600">Provide a network for all your needs with ease and fun using LaslesVPN discover interesting features from us.</p>
                <button className="w-[250px] h-[75px] px-6 py-3 bg-red-500  text-white font-semibold rounded-xl shadow-lg  hover:bg-red-300 hover:shadow-xl transition-all duration-1000">
                  Get Started</button>
            </div>
            <div className="w-1/2 flex justify-center">
                <img src="/public/Illustration.png" alt="gambar hero section" className="w-[560px] h-[382px]" />
            </div>
        </section>
    </main>
  )
}

export default HeroSectionComponents