import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const AKAR = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const BERKAS = join(AKAR, "data-otomatis.js");
const INFOSAWIT = "https://www.infosawit.com/feed/";
const PALMOIL = "https://palmoilmagazine.com/category/cpo-price/feed/";
const SETARA = "https://sawitsetara.co";
const MEDIA_UMUM = [
  ["CNN Indonesia", "https://www.cnnindonesia.com/ekonomi/rss"],
  ["detikcom", "https://finance.detik.com/rss"],
  ["Liputan6", "https://feed.liputan6.com/rss/bisnis"]
];
const MULAI_BERITA = "2026-12-21";
const BATAS_BERITA = 200;
const UMUM_PER_HARI = 3;

const PROVINSI = [
  ["Sumatera Utara", "Sumatera", "plasma", /sumatera utara|sumut/i],
  ["Sumatera Barat", "Sumatera", "plasma", /sumatera barat|sumbar/i],
  ["Sumatera Selatan", "Sumatera", "plasma", /sumatera selatan|sumsel/i],
  ["Riau", "Sumatera", "plasma", /(?<!kepulauan )\briau\b/i],
  ["Jambi", "Sumatera", "plasma", /\bjambi\b/i],
  ["Bengkulu", "Sumatera", "mitra", /bengkulu/i],
  ["Bangka Belitung", "Sumatera", "plasma", /bangka belitung|babel/i],
  ["Lampung", "Sumatera", "plasma", /lampung/i],
  ["Banten", "Jawa", "plasma", /banten/i],
  ["Kalimantan Barat", "Kalimantan", "mitra", /kalimantan barat|kalbar/i],
  ["Kalimantan Tengah", "Kalimantan", "plasma", /kalimantan tengah|kalteng/i],
  ["Kalimantan Selatan", "Kalimantan", "plasma", /kalimantan selatan|kalsel/i],
  ["Kalimantan Timur", "Kalimantan", "mitra", /kalimantan timur|kaltim/i],
  ["Kalimantan Utara", "Kalimantan", "plasma", /kalimantan utara|kaltara/i],
  ["Sulawesi Barat", "Sulawesi", "plasma", /sulawesi barat|sulbar/i],
  ["Sulawesi Tengah", "Sulawesi", "plasma", /sulawesi tengah|sulteng/i],
  ["Sulawesi Selatan", "Sulawesi", "plasma", /sulawesi selatan|sulsel/i],
  ["Sulawesi Tenggara", "Sulawesi", "plasma", /sulawesi tenggara|sultra/i],
  ["Gorontalo", "Sulawesi", "plasma", /gorontalo/i],
  ["Papua Barat", "Papua", "plasma", /papua barat(?! daya)/i],
  ["Papua", "Papua", "plasma", /\bpapua\b(?! (?:barat|selatan|tengah|pegunungan))/i]
].map(([nama, pulau, jenis, pola]) => ({ nama, pulau, jenis, pola }));

const BULAN = ["januari", "februari", "maret", "april", "mei", "juni", "juli", "agustus", "september", "oktober", "november", "desember"];
const SINGKAT = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const NAMA_BULAN = BULAN.join("|");

const dua = n => String(n).padStart(2, "0");
const iso = (y, m, d) => `${y}-${dua(m)}-${dua(d)}`;
const akhirBulan = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const selisihHari = (a, b) => (Date.parse(a) - Date.parse(b)) / 864e5;
const angka = s => parseFloat(String(s).replace(/\./g, "").replace(",", "."));
const rupiah = n => Number(n).toLocaleString("id-ID", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const rupiahEn = n => Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const tanggalEn = s => `${+s.slice(8, 10)} ${MONTH[+s.slice(5, 7) - 1]} ${s.slice(0, 4)}`;
const tanggalId = s => `${+s.slice(8, 10)} ${SINGKAT[+s.slice(5, 7) - 1]} ${s.slice(0, 4)}`;
const wib = s => new Date(Date.parse(s) + 7 * 36e5).toISOString().slice(0, 10);
const alamat = u => String(u || "").replace(/^https?:\/\/(www\.)?/i, "").replace(/\/+$/, "").toLowerCase();

export function polos(html) {
  return String(html || "")
    .replace(/<!\[CDATA\[|\]\]>/g, " ")
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")
    .replace(/\s+/g, " ").trim();
}

export function bacaFeed(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, x]) => {
    const isi = t => (x.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)) || [])[1] || "";
    return {
      judul: polos(isi("title")),
      url: polos(isi("link")),
      tanggal: wib(isi("pubDate")),
      kategori: [...x.matchAll(/<category>([\s\S]*?)<\/category>/g)].map(m => polos(m[1])),
      teks: polos(isi("content:encoded") || isi("description")).replace(/BACA JUGA:/g, " BACA JUGA: ")
    };
  }).filter(b => b.judul && /^https:\/\//.test(b.url) && !isNaN(Date.parse(b.tanggal)));
}

