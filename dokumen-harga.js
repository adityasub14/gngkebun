/* =====================================================================
   DAFTAR DOKUMEN HARGA TBS RESMI - GunungKebun
   File ini yang Anda isi sendiri. Halaman harga-resmi.html membacanya.

   Cara menambah dokumen:
   1. Simpan file (PDF, JPG, PNG, XLSX, DOCX) di folder  dokumen/<provinsi>/
      contoh: dokumen/jambi/penetapan-tbs-jambi-4-10-des-2026.pdf
      Boleh juga pakai link Google Drive yang sudah dibagikan "Siapa saja yang memiliki link".
   2. Salin satu blok { ... } di bawah, ubah isinya, beri koma di antara blok.
   3. Unggah ulang file ini dan file dokumennya ke hosting.

   Isian:
   provinsi   : harus sama persis dengan nama di dropdown (contoh "Sumatera Barat")
   judul      : nama dokumen yang tampil ke pengunjung
   periode    : periode berlaku harga, contoh "4–10 Des 2026"
   tanggal    : tanggal penetapan / terbit, format TAHUN-BULAN-TANGGAL, contoh "2026-12-04"
   jenis      : "Penetapan resmi" untuk SK/rilis Disbun, "Berita media" untuk artikel
   file       : alamat file di hosting atau link Google Drive
   format     : PDF, JPG, PNG, XLSX, DOCX
   sumber     : nama asal dokumen, contoh "Disbun Provinsi Jambi"
   sumber_url : link halaman asal (boleh dikosongkan "")
   ===================================================================== */

const DOKUMEN_HARGA = [
  /* Contoh, hapus tanda komentar  /*  dan  * /  lalu ganti isinya:
  {
    provinsi: "Jambi",
    judul: "Penetapan Harga TBS Provinsi Jambi",
    periode: "4–10 Des 2026",
    tanggal: "2026-12-04",
    jenis: "Penetapan resmi",
    file: "dokumen/jambi/penetapan-tbs-jambi-4-10-des-2026.pdf",
    format: "PDF",
    sumber: "Disbun Provinsi Jambi",
    sumber_url: ""
  },
  */
];
