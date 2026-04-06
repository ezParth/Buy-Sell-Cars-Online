const Footer = () => {
    return (
      <footer className="bg-[#FFC0CB] text-white py-6 mt-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          
          {/* Left */}
          <p className="text-lg font-semibold">
            © 2026 CarApp 🚗
          </p>
  
          {/* Links */}
          <div className="flex gap-6 mt-3 md:mt-0">
            <a href="#" className="hover:text-[#FF69B4] transition">
              Privacy
            </a>
            <a href="#" className="hover:text-[#FF69B4] transition">
              Terms
            </a>
            <a href="#" className="hover:text-[#FF69B4] transition">
              Contact
            </a>
          </div>
  
          {/* Social */}
          <div className="flex gap-4 mt-3 md:mt-0">
            <span className="cursor-pointer hover:text-[#FF69B4]">🌐</span>
            <span className="cursor-pointer hover:text-[#FF69B4]">🐦</span>
            <span className="cursor-pointer hover:text-[#FF69B4]">📸</span>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;