"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ChevronLeft, Bookmark, BookOpen } from "lucide-react";
import toast from "react-hot-toast";
import Link from "next/link";

interface Ayat {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
}

interface Surat {
  id: number;
  namaArab: string;
  namaLatin: string;
  arti: string;
  ayat: Ayat[];
}

interface BookmarkSurah {
  id: string;
  type: "surah";
  surahId: number;
  namaLatin: string;
  namaArab: string;
  arti: string;
}

interface BookmarkAyat {
  id: string;
  type: "ayat";
  surahId: number;
  surahNamaLatin: string;
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
}

type BookmarkItem = BookmarkSurah | BookmarkAyat;

export default function DetailSurah() {
  const params = useParams();
  const nomor = params?.nomor as string;
  const [surah, setSurah] = useState<Surat | null>(null);
  const [loading, setLoading] = useState(true);

  const getBookmarks = (): BookmarkItem[] => {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(localStorage.getItem("quranBookmarks") || "[]");
    } catch {
      return [];
    }
  };

  useEffect(() => {
    let isMounted = true;
    async function fetchSurah() {
      try {
        const res = await fetch(`https://equran.id/api/v2/surat/${nomor}`);
        if (!res.ok) throw new Error("Gagal fetch data");
        const data = await res.json();
        const suratData = data?.data;

        if (isMounted) {
          setSurah({
            id: suratData.nomor,
            namaArab: suratData.nama?.short || suratData.nama || "-",
            namaLatin: suratData.namaLatin,
            arti: suratData.arti,
            ayat: suratData.ayat,
          });
        }
      } catch (error) {
        console.error("Gagal fetch data", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    if (nomor) fetchSurah();
    return () => {
      isMounted = false;
    };
  }, [nomor]);

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4 text-white">
        <BookOpen className="w-16 h-16 text-[#EB5B00] animate-quran" />
        <p className="text-gray-400 text-lg font-medium translation-text">
          Sedang memuat Qur&apos;an...
        </p>
      </div>
    );

  if (!surah) return <p className="p-6 text-center">Data tidak ditemukan</p>;

  const handleSurahClick = () => {
    const stored = getBookmarks();

    const newBookmark: BookmarkSurah = {
      id: `surah-${surah.id}`,
      type: "surah",
      surahId: surah.id,
      namaLatin: surah.namaLatin,
      namaArab: surah.namaArab,
      arti: surah.arti,
    };

    if (!stored.some((item) => item.id === newBookmark.id)) {
      localStorage.setItem(
        "quranBookmarks",
        JSON.stringify([...stored, newBookmark])
      );
      toast.success("Surat berhasil di-bookmark");
    } else {
      toast.error("Surat ini sudah ada di bookmark");
    }
  };

  const handleAyatClick = (ayat: Ayat) => {
    const stored = getBookmarks();

    const newBookmark: BookmarkAyat = {
      id: `ayat-${surah.id}-${ayat.nomorAyat}`,
      type: "ayat",
      surahId: surah.id,
      surahNamaLatin: surah.namaLatin,
      nomorAyat: ayat.nomorAyat,
      teksArab: ayat.teksArab,
      teksLatin: ayat.teksLatin,
      teksIndonesia: ayat.teksIndonesia,
    };

    if (!stored.some((item) => item.id === newBookmark.id)) {
      localStorage.setItem(
        "quranBookmarks",
        JSON.stringify([...stored, newBookmark])
      );
      toast.success(`Ayat ${ayat.nomorAyat} berhasil di-bookmark`);
    } else {
      toast.error("Ayat ini sudah ada di bookmark");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header Surah */}
      <div className="mb-6 border border-[#EB5B00] bg-[#2f3741] p-8 rounded-lg">
        <div className="flex justify-between w-full">
          <Link href="/">
            <ChevronLeft className="w-8 h-8 text-white hover:text-[#EB5B00] transition" />
          </Link>

          {/* Tombol Bookmark Surat */}
          <button
            onClick={handleSurahClick}
            className="cursor-pointer text-white hover:text-[#EB5B00] transition"
          >
            <Bookmark className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <h1 className="text-3xl font-bold translation-text">
            {surah.namaLatin}
          </h1>
          <p className="text-4xl text-right text-[#EB5B00] quran-text">
            {surah.namaArab}
          </p>
          <p className="text-slate-400 italic translation-text">{surah.arti}</p>
        </div>
      </div>

      {/* Daftar Ayat */}
      <div className="space-y-8">
        {surah.ayat.map((a) => (
          <div key={a.nomorAyat} className="border-b pb-4 translation-text">
            <div className="flex justify-between items-start">
              <span className="bg-[#EB5B00] px-4 py-2 rounded-lg font-bold translation-text">
                {a.nomorAyat}
              </span>

              {/* Tombol Bookmark Ayat */}
              <button
                onClick={() => handleAyatClick(a)}
                className="cursor-pointer text-white hover:text-[#EB5B00] transition"
              >
                <Bookmark className="w-5 h-5" />
              </button>
            </div>

            <p className="text-2xl text-right leading-relaxed mb-2 quran-text mt-6">
              {a.teksArab}
            </p>
            <p className="text-white italic mb-2 translation-text">
              {a.teksLatin}
            </p>
            <p className="text-white translation-text">{a.teksIndonesia}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
