"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bookmark, Trash } from "lucide-react";
import toast from "react-hot-toast";

interface BookmarkItem {
  id: string;
  type: "surah" | "ayat";
  namaLatin?: string;
  namaArab?: string;
  arti?: string;
  surahId?: number;
  nomorAyat?: number;
  teksArab?: string;
  teksIndonesia?: string;
}

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("quranBookmarks");
      if (stored) {
        setBookmarks(JSON.parse(stored));
      }
    }
  }, []);

  const handleRemove = (id: string) => {
    const updated = bookmarks.filter((b) => b.id !== id);
    localStorage.setItem("quranBookmarks", JSON.stringify(updated));
    setBookmarks(updated);
    toast.success("Bookmark dihapus");
  };

  const handleNavigate = (b: BookmarkItem) => {
    if (b.type === "surah") {
      router.push(`/surah/${b.id.replace("surah-", "")}`);
    } else if (b.surahId && b.nomorAyat) {
      router.push(`/surah/${b.surahId}#ayat-${b.nomorAyat}`);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 mt-12 text-center text-[#EB5B00]">
        Daftar Bookmark
      </h1>

      {bookmarks.length === 0 ? (
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Bookmark className="w-16 h-16 text-gray-400" />
          </div>

          <p className="text-gray-400">Belum ada bookmark</p>

          <button
            onClick={() => router.push("/")}
            className="px-5 py-2 bg-[#EB5B00] hover:bg-[#ff6a12] text-white rounded-lg shadow-md transition flex items-center gap-2 mx-auto cursor-pointer"
            type="button"
          >
            <Bookmark className="w-5 h-5" />
            Mulai Membaca
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {bookmarks.map((b) => (
            <div
              key={b.id}
              onClick={() => handleNavigate(b)}
              className="border border-gray-600 rounded-xl bg-[#2f3741] shadow-md p-5 flex justify-between items-center cursor-pointer hover:bg-[#3b4450] hover:border-[#EB5B00] transition-all duration-200"
            >
              <div className="flex-1">
                {b.type === "surah" ? (
                  <>
                    <h2 className="text-lg font-bold">{b.namaLatin}</h2>
                    <p className="text-[#EB5B00] text-2xl font-arabic mt-1">
                      {b.namaArab}
                    </p>
                    <p className="text-gray-400 italic mt-1">{b.arti}</p>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-400">
                      Surat {b.namaLatin} ({b.surahId}) — Ayat {b.nomorAyat}
                    </p>
                    <p className="text-2xl text-right font-arabic mt-1">
                      {b.teksArab}
                    </p>
                    <p className="text-gray-400 mt-1">{b.teksIndonesia}</p>
                  </>
                )}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(b.id);
                }}
                className="ml-4 p-2 rounded-full hover:bg-red-500/10 text-red-500 hover:text-red-400 transition"
                type="button"
              >
                <Trash className="w-5 h-5 cursor-pointer" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
