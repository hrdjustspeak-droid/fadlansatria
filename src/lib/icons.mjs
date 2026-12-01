// Daftar ikon yang bisa dipilih di konten (mis. kegiatan di section Layanan).
// Modul murni (hanya string) supaya bisa diimpor editor di browser tanpa ikut memuat
// seluruh pustaka ikon. SVG-nya diambil dari lucide-static (lisensi ISC) saat build,
// lihat src/components/ui/ContentIcon.astro.
// [kunci, nama ekspor lucide-static, label di editor]

/** @type {ReadonlyArray<readonly [string, string, string]>} */
export const CONTENT_ICONS = [
  ['mic', 'Mic', 'Mikrofon (public speaking)'],
  ['presentation', 'Presentation', 'Presentasi / talk'],
  ['megaphone', 'Megaphone', 'Megafon (kampanye)'],
  ['messages-square', 'MessagesSquare', 'Diskusi / tanya jawab'],
  ['school', 'School', 'Sekolah'],
  ['graduation-cap', 'GraduationCap', 'Toga (beasiswa, kuliah)'],
  ['book-open', 'BookOpen', 'Buku (belajar)'],
  ['lightbulb', 'Lightbulb', 'Lampu (ide, keterampilan)'],
  ['laptop', 'Laptop', 'Laptop (kelas online)'],
  ['video', 'Video', 'Video call'],
  ['globe', 'Globe', 'Globe (internasional)'],
  ['users', 'Users', 'Grup orang'],
  ['handshake', 'Handshake', 'Jabat tangan (kemitraan)'],
  ['network', 'Network', 'Jejaring'],
  ['hand-heart', 'HandHeart', 'Tangan & hati (relawan, sosial)'],
  ['compass', 'Compass', 'Kompas (arah, mentoring)'],
  ['target', 'Target', 'Target (strategi)'],
  ['trending-up', 'TrendingUp', 'Grafik naik (pertumbuhan)'],
  ['briefcase', 'Briefcase', 'Tas kerja (karier, manajemen)'],
  ['calculator', 'Calculator', 'Kalkulator (teknis, keuangan)'],
  ['store', 'Store', 'Toko (UMKM)'],
  ['file-check', 'FileCheck', 'Dokumen dicek (review berkas)'],
  ['calendar-days', 'CalendarDays', 'Kalender (acara rutin)'],
  ['trophy', 'Trophy', 'Piala (kompetisi)'],
  ['grid-3x3', 'Grid3x3', 'Papan kotak (Scrabble, permainan)'],
  ['puzzle', 'Puzzle', 'Puzzle (bermain sambil belajar)'],
  ['music', 'Music', 'Musik / lagu'],
  ['house', 'House', 'Rumah (keluarga)'],
  ['sun', 'Sun', 'Matahari (liburan)'],
  ['tent', 'Tent', 'Tenda (camp)'],
];

export const CONTENT_ICON_KEYS = CONTENT_ICONS.map(([k]) => k);
