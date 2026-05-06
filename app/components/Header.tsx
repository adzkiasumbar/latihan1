function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-lg font-bold">
              A
            </div>
            <span className="text-xl font-semibold text-gray-800">
              Akademik App
            </span>
          </div>

          {/* Menu */}
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition">
              Beranda
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition">
              Data Siswa
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition">
              Kehadiran
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition">
              Nilai
            </a>
          </nav>

          {/* Button */}
          <div className="hidden md:block">
            <a href="#" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Login
            </a>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button className="text-gray-600 focus:outline-none">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;