export function periode(teks) {
  let m = teks.match(new RegExp(`periode\\s+(\\d{1,2})(?:\\s+(${NAMA_BULAN}))?(?:\\s+(\\d{4}))?\\s*(?:[–—-]|hingga|sampai|s/d)\\s*(\\d{1,2})\\s+(${NAMA_BULAN})\\s+(\\d{4})`, "i"));
  if (m) {
    const b2 = BULAN.indexOf(m[5].toLowerCase()) + 1, t2 = +m[6];
    const b1 = m[2] ? BULAN.indexOf(m[2].toLowerCase()) + 1 : b2;
    const t1 = m[3] ? +m[3] : b1 > b2 ? t2 - 1 : t2;
    const awal = iso(t1, b1, +m[1]), akhir = iso(t2, b2, +m[4]);
    const lama = selisihHari(akhir, awal);
    if (lama < 0 || lama > 31) return null;
    const kiri = b1 === b2 ? `${+m[1]}` : `${+m[1]} ${SINGKAT[b1 - 1]}${t1 === t2 ? "" : " " + t1}`;
    return { awal, akhir, teks: `${kiri}–${+m[4]} ${SINGKAT[b2 - 1]} ${t2}` };
  }
  m = teks.match(new RegExp(`periode\\s+(II|I)\\s+(${NAMA_BULAN})\\s+(\\d{4})`, "i"));
  if (m) {
    const b = BULAN.indexOf(m[2].toLowerCase()) + 1, t = +m[3], satu = m[1].toUpperCase() === "I";
    return { awal: iso(t, b, satu ? 1 : 16), akhir: iso(t, b, satu ? 15 : akhirBulan(t, b)), teks: `Periode ${m[1].toUpperCase()} ${SINGKAT[b - 1]} ${t}` };
  }
  return null;
}

export function bacaResmi(b) {
  if (!/harga tbs/i.test(b.judul) || /swadaya|22 provinsi|apkasindo/i.test(b.judul)) return null;
  const cocok = PROVINSI.filter(p => p.pola.test(b.judul));
  if (cocok.length !== 1) return null;
  const p = cocok[0];
  const kalimat = b.teks.replace(/periode penjualan/gi, "penjualan");
  const per = periode(b.judul.replace(/periode penjualan/gi, "")) ;
  const rinci = kalimat.match(new RegExp(`(?:berlaku untuk|mulai|untuk) (?:periode\\s+)?(\\d{1,2}(?:\\s+(?:${NAMA_BULAN}))?\\s*(?:[–—-]|hingga|sampai)\\s*\\d{1,2}\\s+(?:${NAMA_BULAN})\\s+\\d{4})`, "i"));
  const dariRinci = rinci ? periode("periode " + rinci[1]) : null;
  const waktu = per && !/^Periode/.test(per.teks) ? per : dariRinci || per;
  if (!waktu) return null;
  if (Math.abs(selisihHari(waktu.akhir, b.tanggal)) > 45) return null;
  const harga10 = kalimat.match(/umur 10\s*[–—-]\s*20 tahun\s*:\s*Rp\.?\s?(\d\.\d{3},\d{2})/i) ||
    kalimat.match(/10\s*[–—-]\s*20 tahun(?:(?!Rp)[\s\S]){0,60}Rp\.?\s?(\d\.\d{3},\d{2})/i);
  if (!harga10) return null;
  const harga9 = kalimat.match(/umur 9 tahun\s*:\s*Rp\.?\s?(\d\.\d{3},\d{2})/i);
  const cpo = kalimat.match(/CPO\b[^%]{0,180}?Rp\.?\s?(\d{2}\.\d{3}(?:,\d{2})?)/);
  const k = kalimat.match(/(?:indeks|faktor) K\b[^%]{0,140}?(\d{2},\d{1,2})\s*(?:%|persen)/i);
  return {
    baris: {
      provinsi: p.nama, pulau: p.pulau, wilayah: "", jenis: p.jenis, periode: waktu.teks, tanggal_akhir: waktu.akhir,
      harga: angka(harga10[1]), harga_lalu: null, cpo: cpo ? angka(cpo[1]) : null, indeks_k: k ? angka(k[1]) : null, sumber: b.url
    },
    awal: waktu.awal,
    umur9: harga9 ? angka(harga9[1]) : null
  };
}

