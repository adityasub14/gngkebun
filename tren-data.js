/* =========================================================
   RIWAYAT HARGA TBS MITRA PLASMA RIAU untuk halaman tren.html
   Dipakai bila data dari Google Sheet (tab Tren) belum masuk.
   Bila sheet sudah berisi, data sheet yang dipakai dan baris
   di bawah ini hanya mengisi minggu yang belum ada di sheet.

   Cara menambah minggu baru: salin satu baris, taruh di paling
   bawah, lalu ganti isinya.
   tanggal   : hari pertama periode (Rabu), format YYYY-MM-DD
   periode   : teks periode yang tampil di tabel
   tbs_10_20 : harga TBS umur 10-20 tahun, Rp/kg
   tbs_9     : harga TBS umur 9 tahun, Rp/kg
   cpo       : harga CPO acuan penetapan, Rp/kg
   sumber    : tautan berita / berita acara penetapan
   ========================================================= */
const TREN_RIAU = [
 {tanggal:"2026-06-17",periode:"17–23 Jun 2026",tbs_10_20:3765.20,tbs_9:3785.88,cpo:15243.59,sumber:"https://www.en.infosawit.com/news/17913/riau-plasma-palm-fruit-prices-edge-higher-for-june-17---23-period"},
 {tanggal:"2026-06-24",periode:"24–30 Jun 2026",tbs_10_20:3755.44,tbs_9:3776.16,cpo:15304.99,sumber:"https://www.en.infosawit.com/news/17943/riau-plasma-palm-oil-ffb-prices-edge-lower-for-june-24---30-period"},
 {tanggal:"2026-07-01",periode:"1–7 Jul 2026",tbs_10_20:3810.90,tbs_9:3831.76,cpo:15472.21,sumber:"https://www.en.infosawit.com/news/17982/riau-fresh-fruit-bunch-prices-rise-for-early-july-as-cpo-market-strengthens"},
 {tanggal:"2026-07-08",periode:"8–14 Jul 2026",tbs_10_20:3839.09,tbs_9:3859.87,cpo:15504.89,sumber:"https://www.en.infosawit.com/news/18021/riau-raises-plasma-fresh-fruit-bunch-prices-for-july-8---14-following-higher-cpo-benchmark"},
 {tanggal:"2026-07-15",periode:"15–21 Jul 2026",tbs_10_20:3870.35,tbs_9:3890.97,cpo:15514.13,sumber:"https://www.en.infosawit.com/news/18062/riau-fresh-fruit-bunch-prices-rise-for-july-15---21-as-cpo-market-remains-firm"},
 {tanggal:"2026-07-22",periode:"22–28 Jul 2026",tbs_10_20:3909.77,tbs_9:3930.55,cpo:15569.42,sumber:"https://www.en.infosawit.com/news/18102/riau-raises-plasma-palm-oil-ffb-prices-for-july-22---28-period"},
 {tanggal:"2026-07-29",periode:"29 Jul–4 Agu 2026",tbs_10_20:3964.52,tbs_9:3985.26,cpo:15671.29,sumber:"https://www.en.infosawit.com/news/18139/riau-plasma-fresh-fruit-bunch-prices-increase-for-july-29---august-4--2026-period"},
 {tanggal:"2026-08-05",periode:"5–11 Agu 2026",tbs_10_20:3991.13,tbs_9:4011.82,cpo:15709.74,sumber:"https://www.en.infosawit.com/news/18177/riau-fresh-fruit-bunch-prices-climb-above-rp4-000-kg-for-nine-year-old-oil-palm"},
 {tanggal:"2026-08-12",periode:"12–18 Agu 2026",tbs_10_20:3920.32,tbs_9:3941.29,cpo:15659.31,sumber:"https://www.en.infosawit.com/news/18210/riau-plasma-palm-oil-ffb-price-falls-to-rp3-941-29-kg-for-august-12-18"},
 {tanggal:"2026-08-19",periode:"19–25 Agu 2026",tbs_10_20:3862.88,tbs_9:3884.10,cpo:15689.50,sumber:"https://www.en.infosawit.com/news/18247/riau-plasma-fresh-fruit-bunch-prices-fall-by-rp57-19-kg-for-august-19---25--2026--with-9-year-old-palms-at-rp3-884-10-kg"},
 {tanggal:"2026-08-26",periode:"26 Agu–1 Sep 2026",tbs_10_20:3924.11,tbs_9:3945.62,cpo:15880.00,sumber:"https://sawitindonesia.com/harga-tbs-mitra-plasma-riau-untuk-periode-26-agustus-1-september-2026-naik-158"},
 {tanggal:"2026-09-02",periode:"2–8 Sep 2026",tbs_10_20:3910.43,tbs_9:3931.55,cpo:15672.37,sumber:"https://www.en.infosawit.com/news/18308/riau-palm-oil-ffb-prices-rise--reaching-rp3-931-55-per-kg-for-9-year-old-palms"},
 {tanggal:"2026-09-09",periode:"9–15 Sep 2026",tbs_10_20:3972.52,tbs_9:3994.10,cpo:15964.15,sumber:"https://www.en.infosawit.com/news/18342/riau-palm-oil-ffb-price-rises-to-rp3-994-10-kg-for-september-9---15--2026"},
 {tanggal:"2026-09-16",periode:"16–22 Sep 2026",tbs_10_20:3955.39,tbs_9:3976.56,cpo:15784.50,sumber:"https://www.palmoilmagazine.com/ffb-price/2026/09/21/riau-palm-oil-ffb-prices-fall-idr-17-54-kg-9-year-trees-at-idr-3976-56/"},
 {tanggal:"2026-09-23",periode:"23–29 Sep 2026",tbs_10_20:3927.50,tbs_9:3948.70,cpo:15670.35,sumber:"https://www.palmoilmagazine.com/ffb-price/2026/09/28/riau-plasma-ffb-price-falls-to-idr-3948-70-kg-for-sept-23-29/"},
 {tanggal:"2026-09-30",periode:"30 Sep–6 Okt 2026",tbs_10_20:3891.28,tbs_9:3912.29,cpo:15525.87,sumber:"https://sawitindonesia.com/harga-cpo-dan-kernel-melandai-harga-tbs-sawit-plasma-riau-periode-30-september-6-oktober-2026-turun-dipatok-rp3-912-29-kg"},
 {tanggal:"2026-10-07",periode:"7–13 Okt 2026",tbs_10_20:3776.39,tbs_9:3796.85,cpo:15095.65,sumber:"https://www.palmoilmagazine.com/ffb-price/2026/10/11/riau-plasma-ffb-price-hits-idr-3796-85-kg-for-9-year-old-palms-on-oct-7-13/"},
 {tanggal:"2026-10-14",periode:"14–20 Okt 2026",tbs_10_20:3762.58,tbs_9:3783.39,cpo:14719.20,sumber:"https://www.infosawit.com/2026/10/13/harga-tbs-sawit-plasma-riau-periode-14-20-oktober-2026-umur-9-tahun-rp3-78339-per-kg/"},
 {tanggal:"2026-10-21",periode:"21–27 Okt 2026",tbs_10_20:3725.04,tbs_9:3745.42,cpo:14995.75,sumber:"https://www.en.infosawit.com/news/18537/riau-sets-plasma-oil-palm-ffb-price-at-rp3-745-42-kg-for-october-21---27--2026"},
 {tanggal:"2026-10-28",periode:"28 Okt–3 Nov 2026",tbs_10_20:3765.41,tbs_9:3785.87,cpo:15112.11,sumber:"https://www.en.infosawit.com/news/18567/riau-plasma-smallholder-ffb-prices-rise-to-rp3-785-87-kg-for-9-year-old-palms"},
 {tanggal:"2026-11-04",periode:"4–10 Nov 2026",tbs_10_20:3742.44,tbs_9:3762.61,cpo:14959.74,sumber:"https://www.palmoilmagazine.com/ffb-price/2026/11/05/riau-ffb-prices-fall-to-idr-3762-61-kg-for-november-4-10-2026/"},
 {tanggal:"2026-11-11",periode:"11–17 Nov 2026",tbs_10_20:3766.55,tbs_9:3786.79,cpo:15036.30,sumber:"https://www.en.infosawit.com/news/18599/riau-plasma-ffb-price-rises-to-rp3-786-79-kg-for-november-11---17"},
 {tanggal:"2026-11-18",periode:"18–24 Nov 2026",tbs_10_20:3681.70,tbs_9:3701.42,cpo:14670.44,sumber:"https://www.en.infosawit.com/news/18617/riau-plasma-smallholder-ffb-prices-fall-to-idr3-701-42-kg-for-november-18---24--2026"},
 {tanggal:"2026-11-25",periode:"25 Nov–1 Des 2026",tbs_10_20:3655.44,tbs_9:3675.09,cpo:14682.15,sumber:"https://www.palmoilmagazine.com/ffb-price/2026/11/29/riau-ffb-prices-decline-in-late-november-2026-9-year-old-palms-at-idr-3675-kg/"},
 {tanggal:"2026-12-02",periode:"2–8 Des 2026",tbs_10_20:3494.25,tbs_9:3512.83,cpo:13961.36,sumber:"https://www.en.infosawit.com/news/18659/riau-plasma-ffb-prices-fall-rp162-26-kg-for-2---8-december--nine-year-old-palms-at-rp3-512-83"},
 {tanggal:"2026-12-09",periode:"9–15 Des 2026",tbs_10_20:3562.29,tbs_9:3581.17,cpo:14213.61,sumber:"https://www.en.infosawit.com/news/18673/riau-plasma-smallholder-ffb-prices-rise-rp68-34-kg-for-december-9---15--2026--with-nine-year-old-palms-at-rp3-581-17-kg"},
 {tanggal:"2026-12-16",periode:"16–22 Des 2026",tbs_10_20:3585.72,tbs_9:3604.69,cpo:14291.46,sumber:"https://sawitindonesia.com/didorong-kenaikan-harga-cpo-dan-kernel-harga-tbs-sawit-mitra-plasma-riau-periode-16-22-desember-2026-naik-tembus-rp3-604-69-per-kilogram"}
];
