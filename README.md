# Kiyora Quote Builder

Kalkulator luar talian untuk anggaran awal sebut harga perkhidmatan Kiyora Tech.

1. Buka `index.html` dalam pelayar. Tiada pemasangan, akaun, pangkalan data atau pelayan.
2. Isi nama projek dan skop. Masukkan kos kerja / kos sekali bayar dan margin kasar sasaran.
3. Masukkan **caj kepada pelanggan** setahun untuk domain, hosting dan penyelenggaraan. Masukkan 0 jika pelanggan bayar sendiri atau tiada caj.
4. Klik **Kira sebut harga**, semak angka, kemudian **Salin untuk pelanggan**. Kos dalaman dan margin tidak termasuk dalam teks salinan.

**Formula:** Harga projek = kos projek ÷ (1 − margin), dibundar **naik** ke sen terdekat. Contoh: kos RM1,000 dengan margin 20% = RM1,250, bukan RM1,200. Domain RM60 dan hosting RM180 menghasilkan jumlah tahun pertama RM1,490 dan anggaran pembaharuan RM240 setahun jika caj tidak berubah. Margin tidak digunakan pada caj tahunan.

Tiada SST, diskaun, deposit atau invois automatik. Semua nilai ialah anggaran yang boleh disemak sebelum dihantar. Input tidak dihantar ke mana-mana dan tidak disimpan selepas halaman ditutup.

## Kod
- `quote.cjs`: pengiraan wang dalam sen.
- `page.html`: templat UI.
- `index.html`: fail tunggal sedia dibuka.
- `quote.test.cjs`: ujian pengiraan.

Dengan Node.js 18 atau lebih baharu: `node --test quote.test.cjs` dan `node build.cjs`. Tiada pemasangan pakej diperlukan.
