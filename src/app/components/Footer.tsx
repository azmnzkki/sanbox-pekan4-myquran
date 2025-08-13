import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#222831] relative mx-auto w-full">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#EB5B00] to-[#222831] opacity-40"></div>

      <div className="relative max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-white items-center justify-center">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-[#EB5B00] translation-text">
            MyQur&apos;an
          </h2>
          <p className="text-[16px] text-gray-300 mt-2 translation-text">
            Aplikasi Quran digital untuk membantu membaca, memahami, dan
            menghafal ayat-ayat suci Al-Qur&apos;an.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3 text-[#EB5B00] translation-text">
            Navigasi
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <Link
                href="/"
                className="hover:text-[#EB5B00] transition translation-text"
              >
                Beranda
              </Link>
            </li>
            <li>
              <Link
                href="/bookmars"
                className="hover:text-[#EB5B00] transition translation-text"
              >
                Bookmark
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-[#EB5B00] translation-text">
            Created By
          </h3>
          <p className="text-gray-300 text-[16px] translation-text">
            Azman Zakki
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="relative border-t border-slate-300 py-4 text-center text-slate-300 text-sm translation-text">
        © {new Date().getFullYear()} MyQur&apos;an. Semua Hak Dilindungi.
      </div>
    </footer>
  );
}
