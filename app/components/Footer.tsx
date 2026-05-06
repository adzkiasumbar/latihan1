function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Branding */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-lg font-bold">
                A
              </div>
              <span className="text-lg font-semibold text-white">
                Akademik App
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Sistem akademik modern untuk mengelola data siswa, kehadiran, dan nilai secara mudah dan efisien.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h3 className="text-white font-semibold mb-3">Menu</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Beranda</a></li>
              <li><a href="#" className="hover:text-white transition">Data Siswa</a></li>
              <li><a href="#" className="hover:text-white transition">Kehadiran</a></li>
              <li><a href="#" className="hover:text-white transition">Nilai</a></li>
            </ul>
          </div>

          {/* Bantuan */}
          <div>
            <h3 className="text-white font-semibold mb-3">Bantuan</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Panduan</a></li>
              <li><a href="#" className="hover:text-white transition">Kontak</a></li>
              <li><a href="#" className="hover:text-white transition">FAQ</a></li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="text-white font-semibold mb-3">Kontak</h3>
            <p className="text-sm text-gray-400">
              Email: admin@akademikapp.com
            </p>
            <p className="text-sm text-gray-400">
              Telp: 0812-3456-7890
            </p>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Akademik App. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;