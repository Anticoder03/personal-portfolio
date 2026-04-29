import React from 'react'

export default function _Navbar() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    // responsive navbar with tailwind css also responsive to phone use hamburgmenubar for small and mediul devices make the hamburg menu bar work with react use state and toggle the menu on click
    <>
        <nav className="bg-gray-800 text-white p-4">
        <div className="container mx-auto flex items-center justify-between">
            <div className="text-2xl font-bold">Anticoder03</div>
            <div className="hidden md:flex space-x-4">
                <a href="#home" className="hover:text-gray-400">Home</a>
                <a href="#about" className="hover:text-gray-400">About</a>
                <a href="#projects" className="hover:text-gray-400">Projects</a>
                <a href="#contact" className="hover:text-gray-400">Contact</a>
            </div>
            <div className="md:hidden">
                <button onClick={toggleMenu} className="focus:outline-none">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">

                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                    </svg>
                </button>
            </div>
        </div>
        {isMenuOpen && (
            <div className="md:hidden bg-gray-700">
                <a href="#home" className="block px-4 py-2 hover:bg-gray-600">Home</a>
                <a href="#about" className="block px-4 py-2 hover:bg-gray-600">About</a>
                <a href="#projects" className="block px-4 py-2 hover:bg-gray-600">Projects</a>
                <a href="#contact" className="block px-4 py-2 hover:bg-gray-600">Contact</a>
            </div>
        )}
    </nav>

    </>
  )
}
