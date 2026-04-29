import React from 'react'

export default function Hero() {
  return (
    <>
      {/* About me and my skills about content on left side with typewriting effect and photo on right side */}
        <div className="container mx-auto flex items-center justify-between py-16">
            <div className="w-full md:w-1/2">
                <h1 className="text-4xl font-bold mb-4">Hi, I'm Anticoder03</h1>
                <p className="text-lg mb-6">I'm a passionate web developer with experience in React, Tailwind CSS, and more. I love creating beautiful and functional websites.</p>
                <a href="#projects" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">View My Projects</a>
            </div>
            <div className="w-full md:w-1/2">
                <img src="/path/to/your/photo.jpg" alt="Anticoder03" className="rounded-lg shadow-lg" />
            </div>
        </div>
        
    </>
  )
}