export function bacaRekap(b) {
  if (!/22 provinsi|apkasindo/i.test(b.judul)) return [];
  const per = periode(b.judul);
  if (!per) return [];
  const hasil = [];
  for (const m of b.teks.matchAll(/\d{1,2}\.\s+([A-Z][A-Za-z ]+?)\s+•?\s*Harga Mitra Plasma:\s*Rp\s?(\d\.\d{3})/g)) {
    const p = PROVINSI.find(x => x.nama.toLowerCase() === m[1].trim().toLowerCase());
    if (p) hasil.push({
      provinsi: p.nama, pulau: p.pulau, wilayah: "", jenis: p.jenis, periode: per.teks, tanggal_akhir: per.akhir,
      harga: angka(m[2]), harga_lalu: null, cpo: null, indeks_k: null, rekap: true, sumber: b.url
    });
  }
  return hasil;
}

export function bacaCpo(b) {
  if (!/KPBN/i.test(b.judul)) return null;
  const t = b.judul.match(/\((\d{1,2})[/-](\d{1,2})[/-](\d{4})\)/);
  if (!t) return null;
  const tanggal = iso(+t[3], +t[2], +t[1]);
  if (isNaN(Date.parse(tanggal)) || Math.abs(selisihHari(b.tanggal, tanggal)) > 10) return null;
  const awal = b.teks.slice(0, 420);
  const wd = awal.match(/penawaran\w*\s+tertinggi\s+Rp\.?\s?(\d{2}\.\d{3})/i);
  const deal = awal.match(/\(KPBN\)\s+ditetapkan\s+Rp\.?\s?(\d{2}\.\d{3})/i);
  const pakai = deal || (/withdraw/i.test(awal) ? wd : null);
  if (!pakai) return null;
  const lokasi = b.teks.match(/harga CPO (?:FOB|Franco|CIF) ([A-Z][a-z]+(?: [A-Z][a-z]+)?)/);
  const f = b.teks.match(/(?:kontrak acuan|berjangka CPO|CPO acuan)[\s\S]{0,320}?menjadi\s+(?:RM\s?)?(\d\.\d{3})(?:\s*ringgit|\s*\(US|\s+per)/i);
  const fcpo = f ? angka(f[1]) : null;
  return {
    tanggal, kpbn: angka(pakai[1]), kpbn_status: deal ? "deal" : "WD", kpbn_lokasi: lokasi ? lokasi[1] : "",
    fcpo: fcpo >= 2500 && fcpo <= 8000 ? fcpo : null, rotterdam: null, sumber: b.url, sumber_fcpo: ""
  };
}

export function bacaRotterdam(b) {
  if (!/KPBN/i.test(b.judul)) return null;
  const t = b.judul.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})\b/);
  if (!t) return null;
  const bulan = MONTH.findIndex(m => m.startsWith(t[1])) + 1;
  let tahun = +b.tanggal.slice(0, 4);
  if (bulan === 12 && b.tanggal.slice(5, 7) === "01") tahun--;
  const tabel = b.teks.match(/Contract Price[\s\S]{0,80}?\bCPO\s+[A-Z][a-z]+(?:[–-][A-Z][a-z]+)?\s+(\d,\d{3}(?:\.\d+)?)/);
  const judul = b.judul.match(/Rotterdam CPO (?:hits|at|rises to|falls to|reaches) US\$\s?(\d,\d{3})/i);
  const m = tabel || judul;
  const nilai = m ? parseFloat(m[1].replace(/,/g, "")) : null;
  if (!nilai || nilai < 600 || nilai > 2500) return null;
  return { tanggal: iso(tahun, bulan, +t[2]), rotterdam: nilai };
}

