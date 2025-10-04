const MobileMenu = ({ menuOpen, setmenuOpen }) => {
    return (
      <>
        {/* Overlay Background */}
        <div
          className={`fixed inset-0 bg-black transition-opacity duration-300 ${
            menuOpen ? "opacity-50 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setmenuOpen(false)}
        ></div>
  
        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.8)] z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out
          ${menuOpen ? "h-screen opacity-100 pointer-events-auto" : "h-0 opacity-0 pointer-events-none"}`}
        >
          <button
            onClick={() => setmenuOpen(false)}
            className="absolute top-6 right-6 text-white text-3xl focus:outline-none cursor-pointer"
            aria-label="Close Menu"
          >
            &times;
          </button>
  
          {["Home", "About", "Project", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setmenuOpen(false)}
              className={`text-2xl font-semibold text-white my-4 transform transition-all duration-300 
              ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
            >
              {item}
            </a>
          ))}
        </div>
      </>
    );
  };
  
  export default MobileMenu;
  