"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ChevronLeft, Bookmark, BookOpen } from "lucide-react";
import toast from "react-hot-toast";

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

export default function DetailSurah() {
  const params = useParams();
  const nomor = params?.nomor as string;
  const [surah, setSurah] = useState<Surat | null>(null);
  const [loading, setLoading] = useState(true);

  const getBookmarks = () => {
    try {
      return JSON.parse(localStorage.getItem("quranBookmarks") || "[]");
    } catch {
      return [];
    }
  };

  useEffect(() => {
    async function fetchSurah() {
      try {
        const res = await fetch(`https://equran.id/api/v2/surat/${nomor}`);
        const data = await res.json();
        const namaArab = data?.data?.nama?.short || data?.data?.nama || "-";

        setSurah({
          id: data.data.nomor,
          namaArab,
          namaLatin: data.data.namaLatin,
          arti: data.data.arti,
          ayat: data.data.ayat,
        });
      } catch (error) {
        console.error("Gagal fetch data", error);
      } finally {
        setLoading(false);
      }
    }

    if (nomor) fetchSurah();
  }, [nomor]);

  // ⬇ ANIMASI LOADING QUR'AN
  if (loading)
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4 text-white">
        <BookOpen className="w-16 h-16 text-[#EB5B00] animate-quran" />
        <p className="text-gray-400 text-lg font-medium">
          Sedang memuat Qur'an...
        </p>
      </div>
    );

  if (!surah) return <p className="p-6 text-center">Data tidak ditemukan</p>;

  const handleSurahClick = () => {
    const stored = getBookmarks();

    const newBookmark = {
      id: `surah-${surah.id}`,
      type: "surah",
      surahId: surah.id,
      namaLatin: surah.namaLatin,
      namaArab: surah.namaArab,
      arti: surah.arti,
    };

    if (!stored.some((item: any) => item.id === newBookmark.id)) {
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

    const newBookmark = {
      id: `ayat-${surah.id}-${ayat.nomorAyat}`,
      type: "ayat",
      surahId: surah.id,
      surahNamaLatin: surah.namaLatin,
      nomorAyat: ayat.nomorAyat,
      teksArab: ayat.teksArab,
      teksLatin: ayat.teksLatin,
      teksIndonesia: ayat.teksIndonesia,
    };

    if (!stored.some((item: any) => item.id === newBookmark.id)) {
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
          <a href="/">
            <ChevronLeft className="w-8 h-8 text-white hover:text-[#EB5B00] transition" />
          </a>

          {/* Tombol Bookmark Surat */}
          <button
            onClick={handleSurahClick}
            className="cursor-pointer text-white hover:text-[#EB5B00] transition"
          >
            <Bookmark className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col items-center justify-center gap-4">
          <h1 className="text-3xl font-bold">{surah.namaLatin}</h1>
          <p className="text-4xl text-right text-[#EB5B00]">{surah.namaArab}</p>
          <p className="text-slate-400 italic">{surah.arti}</p>
        </div>
      </div>

      {/* Daftar Ayat */}
      <div className="space-y-8">
        {surah.ayat.map((a) => (
          <div key={a.nomorAyat} className="border-b pb-4">
            <div className="flex justify-between items-start">
              <span className="bg-[#EB5B00] px-4 py-2 rounded-lg font-bold">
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

            <p className="text-2xl text-right leading-relaxed mb-2">
              {a.teksArab}
            </p>
            <p className="text-white italic mb-2">{a.teksLatin}</p>
            <p className="text-white">{a.teksIndonesia}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