export function jenisBerita(b) {
  const j = b.judul;
  if (b.kategori.some(k => /^opini$/i.test(k))) return "";
  if (/harga (tbs|cpo)|agrinas|\bIPS\b|penghargaan|kongres|pelatihan|sekolah|personel|raih|karier/i.test(j)) return "";
  if (!/sawit|\bcpo\b|biodiesel|minyakita|\bispo\b|\beudr\b/i.test(j)) return "";
  if (/kemendag|kementan|pemerintah|dirjen|menteri|aturan|peraturan|wajib|pungutan|bea keluar|eudr|ispo|b50|biaya layanan|satgas/i.test(j)) return "Kebijakan";
  if (/petani|pekebun|koperasi|\bpsr\b|peremajaan|swadaya|plasma|spks/i.test(j)) return "Petani & Kemitraan";
  if (/ekspor|stok|bursa|harga referensi|biodiesel|permintaan|impor/i.test(j)) return "Pasar CPO";
  if (/produksi|teknologi|riset|penelitian|benih|hama|pupuk|inovasi|\bAI\b/i.test(j)) return "Industri & Riset";
  return "";
}

async function unduh(url) {
  let galat;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; RSSReader/1.0)", "Accept-Language": "id,en;q=0.8" }, signal: AbortSignal.timeout(30000) });
      if (r.ok) return await r.text();
      galat = new Error("status " + r.status);
    } catch (e) { galat = e; }
    await new Promise(s => setTimeout(s, 4000 * (i + 1)));
  }
  throw new Error(`${url}: ${galat.cause?.code || galat.message}`);
}

async function ambilSetara() {
  const muka = await unduh(SETARA + "/");
  const tautan = [...new Set([...muka.matchAll(/href="(\/artikel\/[^"]*harga-tbs[^"]*)"/gi)].map(m => m[1]))].slice(0, 8);
  const hasil = [];
  for (const t of tautan) {
    const url = SETARA + encodeURI(decodeURI(t));
    try {
      const html = await unduh(url);
      const teks = polos(html);
      const judul = polos((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]);
      const tgl = teks.match(new RegExp(`(\\d{1,2})\\s+(${NAMA_BULAN})\\s+(\\d{4})\\s+Author`, "i"));
      if (!judul || !tgl) { console.log("Dilewati, format halaman berbeda:", url); continue; }
      hasil.push({ judul, url, tanggal: iso(+tgl[3], BULAN.indexOf(tgl[2].toLowerCase()) + 1, +tgl[1]), kategori: [], teks, media: "Sawit Setara" });
    } catch (e) { console.log("Dilewati:", e.message); }
  }
  return hasil;
}

async function foto(url) {
  try {
    const h = await unduh(url);
    const m = h.match(/<meta[^>]+property="og:image"[^>]+content="(https:\/\/[^"]+)"/i) || h.match(/<meta[^>]+content="(https:\/\/[^"]+)"[^>]+property="og:image"/i);
    return m ? polos(m[1]) : "";
  } catch { return ""; }
}

function bacaBerkas(nama, ekspresi) {
  const jalur = join(AKAR, nama);
  if (!existsSync(jalur)) return null;
  const ruang = { window: {} };
  vm.createContext(ruang);
  return vm.runInContext(readFileSync(jalur, "utf8") + "\n;" + ekspresi, ruang);
}

const kunciResmi = r => [r.provinsi, r.wilayah || "", String(r.jenis || "").toLowerCase(), r.tanggal_akhir].join("|");
const sebelum = (rows, r) => rows.filter(x => x.provinsi === r.provinsi && !(x.wilayah || "") && x.tanggal_akhir < r.tanggal_akhir)
  .sort((a, b) => a.tanggal_akhir < b.tanggal_akhir ? 1 : -1)[0];

export function sawitUmum(b) {
  if (!/\bsawit\b|\bCPO\b|\bTBS\b|biodiesel|\bB50\b/i.test(b.judul) || /^\s*(video|foto|potret)\b|harga tbs|tewas|tersangka|korupsi|dicuri|pencuri|penghargaan|promo/i.test(b.judul)) return "";
  return jenisBerita(b) || (/petani|pekebun|koperasi|plasma/i.test(b.judul) ? "Petani & Kemitraan" : /ekspor|impor|harga|bursa/i.test(b.judul) ? "Pasar CPO" : "Industri & Riset");
}

