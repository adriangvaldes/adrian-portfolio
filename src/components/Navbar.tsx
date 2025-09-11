import { X, Menu } from "lucide-react";
import { useState, useEffect } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Define a 'scrolled' state when user scrolls more than 50px
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    // Cleanup function to remove the event listener
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-gray-900/80 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className='container mx-auto px-6 flex justify-between items-center py-4'>
        <a href='#home' className='text-xl font-bold text-white'>
          Adrian G. Valdes
        </a>

        {/* Desktop Menu */}
        <nav className='hidden md:flex space-x-6'>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className='text-gray-300 hover:text-purple-400 transition-colors'>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <div className='md:hidden'>
          <button onClick={() => setIsOpen(!isOpen)} className='text-white focus:outline-none'>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden bg-gray-900/95'>
          <nav className='flex flex-col items-center space-y-4 py-4'>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className='text-gray-300 hover:text-purple-400 transition-colors py-2'
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
