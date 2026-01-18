import Link from "next/link";
import {
  Search,
  House,
  Activity,
  Users,
  Plus,
  User,
  Flame,
} from "lucide-react";

export default function Home() {
  return (
    <div>
      <header>
        <nav className="hidden md:flex justify-between shadow-lg p-4 text-sm">
          <div className="flex items-center gap-4">
            <h1>Quizone</h1>
            <div className="relative w-full max-w-md  ">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-gray-400" size={20} />
              </div>
              <input
                type="text"
                placeholder="Cari kuis"
                className="w-full pl-11 py-1 bg-white border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:ring-2 focus:ring-purple-300 transition-all outline-none"
              />
            </div>
            <div>
              <div className="flex gap-6">
                <Link
                  href="/"
                  className="hover:text-purple-500 transition-all flex items-center gap-2"
                >
                  <House size={20} />
                  Beranda
                </Link>
                <Link
                  href="/"
                  className="hover:text-purple-500 transition-all flex items-center gap-2"
                >
                  <Activity size={20} />
                  Aktivitas
                </Link>
                <Link
                  href="/"
                  className="hover:text-purple-500 transition-all flex items-center gap-2"
                >
                  <Users size={20} />
                  Kelas
                </Link>
                <Link
                  href="/"
                  className="hover:text-purple-500 transition-all flex items-center gap-2 whitespace-nowrap"
                >
                  <House size={20} />
                  Quiz Kamu
                </Link>
              </div>
            </div>
          </div>
          <div>
            <div>
              <button className="flex items-center gap-2 bg-gray-200 px-3 py-1 rounded-md hover:bg-gray-300 transition-all">
                <Plus
                  size={20}
                  className="border-2 border-gray-600 rounded-full"
                />
                Buat Kuis
              </button>
            </div>
          </div>
        </nav>
        {/*Muncul cuma di Mobile*/}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-around items-center md:hidden z-50">
          <Link
            href="/"
            className="flex flex-col items-center gap-1 text-purple-600"
          >
            <House size={24} />
            <span className="text-[10px] font-medium">Beranda</span>
          </Link>

          <Link
            href="/search"
            className="flex flex-col items-center gap-1 text-gray-500"
          >
            <Search size={24} />
            <span className="text-[10px] font-medium">Cari</span>
          </Link>

          <Link
            href="/classes"
            className="flex flex-col items-center gap-1 text-gray-500"
          >
            <Users size={24} />
            <span className="text-[10px] font-medium">Kelas</span>
          </Link>

          <Link
            href="/profile"
            className="flex flex-col items-center gap-1 text-gray-500"
          >
            <Activity size={24} />
            <span className="text-[10px] font-medium">Aktivitas</span>
          </Link>
        </div>
      </header>
      <main className="pb-24 md:pb-8">
        <div className="md:hidden p-3 flex justify-between border items-center border-gray-300/50">
          <h1 className="text-2xl font-bold">Home</h1>
          <div className="flex gap-4 items-center">
            <button className="flex items-center gap-2 bg-gray-200 px-3 py-2 rounded-md hover:bg-gray-300 transition-all text-[12px]">
              <Plus size={17} className="border border-gray-600 rounded-full" />
              Buat Kuis
            </button>
            <Link href="/" className="flex flex-col items-center">
              <User size={20} />
              <p className="text-[10px]">Profil</p>
            </Link>
          </div>
        </div>
        <div className="bg-purple-200 m-3 p-3 rounded-lg text-sm">
          <h2 className="text-purple-700 font-semibold">
            Hallo [Users]
            <br />
            Mau kerjain yang mana hari ini?
          </h2>
        </div>
        <div className="m-3">
          <div className="flex justify-between">
            <h2 className="text-lg font-semibold">Pengetahuan Umum</h2>
            <Link
              href="/"
              className="flex items-center text-purple-700 font-semibold bg-purple-200 rounded-lg px-3 py-1 text-[15px]"
            >
              Lainnya
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-3">
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                <img
                  src="https://quizizz.com/media/resource/gs/quizizz-media/quizzes/3e85a07c-4bfb-4e14-ab73-13c291c77f98"
                  alt="Geografi"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm">
                  10 Soal
                </span>
              </div>

              <div className="p-3">
                <h3 className="text-sm font-bold text-gray-800 line-clamp-1">
                  Kuis Geografi Dunia
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                  <Flame size={12} className="text-red-700" /> 1.2rb main
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                <img
                  src="https://www.ultimateprivat.co.id/wp-content/uploads/2024/11/biology-pic-1-f40adbcb64d358af0c22fd219afc20d7_600x400.jpg"
                  alt="Biologi"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm">
                  10 Soal
                </span>
              </div>

              <div className="p-3">
                <h3 className="text-sm font-bold text-gray-800 line-clamp-1">
                  Biologi
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                  <Flame size={12} className="text-red-700" /> 1.2rb main
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="m-3">
          <div className="flex justify-between">
            <h2 className="text-lg font-semibold">Matematika</h2>
            <Link
              href="/"
              className="flex items-center text-purple-700 font-semibold bg-purple-200 rounded-lg px-3 py-1 text-[15px]"
            >
              Lainnya
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-3">
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                <img
                  src="https://yos3prens.wordpress.com/wp-content/uploads/2013/05/pecahan.png"
                  alt="Geografi"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm">
                  10 Soal
                </span>
              </div>

              <div className="p-3">
                <h3 className="text-sm font-bold text-gray-800 line-clamp-1">
                  Pecahan
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                  <Flame size={12} className="text-red-700" /> 1.2rb main
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                <img
                  src="https://idschool.net/wp-content/uploads/2018/05/Cara-menentukan-persamaan-kuadrat-baru.png"
                  alt="Biologi"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm">
                  10 Soal
                </span>
              </div>

              <div className="p-3">
                <h3 className="text-sm font-bold text-gray-800 line-clamp-1">
                  Persamaan
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                  <Flame size={12} className="text-red-700" /> 1.2rb main
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="m-3">
          <div className="flex justify-between">
            <h2 className="text-lg font-semibold">Pengetahuan Sosial</h2>
            <Link
              href="/"
              className="flex items-center text-purple-700 font-semibold bg-purple-200 rounded-lg px-3 py-1 text-[15px]"
            >
              Lainnya
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-3">
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                <img
                  src="https://yos3prens.wordpress.com/wp-content/uploads/2013/05/pecahan.png"
                  alt="Geografi"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm">
                  10 Soal
                </span>
              </div>

              <div className="p-3">
                <h3 className="text-sm font-bold text-gray-800 line-clamp-1">
                  Negara
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                  <Flame size={12} className="text-red-700" /> 1.2rb main
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                <img
                  src="https://idschool.net/wp-content/uploads/2018/05/Cara-menentukan-persamaan-kuadrat-baru.png"
                  alt="Biologi"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm">
                  10 Soal
                </span>
              </div>

              <div className="p-3">
                <h3 className="text-sm font-bold text-gray-800 line-clamp-1">
                  Kemerdekaan Indonesia dan Proklamasi
                </h3>
                <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                  <Flame size={12} className="text-red-700" /> 1.2rb main
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