export function susun({ infosawit, setara, palmoil, umum = [], bawaan, lama }) {
  const catat = [];
  const salin = rows => rows.map(r => ({ ...r }));
  const resmi = salin(lama.resmi), cpo = salin(lama.cpo), tren = salin(lama.tren), berita = salin(lama.berita);
  const semuaResmi = () => [...bawaan.resmi, ...resmi];
  const beritaHarga = [];

  const temuan = [...infosawit, ...setara].map(b => ({ b, h: bacaResmi(b) })).filter(x => x.h)
    .sort((x, y) => x.h.baris.tanggal_akhir < y.h.baris.tanggal_akhir ? -1 : 1);
  for (const { b, h } of temuan) {
    const r = h.baris;
    const usang = resmi.findIndex(x => x.provinsi === r.provinsi && x.sumber === r.sumber && kunciResmi(x) !== kunciResmi(r));
    if (usang >= 0) { catat.push(`Periode dikoreksi sumber: ${r.provinsi} ${resmi[usang].periode} menjadi ${r.periode}`); resmi.splice(usang, 1); }
    const kembar = semuaResmi().find(x => kunciResmi(x) === kunciResmi(r));
    if (!kembar || kembar.rekap) {
      const acuan = sebelum(semuaResmi(), r);
      if (acuan && Math.abs(r.harga / acuan.harga - 1) > 0.15) { catat.push(`Ditolak, selisih terlalu besar: ${r.provinsi} ${r.periode} ${r.harga}`); continue; }
      if (r.harga < 1500 || r.harga > 7000) { catat.push(`Ditolak, di luar batas: ${r.provinsi} ${r.harga}`); continue; }
      if (acuan && acuan.tanggal_akhir < h.awal && selisihHari(r.tanggal_akhir, acuan.tanggal_akhir) <= 35) r.harga_lalu = acuan.harga;
      const i = resmi.findIndex(x => kunciResmi(x) === kunciResmi(r));
      if (i >= 0) resmi[i] = r; else resmi.push(r);
      catat.push(`Harga resmi: ${r.provinsi} ${r.periode} Rp${rupiah(r.harga)}`);
    }
    const minggu = tren.find(x => x.tanggal === h.awal && x.sumber === r.sumber);
    if (minggu && minggu.akhir !== r.tanggal_akhir) { minggu.periode = r.periode; minggu.akhir = r.tanggal_akhir; catat.push(`Tren Riau: ${r.periode}`); }
    if (r.provinsi === "Riau" && h.umur9 && r.cpo && ![...bawaan.tren, ...tren].some(x => x.tanggal === h.awal)) {
      tren.push({ tanggal: h.awal, akhir: r.tanggal_akhir, periode: r.periode, tbs_10_20: r.harga, tbs_9: h.umur9, cpo: r.cpo, sumber: r.sumber });
      catat.push(`Tren Riau: ${r.periode}`);
    }
    const terpakai = semuaResmi().find(x => kunciResmi(x) === kunciResmi(r));
    beritaHarga.push({ b, r: terpakai });
  }

  for (const r of setara.flatMap(bacaRekap)) {
    const milik = semuaResmi().filter(x => x.provinsi === r.provinsi && !(x.wilayah || ""));
    if (milik.some(x => x.tanggal_akhir === r.tanggal_akhir)) continue;
    if (milik.some(x => !x.rekap && selisihHari(r.tanggal_akhir, x.tanggal_akhir) < 14)) continue;
    const acuan = sebelum(milik, r);
    if (acuan && Math.abs(r.harga / acuan.harga - 1) > 0.15) { catat.push(`Ditolak, selisih terlalu besar: ${r.provinsi} ${r.harga}`); continue; }
    if (acuan && selisihHari(r.tanggal_akhir, acuan.tanggal_akhir) <= 35) r.harga_lalu = acuan.harga;
    resmi.push(r);
    catat.push(`Rekap: ${r.provinsi} ${r.periode} Rp${rupiah(r.harga)}`);
  }

  const rotterdam = palmoil.map(bacaRotterdam).filter(Boolean);
  const beritaCpo = [];
  const harian = infosawit.map(b => ({ b, r: bacaCpo(b) })).filter(x => x.r).sort((x, y) => x.r.tanggal < y.r.tanggal ? -1 : 1);
  for (const { b, r } of harian) {
    const semua = [...bawaan.cpo, ...cpo];
    const ada = semua.find(x => x.tanggal === r.tanggal);
    const acuan = semua.filter(x => x.kpbn && x.tanggal < r.tanggal).sort((x, y) => x.tanggal < y.tanggal ? 1 : -1)[0];
    if (!ada) {
      if (acuan && Math.abs(r.kpbn / acuan.kpbn - 1) > 0.15) { catat.push(`Ditolak, selisih CPO terlalu besar: ${r.tanggal} ${r.kpbn}`); continue; }
      cpo.push(r);
      catat.push(`CPO KPBN: ${r.tanggal} Rp${rupiah(r.kpbn)} ${r.kpbn_status}`);
    }
    beritaCpo.push({ b, r: ada || r, acuan });
  }
  for (const x of rotterdam) {
    const r = cpo.find(c => c.tanggal === x.tanggal);
    if (r && !r.rotterdam) { r.rotterdam = x.rotterdam; catat.push(`Rotterdam: ${x.tanggal} US$${x.rotterdam}`); }
  }

  const sudah = new Set([...bawaan.berita, ...berita].map(x => alamat(x.url)));
  const baru = [];
  const tambah = x => {
    const ada = berita.find(y => alamat(y.url) === alamat(x.url));
    if (ada && ada.judul !== x.judul) { Object.assign(ada, x); catat.push(`Berita dikoreksi sumber: ${x.judul}`); }
    if (x.tanggal >= MULAI_BERITA && !sudah.has(alamat(x.url))) { sudah.add(alamat(x.url)); baru.push(x); }
  };

  for (const { b, r } of beritaHarga) {
    const teksHarga = rupiah(r.harga);
    if ([...bawaan.berita, ...berita, ...baru].some(x => x.kategori === "Harga TBS" && x.wilayah === r.provinsi && String(x.ringkasan).includes(teksHarga) && alamat(x.url) !== alamat(b.url))) continue;
    const beda = r.harga_lalu ? r.harga - r.harga_lalu : 0;
    const arah = beda > 0 ? "naik" : "turun", arahEn = beda > 0 ? "up" : "down";
    const acuan = [r.cpo ? `harga CPO Rp${rupiah(r.cpo)} per kg` : "", r.indeks_k ? `indeks K ${rupiah(r.indeks_k)}%` : ""].filter(Boolean).join(" dan ");
    const acuanEn = [r.cpo ? `a CPO price of Rp${rupiahEn(r.cpo)} per kg` : "", r.indeks_k ? `a K index of ${rupiahEn(r.indeks_k)}%` : ""].filter(Boolean).join(" and ");
    const akhirEn = tanggalEn(r.tanggal_akhir);
    tambah({
      judul: b.judul,
      ringkasan: `Harga TBS ${r.jenis} ${r.provinsi} umur 10–20 tahun untuk ${r.periode.replace(/^Periode/, "periode")} ditetapkan Rp${teksHarga} per kg` +
        (beda ? `, ${arah} Rp${rupiah(Math.abs(Math.round(beda * 100) / 100))} dari periode sebelumnya` : "") + (acuan ? `\nPenetapan memakai ${acuan}` : ""),
      tanggal: b.tanggal, kategori: "Harga TBS", wilayah: r.provinsi, sumber: b.media || "InfoSAWIT", url: b.url, bahasa: "id",
      judul_en: `${r.provinsi} official FFB price set at Rp${rupiahEn(r.harga)}/kg for the period ending ${akhirEn}`,
      ringkasan_en: `The official price for palms aged 10–20 years in ${r.provinsi} is Rp${rupiahEn(r.harga)} per kg` +
        (beda ? `, ${arahEn} Rp${rupiahEn(Math.abs(Math.round(beda * 100) / 100))} from the previous period` : "") + (acuanEn ? `\nIt is based on ${acuanEn}` : "")
    });
  }

  for (const { b, r, acuan } of beritaCpo) {
    if (!r.kpbn) continue;
    const beda = acuan ? r.kpbn - acuan.kpbn : 0;
    const wd = r.kpbn_status === "WD";
    tambah({
      judul: b.judul,
      ringkasan: (wd ? `Tender KPBN Inacom ${tanggalId(r.tanggal)} berakhir tanpa transaksi, dengan penawaran tertinggi Rp${rupiah(r.kpbn)} per kg` : `Tender KPBN Inacom ${tanggalId(r.tanggal)} ditutup di Rp${rupiah(r.kpbn)} per kg`) +
        (r.kpbn_lokasi ? ` di ${r.kpbn_lokasi}` : "") + (beda ? `, ${beda > 0 ? "naik" : "turun"} Rp${rupiah(Math.abs(beda))} dari catatan ${tanggalId(acuan.tanggal)}` : ""),
      tanggal: b.tanggal, kategori: "Pasar CPO", wilayah: "Indonesia", sumber: "InfoSAWIT", url: b.url, bahasa: "id",
      judul_en: `KPBN CPO tender on ${tanggalEn(r.tanggal)}: ${wd ? "withdrawn, highest bid" : "closed at"} Rp${rupiahEn(r.kpbn)}/kg`,
      ringkasan_en: (wd ? `The KPBN Inacom tender ended without a deal, with a highest bid of Rp${rupiahEn(r.kpbn)} per kg` : `The KPBN Inacom tender closed at Rp${rupiahEn(r.kpbn)} per kg`) +
        (r.kpbn_lokasi ? ` in ${r.kpbn_lokasi}` : "") + (beda ? `, ${beda > 0 ? "up" : "down"} Rp${rupiahEn(Math.abs(beda))} from ${tanggalEn(acuan.tanggal)}` : "")
    });
  }

  const jumlah = {};
  const jumlahUmum = {};
  const namaUmum = MEDIA_UMUM.map(m => m[0]);
  for (const x of berita) if (namaUmum.includes(x.sumber)) jumlahUmum[x.tanggal] = (jumlahUmum[x.tanggal] || 0) + 1;
  for (const b of umum) {
    const kategori = sawitUmum(b);
    if (!kategori || (jumlahUmum[b.tanggal] || 0) >= UMUM_PER_HARI || b.tanggal < MULAI_BERITA || sudah.has(alamat(b.url))) continue;
    jumlahUmum[b.tanggal] = (jumlahUmum[b.tanggal] || 0) + 1;
    tambah({ judul: b.judul, ringkasan: "", tanggal: b.tanggal, kategori, wilayah: "", sumber: b.media, url: b.url, bahasa: "id" });
  }
  for (const x of berita) if (!x.ringkasan && !namaUmum.includes(x.sumber)) jumlah[x.tanggal] = (jumlah[x.tanggal] || 0) + 1;
  for (const b of infosawit) {
    const kategori = jenisBerita(b);
    if (!kategori || (jumlah[b.tanggal] || 0) >= UMUM_PER_HARI || b.tanggal < MULAI_BERITA || sudah.has(alamat(b.url))) continue;
    jumlah[b.tanggal] = (jumlah[b.tanggal] || 0) + 1;
    tambah({ judul: b.judul, ringkasan: "", tanggal: b.tanggal, kategori, wilayah: "", sumber: "InfoSAWIT", url: b.url, bahasa: "id" });
  }
  baru.forEach(x => catat.push(`Berita: ${x.judul}`));

  const urut = k => (a, b) => a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0;
  return {
    data: {
      cpo: cpo.sort(urut("tanggal")),
      resmi: resmi.sort((a, b) => urut("tanggal_akhir")(a, b) || urut("provinsi")(a, b)),
      tren: tren.sort(urut("tanggal")),
      berita: [...berita, ...baru].sort((a, b) => urut("tanggal")(b, a)).slice(0, BATAS_BERITA)
    },
    baru, catat
  };
}

