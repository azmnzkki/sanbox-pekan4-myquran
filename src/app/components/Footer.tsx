export default function Footer() {
  return (
    <footer className="bg-[#222831] relative">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#EB5B00] to-[#222831] opacity-40"></div>

      <div className="relative max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-[#EB5B00]">MyQur'an</h2>
          <p className="text-sm text-gray-300 mt-2">
            Aplikasi Qur'an digital untuk membantu membaca, memahami, dan
            menghafal ayat-ayat suci Al-Qur'an.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-[#EB5B00]">
            Navigasi
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="/" className="hover:text-[#EB5B00] transition">
                Beranda
              </a>
            </li>
            <li>
              <a href="/bookmarks" className="hover:text-[#EB5B00] transition">
                Bookmark
              </a>
            </li>
            <li>
              <a href="/tentang" className="hover:text-[#EB5B00] transition">
                Tentang
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-[#EB5B00]">
            Created By
          </h3>
          <p className="text-gray-300 text-sm">Azman Zakki</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="relative border-t border-slate-300 py-4 text-center text-slate-300 text-sm">
        © {new Date().getFullYear()} MyQur'an. Semua Hak Dilindungi.
      </div>
    </footer>
  );
}
