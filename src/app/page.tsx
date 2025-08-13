"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";
import Link from "next/link";

interface Surah {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
}

export default function HomePage() {
  const router = useRouter();

  const { data, isLoading, isError } = useQuery<Surah[]>({
    queryKey: ["surah-list"],
    queryFn: async () => {
      const res = await axios.get("https://equran.id/api/v2/surat");
      if (!res.data?.data) throw new Error("Invalid API response");
      return res.data.data;
    },
  });

  if (isLoading)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#222831] text-white space-y-4">
        <BookOpen className="w-14 h-14 text-[#EB5B00] animate-quran" />
        <p className="text-gray-400 text-lg font-medium translation-text">
          Sedang memuat Qur&apos;an...
        </p>
      </div>
    );

  if (isError)
    return <p className="text-center mt-10 text-red-500">Gagal memuat data</p>;

  return (
    <main className="min-h-screen bg-[#222831] text-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#EB5B00] to-[#222831] text-white py-16 px-6 text-center">
        <div className="flex flex-col justify-center items-center">
          <Image
            src="/img/logo.png"
            alt="Logo My Qur'an"
            width={160}
            height={160}
            priority
          />
          <h1 className="text-4xl font-bold mb-4 translation-text">
            MyQur&apos;an
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-white/90 translation-text">
            Aplikasi Al-Qur&apos;an digital dengan daftar surat dan terjemahan.
          </p>
        </div>
      </section>

      {/* Daftar Surat */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6 translation-text">
          Daftar Surat
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {data?.map((surah) => (
            <Link
              key={surah.nomor}
              href={`/surah/${surah.nomor}`}
              className="block"
            >
              <div className="group bg-[#393E46] rounded-lg px-8 py-6 border border-[#393E46] hover:border-[#EB5B00] transition-colors ease-in-out cursor-pointer translation-text">
                <div className="flex justify-between items-center mb-2">
                  <span className="w-8 h-8 flex items-center justify-center rounded-md border border-[#EB5B00] text-white font-bold transition-colors duration-300 group-hover:bg-[#EB5B00] translation-text">
                    {surah.nomor}
                  </span>
                  <span className="text-lg font-semibold quran-text">
                    {surah.nama}
                  </span>
                </div>

                <p className="text-[#EB5B00] text-sm italic mb-1 translation-text">
                  {surah.arti}
                </p>
                <p className="text-white font-bold translation-text">
                  {surah.namaLatin}
                </p>
                <p className="text-sm text-gray-400 mt-1 translation-text">
                  {surah.tempatTurun} • {surah.jumlahAyat} ayat
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