export function tulis(data) {
  const daftar = rows => rows.length ? "[\n" + rows.map(r => "  " + JSON.stringify(r)).join(",\n") + "\n ]" : "[]";
  return `window.DATA_OTOMATIS={
 cpo:${daftar(data.cpo)},
 resmi:${daftar(data.resmi)},
 tren:${daftar(data.tren)},
 berita:${daftar(data.berita)}
};
(function(){
  var D=window.DATA_OTOMATIS;
  function alamat(u){return String(u||"").replace(/^https?:\\/\\/(www\\.)?/i,"").replace(/\\/+$/,"").toLowerCase();}
  function kunciResmi(r){return [r.provinsi,r.wilayah||"",String(r.jenis||"").toLowerCase(),r.tanggal_akhir].join("|");}
  function gabung(asal,baru,kunci){
    var ada={};
    asal.forEach(function(r,i){ada[kunci(r)]=i;});
    baru.forEach(function(r){
      var k=kunci(r);
      if(!(k in ada)){ada[k]=asal.length;asal.push(r);}
      else if(asal[ada[k]].rekap&&!r.rekap)asal[ada[k]]=r;
    });
  }
  function urut(asal,k){asal.sort(function(a,b){return a[k]<b[k]?-1:a[k]>b[k]?1:0;});}
  function hari(r){return String(r.tanggal);}
  if(typeof CPO_HARIAN!=="undefined"){gabung(CPO_HARIAN,D.cpo,hari);urut(CPO_HARIAN,"tanggal");}
  if(typeof TREN_RIAU!=="undefined"){gabung(TREN_RIAU,D.tren,hari);urut(TREN_RIAU,"tanggal");}
  if(typeof HARGA_RESMI_RIWAYAT!=="undefined"){
    gabung(HARGA_RESMI_RIWAYAT,D.resmi,kunciResmi);
    if(typeof HARGA_RESMI!=="undefined"){
      var m={};
      HARGA_RESMI_RIWAYAT.forEach(function(r){
        if(!r||!r.provinsi||!r.harga)return;
        var k=[r.provinsi,r.wilayah||"",String(r.jenis||"").toLowerCase()].join("|");
        if(!m[k]||String(r.tanggal_akhir)>String(m[k].tanggal_akhir))m[k]=r;
      });
      HARGA_RESMI.length=0;
      Object.keys(m).forEach(function(k){HARGA_RESMI.push(m[k]);});
    }
  }
  if(typeof BERITA!=="undefined"){
    gabung(BERITA,D.berita,function(b){return alamat(b.url);});
    var akhir=BERITA.reduce(function(t,b){return b.tanggal>t?b.tanggal:t;},"");
    BERITA.forEach(function(b){if(b.sorotan&&Date.parse(akhir)-Date.parse(b.tanggal)>5*864e5)b.sorotan=false;});
  }
})();
`;
}

export function bacaBawaan() {
  return {
    cpo: bacaBerkas("cpo-data.js", "CPO_HARIAN"),
    resmi: bacaBerkas("harga-resmi-data.js", "HARGA_RESMI_RIWAYAT"),
    tren: bacaBerkas("tren-data.js", "TREN_RIAU"),
    berita: bacaBerkas("berita-data.js", "BERITA")
  };
}

async function utama() {
  const lama = bacaBerkas("data-otomatis.js", "window.DATA_OTOMATIS") || { cpo: [], resmi: [], tren: [], berita: [] };
  const umum = (await Promise.all(MEDIA_UMUM.map(([nama, url]) => unduh(url).then(bacaFeed)
    .then(rows => { console.log(`${nama}: ${rows.length} artikel`); return rows.map(x => ({ ...x, media: nama })); })
    .catch(e => { console.log(`${nama} gagal: ${e.message}`); return []; })))).flat();
  const [a, b, c] = await Promise.allSettled([unduh(INFOSAWIT).then(bacaFeed), ambilSetara(), unduh(PALMOIL).then(bacaFeed)]);
  const isi = (h, nama) => { if (h.status === "fulfilled") { console.log(`${nama}: ${h.value.length} artikel`); return h.value; } console.log(`${nama} gagal: ${h.reason.message}`); return []; };
  const hasil = susun({ infosawit: isi(a, "InfoSAWIT"), setara: isi(b, "Sawit Setara"), palmoil: isi(c, "Palm Oil Magazine"), umum, bawaan: bacaBawaan(), lama });
  for (const x of hasil.baru) { const f = await foto(x.url); if (f) x.foto = f; }
  hasil.catat.forEach(x => console.log(x));
  if (hasil.catat.length || !existsSync(BERKAS)) writeFileSync(BERKAS, tulis(hasil.data));
  const terakhir = hasil.data.berita[0]?.tanggal || MULAI_BERITA;
  if ((a.status === "rejected" || !a.value.length) && Date.now() - Date.parse(terakhir) > 3 * 864e5) process.exitCode = 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await utama();
