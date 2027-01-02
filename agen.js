(function(){
  'use strict';
  var URL_AGEN="https://script.google.com/macros/s/AKfycbzNL20K0R3iKf6UYmIPCVKulugL_beQUhEoQw4-JiA-t41ZWLN9sjGUqwdC9BNtxaSt0A/exec",UTAMA="gemini-3.5-flash-lite";
  var ALAMAT=window.GK_AGEN_URL||URL_AGEN;
  if(!ALAMAT||!window.fetch||!window.Promise||document.getElementById('agen'))return;

  var EN=function(){return document.documentElement.lang==='en'||(function(){try{return localStorage.getItem('gk_lang')==='en';}catch(e){return false;}})();};
  var t=function(id,en){return EN()?en:id;};
  var IKON={
    cek:'<path d="M4 12.5l5 5L20 6.5"/>',bawah:'<path d="M5 9l7 7 7-7"/>',
    salin:'<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15a2 2 0 0 1-1-1.700V6a2 2 0 0 1 2-2h7.300A2 2 0 0 1 15 5"/>',
    ulang:'<path d="M3 12a9 9 0 1 0 3-6.700L3 8M3 3v5h5"/>',
    suka:'<path d="M7 10.500v10M7 20.500H4.500a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1H7l4-7.500c1.700 0 2.800 1.300 2.500 3l-.6 3h5.600a2 2 0 0 1 2 2.400l-1.300 6.500a2 2 0 0 1-2 1.600H7"/>',
    kirim:'<path d="M12 19V5M6 11l6-6 6 6"/>',henti:'<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>',
    mik:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'
  };
  IKON.tutup='<path d="M6 6l12 12M18 6L6 18"/>';
  IKON.baru='<path d="M12 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-5"/><path d="M18.400 3.600a1.700 1.700 0 0 1 2.400 2.400L13 13.800l-3 .8.8-3z"/>';
  IKON.suara='<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>';
  IKON.kanan='<path d="M5 12h14M13 6l6 6-6 6"/>';
  IKON.kiri='<path d="M19 12H5M11 6l-6 6 6 6"/>';
  IKON.buka='<path d="M7 17L17 7M8 7h9v9"/>';
  IKON.tulis='<path d="M4 20l1-4.500L16.500 4a2 2 0 0 1 3 3L8 18.500z"/>';
  IKON.tidak='<g transform="rotate(180 12 12)">'+IKON.suka+'</g>';
  var HAL={
    'proposal-jalan-kebun':["Usulan jalan kebun", "Road proposals"],
    'kantor-desa':["Peran kantor desa", "Village office guide"],
    'sertifikat-tanah':["Sertifikat tanah", "Land certificates"],
    'patok-tanah':["Patok batas tanah", "Boundary markers"],
    'barcode-pohon':["Barcode pohon sawit", "Palm barcodes"],
    'pruning-gulma':["Pruning dan gulma", "Pruning and weeds"],
    'hama-sawit':["Hama sawit", "Pest guide"],
    'pupuk-sawit':["Jenis pupuk sawit", "Fertiliser guide"],
    'rawan-pencurian':["Wilayah rawan pencurian", "Theft-prone areas"],
    'alat-keamanan-kebun':["Peralatan pengaman kebun", "Farm security equipment"],
    'ramp-pengepul':["Ramp dan pengepul", "Ramps and collectors"],
    'upah-panen':["Upah pemanen", "Harvester wages"],
    'panen-gambut':["Panen di lahan gambut", "Peat harvest guide"],
    'teknik-panen':["Teknik panen sawit", "Harvesting guide"],
    'musim-panen':["Musim panen dan trek", "Harvest seasons"],
    'sejarah-sawit':["Sejarah sawit", "Oil palm history"],
    'index':['Harga jual TBS','TBS selling prices'],'harga-resmi':['Harga TBS resmi','Official FFB prices'],'cpo':['Harga CPO global','Global CPO prices'],
    'tren':['Tren pasar','Market trends'],'berita':['Berita sawit','Palm oil news'],'kalkulator':['Kalkulator panen','Harvest calculator'],
    'kemitraan':['Kemitraan pabrik','Mill partnerships'],'rawat-kebun':['Cara merawat kebun','Farm care guide'],'mapping-kebun':['Teknik mapping kebun','Farm mapping guide'],'ninja-sawit':['Cegah ninja sawit','Fruit theft guide'],'jual-tbs':['Cara jual TBS','Selling guide'],
    'mengenal-sawit':['Mengenal sawit','Palm oil basics'],'bantuan':['Kontak dan konsultasi','Contact and consultation']
  };

  function el(tag,kelas,teks){var e=document.createElement(tag);if(kelas)e.className=kelas;if(teks!=null)e.textContent=teks;return e;}
  function ikon(n){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML=IKON[n];return s;}
  function tombolIkon(n,label,fn,kelas){var b=el('button',kelas);b.type='button';b.setAttribute('aria-label',label);b.title=label;b.appendChild(ikon(n));b.addEventListener('click',fn);return b;}
  function tombol(teks,kelas,fn){var b=el('button',kelas,teks);b.type='button';b.addEventListener('click',fn);return b;}

  var bola=(function(){
    var kanvas=document.createElement('canvas'),gl=null,u={},pakai=[],jalan=false,mulai=performance.now(),akhir=0;
    kanvas.width=kanvas.height=432;
    var FS='precision highp float;uniform float w;uniform float g;varying vec2 p;'+
      'float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}'+
      'float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
      'float b(vec2 a){return n(a)*.55+n(a*2.1+3.7)*.3+n(a*4.3+9.1)*.15;}'+
      'void main(){float r=length(p);vec2 q=p*(1.+.18*r*r);'+
      'float k=(b(q*1.25+vec2(w*.2,-w*.12))-.5)*(.62+g*.75)+(b(q*3.1+vec2(-w*.26,w*.18))-.5)*(.2+g*.28);'+
      'float d=q.y*.86+q.x*.55+.05*sin(w*.5)+k*.85;'+
      'float c=b(q*1.5+vec2(5.+w*.1,w*.16));'+
      'vec3 biru=mix(vec3(.38,.63,.88),vec3(.71,.86,.97),smoothstep(.25,.75,c));'+
      'vec3 hijau=mix(vec3(.12,.36,.24),vec3(.29,.60,.42),smoothstep(.2,.8,c+q.y*.15));'+
      'vec3 krem=vec3(.95,.94,.84);'+
      'vec3 o=mix(hijau,biru,smoothstep(-.09,.11,d));'+
      'o=mix(o,krem,exp(-pow(abs(d)/(.06+.09*c),2.))*.9);'+
      'o=mix(o,vec3(.62,.72,.62),smoothstep(.72,1.,r)*.42);'+
      'o*=1.-.16*smoothstep(.5,1.,r)*smoothstep(.35,-.6,p.y);'+
      'float a=1.-smoothstep(.975,.995,r);gl_FragColor=vec4(o*a,a);}';
    try{
      gl=kanvas.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true});
      if(gl){
        var pr=gl.createProgram();
        [[gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 p;void main(){p=a;gl_Position=vec4(a,0,1);}'],[gl.FRAGMENT_SHADER,FS]].forEach(function(x){
          var s=gl.createShader(x[0]);gl.shaderSource(s,x[1]);gl.compileShader(s);gl.attachShader(pr,s);});
        gl.linkProgram(pr);
        if(!gl.getProgramParameter(pr,gl.LINK_STATUS))gl=null;
        else{
          gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
          gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
          var a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
          u.w=gl.getUniformLocation(pr,'w');u.g=gl.getUniformLocation(pr,'g');
        }
      }
    }catch(e){gl=null;}
    function gambar(o,w){
      var c=o.c.getContext('2d'),s=o.c.width;c.clearRect(0,0,s,s);
      if(gl&&!gl.isContextLost()){gl.viewport(0,0,s,s);gl.uniform1f(u.w,w);gl.uniform1f(u.g,o.g);gl.drawArrays(gl.TRIANGLES,0,3);c.drawImage(kanvas,0,432-s,s,s,0,0,s,s);return;}
      var m=Math.sin(w*.6)*.5,gr=c.createLinearGradient(s*(.5+.5*Math.sin(.5+m)),s*(.5-.5*Math.cos(.5+m)),s*(.5-.5*Math.sin(.5+m)),s*(.5+.5*Math.cos(.5+m)));gr.addColorStop(0,'#8FBCE9');gr.addColorStop(.44,'#B5D8F5');gr.addColorStop(.52,'#F2F0D8');gr.addColorStop(.6,'#4A996B');gr.addColorStop(1,'#1F5C3E');
      c.fillStyle=gr;c.beginPath();c.arc(s/2,s/2,s/2-1,0,7);c.fill();
    }
    function putar(k){
      pakai=pakai.filter(function(o){return !o.lepas;});
      var hidup=pakai.filter(function(o){return o.gerak&&o.c.isConnected&&o.c.offsetWidth;});
      if(!hidup.length||document.hidden){jalan=false;return;}
      if(k-akhir>26){akhir=k;hidup.forEach(function(o){o.g+=((o.tuju||0)-o.g)*.08;gambar(o,(k-mulai)/1000+o.beda);});}
      requestAnimationFrame(putar);
    }
    function bangun(){if(!jalan){jalan=true;requestAnimationFrame(putar);}}
    document.addEventListener('visibilitychange',bangun);addEventListener('pageshow',bangun);
    return function(ukuran,gerak){
      var c=document.createElement('canvas');c.width=c.height=Math.round(ukuran*Math.min(2,devicePixelRatio||1));c.setAttribute('aria-hidden','true');
      var o={c:c,g:0,tuju:0,gerak:gerak,beda:7.3,set:function(b){o.gerak=b;bangun();},mulai:bangun};
      gambar(o,o.beda);pakai.push(o);return o;
    };
  })();

  var muatData=null;
  function ambilTeks(f){return fetch(f,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(f);return r.text();});}
  function data(){
    if(!muatData){
      muatData=Promise.all(['harga-resmi-data.js','cpo-data.js','tren-data.js','berita-data.js','data-otomatis.js'].map(ambilTeks)).then(function(s){
        return new Function(s.join('\n;\n')+'\n;return{resmi:HARGA_RESMI,riwayat:HARGA_RESMI_RIWAYAT,cpo:CPO_HARIAN,berita:BERITA,tren:TREN_RIAU};')();
      });
      muatData.catch(function(){muatData=null;});
    }
    return muatData;
  }
  var simpanan={};
  function dataLain(f,nama){return simpanan[f]||(simpanan[f]=ambilTeks(f).then(function(s){return new Function(s+'\n;return '+nama+';')();}).catch(function(e){delete simpanan[f];throw e;}));}
  function rapi(s){return String(s||'').toLowerCase().replace(/provinsi|kabupaten|kota|\bkab\b/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
  var SINGKAT={sumut:'sumatera utara',sumbar:'sumatera barat',sumsel:'sumatera selatan',kalbar:'kalimantan barat',kalteng:'kalimantan tengah',kalsel:'kalimantan selatan',kaltim:'kalimantan timur',kaltara:'kalimantan utara',babel:'bangka belitung',kepri:'kepulauan riau',jabar:'jawa barat',sulbar:'sulawesi barat',sulsel:'sulawesi selatan',sulteng:'sulawesi tengah',sultra:'sulawesi tenggara'};
  function prov(s){s=rapi(s);return SINGKAT[s]||s;}
  function cocok(a,b){a=prov(a);b=prov(b);return a===b||(b!=='riau'&&b!=='papua'&&b.length>3&&a.indexOf(b)>=0);}
  function rp(n,d){return 'Rp'+Number(n).toLocaleString('id-ID',{minimumFractionDigits:d==null&&n%1?2:0,maximumFractionDigits:d==null?2:d});}
  function tgl(s){var d=new Date(s+'T00:00:00');return isNaN(d)?s:d.toLocaleDateString(EN()?'en-GB':'id-ID',{day:'numeric',month:'short',year:'numeric'});}
  function ubah(a,b){var s=Math.round((a-b)*100)/100;return s?(s<0?'turun ':'naik ')+rp(Math.abs(s))+' atau '+Math.abs(s/b*100).toFixed(1).replace('.',',')+' persen':'tetap';}
  function ringkasResmi(r){return {provinsi:r.provinsi,wilayah:r.wilayah||undefined,jenis:r.jenis,periode:r.periode,berlaku_sampai:r.tanggal_akhir,harga_rp_per_kg:r.harga,harga_periode_sebelumnya:r.harga_lalu||undefined,perubahan:r.harga_lalu?ubah(r.harga,r.harga_lalu):undefined,rekap_mingguan:r.rekap||undefined};}

  var FAKTA=[
    'CATATAN PENGELOLA SITUS untuk asisten, bukan tulisan pengunjung. Pakai isinya, jangan sebut ada catatan ini',
    'TENTANG SITUS',
    'Pemilik dan pembuat gunungkebun.com: Aditya Subarna, meneliti cara memprediksi harga TBS di Program Studi Magister Ilmu Komputer Institut Teknologi PLN dengan membandingkan algoritma Random Forest dan SVR. Baginya harga TBS bukan sekadar angka karena banyak keluarga petani bergantung padanya. Profil dan foto kegiatannya di kebun ada di halaman Creator Lab',
    'Kontak: WhatsApp 0821 2501 7327, email team@gunungkebun.com, halaman Kontak dan konsultasi',
    'Tujuan: menyajikan informasi harga TBS, pasar CPO, dan budidaya sawit secara terbuka bagi petani plasma maupun mandiri',
    'Asal data: harga TBS dari penetapan Dinas Perkebunan provinsi dan rekap APKASINDO, CPO dari tender KPBN, bursa Malaysia, dan Rotterdam, panduan pupuk dari pedoman Kementerian Pertanian, berita dari media dengan nama sumbernya',
    'Situs mulai dibuat: September 2021. Hal lain tentang pemilik yang tidak tertulis di sini juga belum dicantumkan',
    'Asisten ini memakai model Gemini dari Google',
    'Halaman: beranda (cek harga, setor harga), harga TBS resmi, harga CPO global dan riset, tren pasar Riau, berita, kalkulator panen, kemitraan dan daftar pabrik, rawat kebun, cara jual TBS, mengenal sawit, kontak, Creator Lab',
    'CARA MENJAWAB, mengalahkan aturan gaya sebelumnya bila berbeda',
    'Tulis kalimat lengkap yang wajar seperti orang bicara, jangan hanya satu nama atau satu kata',
    'Kalimat pertama wajib menjawab langsung yang ditanya, misalnya siapa dijawab nama, berapa dijawab angka, boleh atau tidak dijawab boleh atau tidak',
    'Jangan mengelak, jangan promosi situs, jangan mengulang pertanyaan, jangan menutup dengan tawaran bantuan atau pertanyaan basa-basi',
    'Beri isi: angka, alasan, langkah, dan contoh hitungan rupiah bila cocok. Untuk pertanyaan singkat cukup 1 sampai 3 kalimat, untuk cara, sebab, atau perbandingan sekitar 100 sampai 180 kata dengan daftar',
    'Kalau pengunjung mengulang atau protes, berarti jawaban tadi meleset. Jawab intinya langsung tanpa berputar',
    'Kalau faktanya tidak ada di catatan, alat, atau obrolan, katakan terus terang datanya belum ada, sebut apa yang ada, jangan menebak sifat atau sejarah situs',
    'Dosis pupuk pohon umur 3 tahun ke atas wajib diambil dari baris DOSIS POHON DEWASA, yaitu kebutuhan SETAHUN. Tabel umur bulan hanya untuk tanaman di bawah 3 tahun. Sebut kg per pohon setahun, total setahun untuk jumlah pohonnya, lalu bagi 2 atau 3 kali memupuk',
    'Isi PANDUAN SITUS bila ada di bawah sudah dibaca, pakai langsung tanpa memanggil baca_panduan untuk halaman yang sama',
    'Soal budidaya, hama, tanah, dan jual beli yang tidak ada di panduan boleh dijawab dari pengetahuan umum yang mapan, awali dengan Secara umum. Harga, berita, nama perusahaan, dan aturan hukum tetap hanya dari data',
    'HITUNGAN: jangan menghitung sendiri di kepala. Tulis setiap hasil hitungan sebagai [[nama = rumus | satuan]], nanti sistem yang mengisi angkanya. Contoh: Berat dibayar [[berat = 2000 * (1 - 5%) | kg]], hasil jual [[jual = berat * 3763.5 | rp]]. Nama dipakai lagi di rumus berikutnya, angka ditulis polos tanpa titik ribuan dengan titik untuk desimal, satuan uang selalu rp. Jangan menulis ulang rumusnya di luar tanda itu dan jangan memakai nama yang belum dibuat. Tanda ini boleh dipakai di dalam tabel',
    'Kalau pengunjung menyebut angkanya sendiri, misalnya harga, hasil panen, atau potongan, bandingkan dengan data dan sebut selisihnya dalam rupiah atau kg dan persen lewat rumus, lalu nilai wajar atau tidak',
    'Angka dari ingatan tanpa sumber jangan disajikan sebagai fakta. Kalau tidak ada di data atau fakta terverifikasi, bilang belum ada angkanya dan sebut di mana mencarinya. Harga dari pertanyaan umum tanpa provinsi pakai rata-rata semua provinsi',
    'Sebab naik turunnya harga hanya dari angka harga CPO penetapan dan indeks K di kalimat Dibanding sekitar, atau dari berita yang dilampirkan. Kalau keduanya tidak ada untuk provinsi itu, tulis sebabnya tidak tercatat di data situs, jangan menebak permintaan, ekspor, musim, atau lelang',
    'Besar naik atau turun harga disalin persis dari kata naik atau turun di data, jangan pernah mengurangkan sendiri. Untuk angka harga TBS tulis harga-resmi di baris SUMBER',
    'Perbandingan harga antarwaktu ambil dari kalimat Dibanding sekitar di RIWAYAT, tulis periodenya persis',
    'Daftar nama seperti pabrik atau kelompok ditulis satu nama satu baris. Jangan menulis kata rumus, sistem, atau alat kepada pengunjung',
    'Pertanyaan tentang situs, pemilik, dan kontak termasuk cakupan, jangan ditolak, dan jangan panggil usulkan_halaman untuk itu',
    'Tiga pilihan, sebab, atau langkah ke atas wajib ditulis sebagai daftar, satu baris satu butir diawali "- ", bukan Pertama Kedua Ketiga dalam satu paragraf. Selain itu tulis kalimat biasa tanpa daftar, dan jawaban utama selalu kalimat biasa di atas daftar',
    'Jangan pernah menulis kata catatan pengelola',
    'MENGAJAR: anggap pembaca petani yang mau paham, bukan hanya mau jawaban. Untuk pertanyaan arti, beda, sebab, atau cara, tulis urutan ini tanpa menyebut nama urutannya: inti dalam kata sehari-hari, alasan atau cara kerjanya, satu contoh dengan angka kebun atau rupiah, pengaruhnya ke hasil atau uang petani, lalu satu kesalahan yang sering terjadi bila memang ada',
    'Judul bagian dibuat khusus sesuai topiknya, misalnya Kenapa bunga betina berkurang. Jangan memakai judul umum seperti Inti Masalah, Alasan dan Cara Kerja, Contoh di Kebun, atau Kesalahan yang Sering Terjadi',
    'Istilah teknis dan singkatan dijelaskan sekali dalam kurung saat pertama muncul, misalnya rendemen (banyaknya minyak dibanding berat buah). Jangan menjelaskan TBS',
    'Kalau pengunjung ingin belajar dari nol, susun jalur belajar pendek berurutan yang tiap langkahnya berisi satu pengetahuan nyata, bukan hanya judul',
    'Contoh yang angkanya misalan wajib disebut misalan',
    'PENUTUP WAJIB, dua baris terakhir setelah jawaban selesai. Baris pertama: SUMBER: kode fakta yang benar-benar dipakai, dipisah koma, tambahkan nama halaman proposal-jalan-kebun, kantor-desa, sertifikat-tanah, patok-tanah, barcode-pohon, pruning-gulma, hama-sawit, pupuk-sawit, rawan-pencurian, alat-keamanan-kebun, ramp-pengepul, upah-panen, panen-gambut, teknik-panen, musim-panen, sejarah-sawit, rawat-kebun, mapping-kebun, ninja-sawit, jual-tbs, mengenal-sawit, harga-resmi, cpo, berita, atau kalkulator bila isinya dipakai, atau tulis tidak. Kode fakta ditulis lebih dulu daripada nama halaman. Baris kedua: LANJUT: dua pertanyaan lanjutan yang paling berguna untuk mendalami topik ini, ditulis seperti pengunjung yang bertanya, masing-masing paling panjang 60 huruf, dipisah tanda |, jangan mengulang yang sudah dijawab, dan pilih yang bisa dijawab dari data situs atau pengetahuan budidaya, bukan angka terkini yang tidak ada datanya. Di dalam jawaban jangan menulis kodenya'
  ].join('\n');
  var TOPIK=[
    ['proposal-jalan-kebun',/proposal|audiensi|musrenbang|usulan (?:warga|jalan)|jalan (?:kebun|rusak|produksi)|jembatan|infrastruktur|infrastructure|farm road/i],
    ['kantor-desa',/kantor desa|kepala desa|kades|perangkat desa|surat keterangan|bumdes|dana desa|village office|village head/i],
    ['sertifikat-tanah',/prona|ptsl|sertifi[kc]at tanah|\bshm\b|\bskt\b|\bsporadik\b|\bbpn\b|land certificate|land title/i],
    ['patok-tanah',/patok|batas tanah|tapal batas|sengketa batas|gemapatas|boundary marker|land boundary/i],
    ['barcode-pohon',/barcode|bar code|qr ?code|kode qr|label pohon|nomor pohon|sensus pohon|tree tag/i],
    ['pruning-gulma',/pruning|pangkas|tunas(?:an)?\b|songgo|gulma|rumput|herbisida|racun rumput|glifosat|paraquat|parakuat|prune|weed|herbicide/i],
    ['hama-sawit',/hama|kumbang tanduk|oryctes|tirathaba|ulat|tikus|rayap|babi|landak|buah pasir|pest|beetle|caterpillar|\brats?\b/i],
    ['pupuk-sawit',/jenis pupuk|mutu pupuk|kualitas pupuk|pupuk (?:palsu|organik|kandang|tunggal|majemuk|npk)|\bnpk\b|dolomit|tandan kosong|\bjangkos\b|fake fertili|fertili[sz]er (?:type|quality)/i],
    ['rawan-pencurian',/rawan|daerah (?:pencurian|maling)|wilayah (?:pencurian|maling)|paling sering dicuri|theft[- ]prone|theft area/i],
    ['alat-keamanan-kebun',/cctv|kamera|alarm|sensor|portal kebun|lampu sorot|pagar|alat keamanan|drone ronda|security|camera/i],
    ['ramp-pengepul',/\br[ae]mp\b|\bram\b|peron|pengepul|tengkulak|agen sawit|timbangan curang|tera ulang|collector|middleman/i],
    ['upah-panen',/upah|gaji|ongkos panen|tukang panen|pemanen|borongan|premi|wage|harvester pay/i],
    ['panen-gambut',/gambut|parit|kanal|rawa|pasang surut|titi panen|tergenang|banjir|peat|canal|ditch|swamp|flood/i],
    ['teknik-panen',/dodos|egrek|cara panen|teknik panen|memanen|potong buah|cangkem kodok|angkong|alat panen|harvest(?:ing)? (?:tool|technique)|how to harvest/i],
    ['musim-panen',/\btrek\b|track buah|buah trek|musim (?:panen|buah|trek|puncak)|panen raya|banjir buah|panen puncak|low season|peak season|harvest season/i],
    ['sejarah-sawit',/sejarah|asal[- ]usul|kebun raya|buitenzorg|bogor|1848|hallet|kolonial|deli dura|dura deli|history|origin of (?:oil )?palm/i],
    ['ninja-sawit',/ninja|\bmaling|pencuri|dicuri|mencuri|curian|kecurian|jarah|penadah|ronda|cctv|portal kebun|bakar sampah|asap|theft|thief|thieves|steal|stolen/i],
    ['mapping-kebun',/mapping|maping|pemetaan|memetakan|\bpeta (?:kebun|blok|lahan)|drone|\bgps\b|koordinat|poligon|polygon|\bstdb\b|jarak tanam|kerapatan|ukur(?:an)? (?:luas|lahan|kebun|batas|blok)|batas (?:kebun|lahan)|teras|lereng|kemiringan|\btph\b|qgis|eudr|palm spacing|boundary|survey/i],
    ['rawat-kebun',/pupuk|dosis|urea|kiserit|mop\b|kcl|dolomit|boron|gambut|bibit|dura|tenera|tanam|rawat|pangkas|pelepah|daun|gulma|piring|panen|matang|mentah|brondol|hama|penyakit|ulat|kumbang|tikus|ganoderma|busuk|fertili|seed|harvest|ripe|leaf|leaves|pest|disease|prun/i],
    ['jual-tbs',/pengepul|tengkulak|peron|jual|\bdo\b|delivery order|potong|sortasi|timbang|ram\b|loading|nota|sell|collector|deduct|weigh/i],
    ['mengenal-sawit',/kelompok tani|poktan|koperasi|gapoktan|plasma|rendemen|domisili|\bktp\b|absentee|beli kebun|apa itu|umur berapa|belajar|pemula|dari nol|istilah|farmer group|cooperative/i]
  ];
  function panduanUntuk(s){return TOPIK.filter(function(x){return x[1].test(s);}).map(function(x){return x[0];}).slice(0,2);}
  var RUMIT=/analis|banding|hitung|simulasi|rencana|strategi|sebaiknya|lebih (?:baik|untung|bagus)|jelas|kenapa|mengapa|bagaimana|gimana|cara |pengaruh|dampak|prediksi|perkiraan|untung|rugi|laba|modal|biaya|rekomendasi|saran|langkah|lengkap|detail|mendalam|kalau|jika|analy|compar|calculat|plan|strateg|should|why|how |explain|profit|cost|forecast|recommend|detail/i;
  var MENDALAM=[
    'PERTANYAAN INI BUTUH JAWABAN MENDALAM. Batas panjang sebelumnya tidak berlaku, tulis sekitar 200 sampai 400 kata',
    'Mulai dengan menalar di antara tanda <kerja> dan </kerja>, paling banyak 120 kata dan tidak akan dilihat pengunjung: apa yang sebenarnya ditanya, data mana yang dipakai, asumsi, urutan hitungan, dan hal yang bisa salah',
    'Setelah </kerja> tulis jawabannya. Baris pertama kesimpulan langsung dalam satu atau dua kalimat, lalu uraian per bagian dengan judul pendek diawali ##',
    'Isi uraian sesuai kebutuhan: angka dari data dengan periodenya, sebab yang tercatat di data, hitungan, perbandingan, risiko, dan langkah yang bisa dikerjakan. Pakai tabel markdown bila membandingkan dua hal atau lebih, paling banyak 4 kolom',
    'Tulis asumsi yang dipakai bila data pengunjung kurang, lalu tetap jawab. Jangan bertanya balik kecuali benar-benar tidak bisa dihitung',
    'Bedakan yang berasal dari data situs dan yang Secara umum. Hanya kalau yang ditanya soal harga ke depan, tulis satu kalimat bahwa arahnya bergantung pada harga CPO dan indeks K. Di topik lain jangan menyinggung arah harga sama sekali',
    'Kalau membandingkan, langsung sebut selisihnya dalam rupiah dan persen lewat rumus, cukup sekali di tabel tanpa mengulang angka yang sama di daftar. Kalau soal keputusan sekarang atau nanti, hitung akibat uangnya untuk beberapa tahun dari patokan hasil menurut umur, termasuk tahun tanpa panen. Bila ada baris HASIL JUAL KOTOR atau SIMULASI, pakai angkanya apa adanya dan jangan menghitung ulang per umur,  lalu beri pilihan yang tegas beserta syarat yang bisa mengubahnya',
    'Tutup dengan langkah nyata yang bisa dikerjakan, bukan kalimat basa-basi',
    'Jangan mengulang hal yang sama dan jangan mengisi dengan kalimat umum yang tidak membantu'
  ].join('\n');
  function cuplik(f,re){return ambilTeks(f).then(function(h){var m=h.match(re);return m?m[1]:'';});}
  function uangKebun(s,x){
    var y=new Function('return '+x[0])(),f=new Function('return '+x[1])(),um=(s.match(/(?:umur|usia|age[d]?)\D{0,12}(\d{1,2})/i)||s.match(/(\d{1,2})\s*(?:tahun|years?)/i)||[])[1];
    function uang(u,h){u=Math.min(26,u);return y[u]?y[u]*1000*h*(f[u]||1):0;}
    return x[2].map(function(p){
      var r=x[3].resmi.filter(function(z){return z.provinsi===p&&z.harga;}).sort(function(a,b){return a.tanggal_akhir<b.tanggal_akhir?1:-1;})[0];
      if(!r)return '';
      var b='\nPERKIRAAN HARGA PER KG MENURUT UMUR di '+p+', dihitung situs dari harga resmi umur 10-20 tahun, sebut sebagai perkiraan dan bukan angka penetapan: '+Object.keys(y).map(function(u){return u+' tahun Rp'+Math.round(r.harga*(f[u]||1));}).join('; ')+'\nHASIL JUAL KOTOR PER HA SETAHUN di '+p+' menurut umur, sudah dihitung dengan harga '+r.harga+' dan pengalinya, kalikan saja dengan luas kebun: '+Object.keys(y).map(function(u){return u+' tahun Rp'+Math.round(uang(+u,r.harga));}).join('; ');
      if(um>=17)[10,15].forEach(function(n){
        function jumlah(tunda){var j=0;for(var i=0;i<n;i++)j+=i<tunda?uang(+um+i,r.harga):uang(i-tunda,r.harga);return Math.round(j);}
        b+='\nSIMULASI '+n+' TAHUN PER HA di '+p+' mulai umur '+um+', jumlah hasil jual kotor dengan harga tetap dan belum dikurangi biaya tanam ulang serta perawatan, WAJIB sebut keterbatasan ini kepada pengunjung: diremajakan sekarang Rp'+jumlah(0)+', ditunda 3 tahun Rp'+jumlah(3)+', tidak diremajakan sama sekali Rp'+jumlah(n)+'. Urutan dari hasil tertinggi: '+[['diremajakan sekarang',jumlah(0)],['ditunda 3 tahun',jumlah(3)],['tidak diremajakan',jumlah(n)]].sort(function(a,b){return b[1]-a[1];}).map(function(z){return z[0];}).join(', ')+'. Kesimpulan jawaban wajib sejalan dengan urutan ini dan menyebut pilihan yang disarankan dengan tegas';
      });
      return b;
    }).join('');
  }
  function wilayah(s){
    var rs=' '+rapi(s)+' ';
    return data().then(function(d){
      var semua=d.riwayat.concat(d.resmi).map(function(r){return r.provinsi;}).filter(function(x,i,l){return l.indexOf(x)===i;}).sort(function(a,b){return b.length-a.length;}),sisa=rs,ketemu=[];
      Object.keys(SINGKAT).forEach(function(k){sisa=sisa.replace(' '+k+' ',' '+SINGKAT[k]+' ');});
      semua.forEach(function(p){var x=' '+rapi(p)+' ';if(sisa.indexOf(x)>=0){sisa=sisa.replace(x,' ');ketemu.push(p);}});
      return ketemu.slice(0,4);
    }).catch(function(){return [];});
  }
  var inggris=false;
  function dataTerkait(s,rumit){
    var hasil=[],kerja=[];
    function ada(re){return re.test(s);}
    function tambah(j){kerja.push(j.then(function(x){if(x)hasil.push('\n'+x);}).catch(function(){}));}
    var wil=wilayah(s);
    tambah(dataLain('agen-pengetahuan.js','PENGETAHUAN').then(function(p){
      var x=p.filter(function(y){return y.kunci.test(s);}).slice(0,6).map(function(y){return '('+y.id+') '+y.isi;});
      return x.length&&'FAKTA TERVERIFIKASI, wajib dipakai dan mengalahkan ingatanmu, tiap fakta diawali kodenya dalam kurung\n'+x.join('\n');
    }));
    var bl=/(\d+|satu|dua|tiga|empat|enam|se)\s*(?:bulan|months?)/i.exec(s),jarak=[30,60];
    if(bl){var nb=+bl[1]||{satu:1,se:1,dua:2,tiga:3,empat:4,enam:6}[bl[1].toLowerCase()];if(nb>0&&nb<13)jarak=[nb*30];}
    tambah(wil.then(function(w){return w.length&&data().then(function(d){
      return 'RIWAYAT HARGA TBS RESMI rupiah per kg, terbaru lebih dulu\n'+w.map(function(p){
        var h=d.riwayat.filter(function(r){return r.harga&&r.provinsi===p&&(r.jenis==='plasma'||r.jenis==='mitra');}).map(function(r){return {w:r.wilayah||'',p:r.periode,a:r.tanggal_akhir,h:r.harga,c:r.cpo,k:r.indeks_k};});
        if(p==='Riau')d.tren.forEach(function(r){var a=new Date(r.tanggal+'T00:00:00Z');a.setUTCDate(a.getUTCDate()+6);a=a.toISOString().slice(0,10);if(!h.some(function(x){return x.p===r.periode||Math.abs(new Date(x.a)-new Date(a))<4*864e5;}))h.push({w:'',p:r.periode,a:a,h:r.tbs_10_20});});
        var kiniTgl=new Date().toISOString().slice(0,10);h.forEach(function(x){if(x.a>kiniTgl)x.a=kiniTgl;});
        h.sort(function(a,b){return a.a<b.a?1:-1;});
        if(!h.length)return p+': tidak ada riwayat';
        var banding='';
        if(!h[0].w)jarak.forEach(function(n){
          var cari=new Date(h[0].a)-n*864e5,x=h.slice(1).sort(function(a,b){return Math.abs(new Date(a.a)-cari)-Math.abs(new Date(b.a)-cari);})[0];
          if(!x||Math.abs(new Date(x.a)-cari)>12*864e5)return;
          var s=h[0].h-x.h;banding+='. Dibanding sekitar '+n/30+' bulan sebelumnya ('+x.p+', '+rp(x.h)+') '+(s<0?'turun ':'naik ')+rp(Math.abs(s))+' atau '+Math.abs(s/x.h*100).toFixed(1).replace('.',',')+' persen'+(h[0].c&&x.c?', harga CPO penetapan dari '+rp(x.c)+' ke '+rp(h[0].c):'')+(h[0].k&&x.k?', indeks K dari '+x.k+' ke '+h[0].k+' persen':'');
        });
        if(h[0].c||h[0].k)banding='. Periode terbaru memakai'+(h[0].c?' harga CPO penetapan '+rp(h[0].c):'')+(h[0].k?' indeks K '+String(h[0].k).replace('.',',')+' persen':'')+banding;
        return p+': '+h.slice(0,Math.max(12,Math.min(30,Math.ceil(jarak[jarak.length-1]/7)+1))).map(function(r){return (r.w?r.w+' ':'')+r.p+' '+r.h;}).join('; ')+banding;
      }).join('\n');
    });}));
    if(ada(/pabrik|\bpks\b|mitra|kemitraan|mill|partner/i)||rumit&&ada(/jual|sell/i))tambah(wil.then(function(w){return w.length&&Promise.all([dataLain('pks-data.js','PKS_DATA'),dataLain('kemitraan-data.js','KEMITRAAN')]).then(function(x){
      return 'PABRIK DAN KEMITRAAN\n'+w.map(function(p){
        var n=Object.keys(x[0]).filter(function(y){return cocok(y,p);})[0],m=x[1].filter(function(y){return cocok(y.provinsi,p);}).slice(0,6);
        return p+': '+(n?Object.keys(x[0][n]).map(function(k){return k+' '+x[0][n][k].length+' pabrik';}).join(', '):'daftar pabrik belum ada')+(m.length?'\nProgram: '+m.map(function(y){return y.nama+' ('+y.skema+', '+y.wilayah+')';}).join('; '):'');
      }).join('\n');
    });}));
    if(ada(/tren|naik|turun|prediksi|perkiraan|ramal|ke depan|bulan depan|minggu depan|tahun depan|pengaruh|cpo|bursa|pasar|analisis harga|kapan.*jual|tahan|trend|rise|fall|forecast|market/i)||rumit&&ada(/harga|price/i)){
      tambah(data().then(function(d){
        var tr=d.tren.slice(-12),c=d.cpo.filter(function(x){return x.kpbn||x.fcpo;}).slice().sort(function(a,b){return a.tanggal<b.tanggal?-1:1;}).slice(-12);
        return 'TREN MINGGUAN RIAU, TBS umur 10-20 tahun dan harga CPO acuan, rupiah per kg: '+tr.map(function(x){return x.periode+' '+x.tbs_10_20+' / '+x.cpo;}).join('; ')+'\nCPO HARIAN, KPBN rupiah per kg dan FCPO RM per ton: '+c.map(function(x){return x.tanggal+' '+(x.kpbn||'-')+' / '+(x.fcpo||'-');}).join('; ');
      }));
      tambah(dataLain('fcpo-data.js','FCPO_BULANAN').then(function(f){return 'RATA-RATA BULANAN FCPO BURSA MALAYSIA, dolar AS per ton: '+f.slice(-24).map(function(x){return x.tanggal.slice(0,7)+' '+Math.round(x.harga);}).join('; ');}));
    }
    if(ada(/berita|kabar|kebijakan|aturan|pajak|ekspor|b40|b50|biodiesel|tren|naik|turun|prediksi|pengaruh|dampak|pasar|news|polic|export/i))tambah(data().then(function(d){
      var k=rapi(s).split(' ').filter(function(x){return x.length>3;});
      return 'BERITA TERKAIT\n'+d.berita.map(function(b){var x=(b.judul+' '+b.ringkasan+' '+b.wilayah+' '+b.kategori).toLowerCase();return {b:b,n:k.filter(function(w){return x.indexOf(w)>=0;}).length};})
        .sort(function(a,b){return b.n-a.n||(a.b.tanggal<b.b.tanggal?1:-1);}).slice(0,6).map(function(x){return x.b.tanggal+' '+x.b.sumber+': '+x.b.judul+', '+String(x.b.ringkasan||'').slice(0,260);}).join('\n');
    }));
    if(ada(/hasil|produksi|panen|\bton\b|hektar|\bha\b|laba|untung|rugi|modal|biaya|investasi|umur|tahun|remaja|replant|yield|profit|cost|hectare|harvest/i))tambah(Promise.all([cuplik('kalkulator.html',/const YIELD=(\{[^}]+\})/),cuplik('kalkulator.html',/const FAKTOR_HARGA=(\{[^}]+\})/),wil,data()]).then(function(x){
      return x[0]&&'PATOKAN KALKULATOR SITUS\nPerkiraan hasil TBS menurut umur pohon, ton per ha per tahun: '+x[0]+'\nPengali harga menurut umur terhadap harga umur 10-20 tahun (yang tidak tertulis berarti 1, umur 26 berarti di atas 25): '+x[1]+'\nSatu ha berisi 130 sampai 143 pohon'+uangKebun(s,x);
    }));
    if(ada(/bibit|benih|varietas|tanam|remaja|replant|seed/i))tambah(cuplik('cari-bibit.js',/(var KEMENTAN=[\s\S]*?var BIBIT=\[[\s\S]*?\n\];)/).then(function(x){
      return x&&'BIBIT RESMI DI SITUS\n'+new Function(x+'return BIBIT;')().map(function(b){return b[0]+' dari '+b[1][0]+', '+b[1][1]+': '+Object.keys(b[2]).map(function(k){return b[2][k][0];}).join(', ');}).join('\n');
    }));
    return Promise.race([Promise.all(kerja).then(function(){return hasil;}),new Promise(function(ok){setTimeout(function(){ok(hasil.slice());},6000);})]);
  }
  function konteks(){
    var hal=(location.pathname.split('/').pop()||'index').replace('.html','')||'index';
    var dasar=FAKTA+'\nPengunjung sedang di halaman '+((HAL[hal]||[hal])[0]);
    return Promise.race([data().then(function(d){
      var r=d.resmi.slice().sort(function(a,b){return b.harga-a.harga;}),pv={};
      r.forEach(function(x){(pv[x.provinsi]=pv[x.provinsi]||[]).push(x.harga);});
      var np=Object.keys(pv),rata=np.reduce(function(a,b){return a+pv[b].reduce(function(x,y){return x+y;},0)/pv[b].length;},0)/np.length;
      var c=d.cpo.slice().sort(function(a,b){return a.tanggal<b.tanggal?1:-1;}),k=c.filter(function(x){return x.kpbn;}),f=c.filter(function(x){return x.fcpo;})[0];
      return dasar+'\nDATA TERBARU SITUS\nHarga TBS resmi umur 10-20 tahun, rupiah per kg, tertinggi ke terendah: '+r.map(function(x){return x.provinsi+(x.wilayah?' '+x.wilayah:'')+(x.jenis!=='plasma'?' '+x.jenis:'')+' '+x.harga+(x.harga_lalu?' (sebelumnya '+x.harga_lalu+', '+ubah(x.harga,x.harga_lalu)+')':'')+' periode '+x.periode;}).join('; ')+
        '\nRata-rata '+np.length+' provinsi: '+Math.round(rata)+(k[0]?'\nCPO KPBN terakhir '+k[0].kpbn+' per kg tanggal '+k[0].tanggal+(k[1]?', '+ubah(k[0].kpbn,k[1].kpbn)+' dari sebelumnya '+k[1].kpbn+' tanggal '+k[1].tanggal:''):'')+(f?'\nFCPO Malaysia '+f.fcpo+' RM per ton tanggal '+f.tanggal:'')+
        '\nUntuk riwayat harga satu provinsi tetap pakai harga_tbs, karena kartu harganya ikut tampil';
    }),new Promise(function(ok){setTimeout(function(){ok(dasar);},4000);})]).catch(function(){return dasar;});
  }

  var ALAT={
    harga_tbs:{
      teks:function(a){return a.provinsi?t('Membaca harga TBS ','Reading FFB prices for ')+a.provinsi:t('Membaca harga TBS semua provinsi','Reading FFB prices for all provinces');},
      jalan:function(a){return data().then(function(d){
        if(!a.provinsi){
          var s=d.resmi.slice().sort(function(x,y){return y.harga-x.harga;});
          return {hasil:{harga:s.map(ringkasResmi)},info:s.length+t(' data',' records')};
        }
        var kini=d.resmi.filter(function(r){return cocok(r.provinsi,a.provinsi);});
        if(!kini.length)return {hasil:{harga:[],catatan:'Tidak ada harga resmi untuk provinsi ini di situs',provinsi_tersedia:d.resmi.map(function(r){return r.provinsi;}).filter(function(x,i,l){return l.indexOf(x)===i;})},info:t('belum ada','none yet')};
        kini.sort(function(x,y){return x.tanggal_akhir<y.tanggal_akhir?1:-1;});
        var k=kini[0],lama=d.riwayat.filter(function(r){return r.harga&&r.provinsi===k.provinsi&&(r.wilayah||'')===(k.wilayah||'')&&r.jenis===k.jenis;}).sort(function(x,y){return x.tanggal_akhir<y.tanggal_akhir?1:-1;}).slice(0,5);
        return {hasil:{terbaru:kini.map(ringkasResmi),riwayat:lama.map(ringkasResmi)},info:lama.length+t(' periode',' periods'),
          kartu:{judul:t('Harga TBS ','FFB price ')+k.provinsi+(k.wilayah?', '+k.wilayah:''),baris:lama.map(function(r){return [r.periode||tgl(r.tanggal_akhir),rp(r.harga)+'/kg'];})}};
      });}
    },
    harga_cpo:{
      teks:function(){return t('Membaca harga CPO','Reading CPO prices');},
      jalan:function(){return data().then(function(d){
        var u=d.cpo.slice().sort(function(x,y){return x.tanggal<y.tanggal?1:-1;}),kp=u.filter(function(r){return r.kpbn;}).slice(0,5),s=u.filter(function(r,i){return (i<6&&(r.kpbn||r.fcpo||r.rotterdam))||kp.indexOf(r)>=0;});
        return {hasil:{satuan:{kpbn:'Rp per kg',fcpo:'RM per ton',rotterdam:'USD per ton'},kpbn_terakhir:kp[0]&&{tanggal:kp[0].tanggal,harga:kp[0].kpbn,catatan:'harga CPO dalam negeri, sebut lebih dulu'},harga:s.map(function(r){return {tanggal:r.tanggal,kpbn:r.kpbn,kpbn_status:r.kpbn_status,kpbn_lokasi:r.kpbn_lokasi,fcpo:r.fcpo,rotterdam:r.rotterdam};})},info:s.length+t(' hari',' days'),
          kartu:{judul:t('Harga CPO KPBN','KPBN CPO price'),baris:kp.map(function(r){return [tgl(r.tanggal),rp(r.kpbn)+'/kg'];})}};
      });}
    },
    cari_berita:{
      teks:function(a){return a.kata_kunci?t('Mencari berita ','Searching news for ')+a.kata_kunci:t('Membaca berita terbaru','Reading the latest news');},
      jalan:function(a){return data().then(function(d){
        var k=rapi(a.kata_kunci).split(' ').filter(function(x){return x.length>2;});
        var s=d.berita.map(function(b){var x=(b.judul+' '+(b.ringkasan||'')+' '+(b.wilayah||'')+' '+(b.kategori||'')).toLowerCase();return {b:b,n:k.filter(function(w){return x.indexOf(w)>=0;}).length};});
        if(k.length)s=s.filter(function(x){return x.n;});
        s.sort(function(x,y){return y.n-x.n||(x.b.tanggal<y.b.tanggal?1:-1);});
        s=s.slice(0,6);
        return {hasil:{berita:s.map(function(x){return {judul:x.b.judul,ringkasan:x.b.ringkasan,tanggal:x.b.tanggal,sumber:x.b.sumber};})},info:s.length+t(' berita',' articles')};
      });}
    },
    baca_panduan:{
      teks:function(a){return t('Membaca panduan ','Reading the guide ')+((HAL[a.halaman]||[])[EN()?1:0]||'');},
      jalan:function(a){
        if(['sejarah-sawit','musim-panen','teknik-panen','panen-gambut','upah-panen','ramp-pengepul','alat-keamanan-kebun','rawan-pencurian','pupuk-sawit','hama-sawit','pruning-gulma','barcode-pohon','patok-tanah','sertifikat-tanah','kantor-desa','proposal-jalan-kebun','rawat-kebun','jual-tbs','mengenal-sawit','mapping-kebun','ninja-sawit'].indexOf(a.halaman)<0)return Promise.resolve({hasil:{galat:'halaman tidak ada'},info:''});
        return ambilTeks(a.halaman+'.html').then(function(h){
          var d=new DOMParser().parseFromString(h,'text/html'),m=d.querySelector('main');
          m.querySelectorAll('script,style,svg,button,select,input,#sumber').forEach(function(x){x.remove();});
          m.querySelectorAll('p,li,h1,h2,h3,h4,tr,div,section,summary,span.k').forEach(function(x){x.appendChild(d.createTextNode('\n'));});
          m.querySelectorAll('td,th').forEach(function(x){x.appendChild(d.createTextNode(' | '));});
          var tambah='',a1=h.match(/const D=\{m:(\[\[[\d.,\[\]]+\]\]),g:(\[\[[\d.,\[\]]+\]\])\}/);
          if(a.halaman==='rawat-kebun'&&a1){
            var um=['3 sampai 8 tahun','9 sampai 13 tahun','14 sampai 20 tahun','21 sampai 25 tahun'];
            tambah='DOSIS POHON DEWASA, kg per pohon SETAHUN, dibagi 2 sampai 3 kali memupuk\n';
            [['tanah mineral',a1[1]],['tanah gambut',a1[2]]].forEach(function(x){JSON.parse(x[1]).forEach(function(d,i){tambah+='Umur '+um[i]+', '+x[0]+': Urea '+d[0]+', SP-36 '+d[1]+', MOP (KCl) '+d[2]+', Kiserit '+d[3]+'\n';});});
          }
          var a2=h.match(/const POKTAN=(\[[\s\S]*?\n\]);/);
          if(a2)new Function('return '+a2[1])().forEach(function(k){tambah+='Kelompok tani: '+k.nama+', '+k.tempat+(k.anggota?', '+k.anggota+' petani, '+k.luas:'')+', '+k.cerita.replace(/<[^>]*>/g,',')+'\n';});
          var s=tambah+m.textContent.replace(/[ \t\u00a0]+/g,' ').replace(/\s*\n\s*/g,'\n').trim().slice(0,12000);
          return {hasil:{isi:s},info:m.querySelectorAll('section').length+t(' bagian',' sections')};
        });
      }
    },
    program_kemitraan:{
      teks:function(a){return t('Mencari program kemitraan ','Finding partnerships in ')+(a.provinsi||'');},
      jalan:function(a){return dataLain('kemitraan-data.js','KEMITRAAN').then(function(k){
        var s=k.filter(function(x){return cocok(x.provinsi,a.provinsi);});
        return {hasil:{program:s.slice(0,10).map(function(x){return {nama:x.nama,jenis:x.jenis,wilayah:x.wilayah,skema:x.skema,ringkasan:x.ringkasan,sumber:x.sumber,tanggal:x.tanggal};})},info:s.length+t(' program',' programmes')};
      });}
    },
    daftar_pabrik:{
      teks:function(a){return t('Mencari pabrik di ','Finding mills in ')+(a.kabupaten||a.provinsi||'');},
      jalan:function(a){return dataLain('pks-data.js','PKS_DATA').then(function(k){
        var p=Object.keys(k).filter(function(x){return cocok(x,a.provinsi);})[0],h={},n=0,s=0;
        if(p)Object.keys(k[p]).forEach(function(b){
          if(a.kabupaten&&rapi(b).indexOf(rapi(a.kabupaten))<0)return;
          n+=k[p][b].length;
          if(s<60)h[b]=k[p][b].slice(0,60-s);
          s+=k[p][b].length;
        });
        return {hasil:{provinsi:p||null,jumlah_pabrik:n,pabrik:h,catatan:n>60?'Hanya 60 nama pertama, sarankan sebut kabupaten':undefined},info:n+t(' pabrik',' mills')};
      });}
    },
    hitung_hasil:{
      teks:function(){return t('Menghitung hasil panen','Calculating harvest income');},
      jalan:function(a){
        var b=+a.berat_kg,h=+a.harga_per_kg,p=Math.min(100,Math.max(0,+a.potongan_persen||0)),o=Math.max(0,+a.ongkos_rp||0);
        if(!(b>0&&h>0))return Promise.resolve({hasil:{galat:'berat dan harga harus lebih dari nol'},info:''});
        var dibayar=b*(1-p/100),kotor=dibayar*h,bersih=kotor-o;
        return Promise.resolve({hasil:{berat_dibayar_kg:dibayar,kotor_rp:Math.round(kotor),ongkos_rp:o,bersih_rp:Math.round(bersih)},info:'',
          kartu:{judul:t('Hitungan panen','Harvest calculation'),baris:[[t('Uang bersih','Net income'),rp(bersih,0)],[t('Berat dibayar','Paid weight'),dibayar.toLocaleString('id-ID',{maximumFractionDigits:1})+' kg'],[t('Harga per kg','Price per kg'),rp(h)],[t('Hasil kotor','Gross'),rp(kotor,0)]].concat(o?[[t('Upah dan angkut','Labour and transport'),rp(o,0)]]:[])}});
      }
    },
    tanya_petani:{teks:function(){return t('Menunggu jawaban Anda','Waiting for your answer');}},
    usulkan_halaman:{teks:function(){return t('Menyiapkan halaman terkait','Preparing a related page');},
      jalan:function(a){return Promise.resolve(HAL[a.halaman]?{hasil:{ditampilkan:true},info:'',halaman:a}:{hasil:{galat:'halaman tidak ada'},info:''});}}
  };

  var akar=el('div');akar.id='agen';akar.setAttribute('data-no-tr','');
  var bolaBuka=bola(52,true),buka=el('button','ag-buka');buka.type='button';buka.appendChild(bolaBuka.c);
  var labelBuka=el('span');buka.appendChild(labelBuka);akar.appendChild(buka);
  buka.addEventListener('pointerenter',function(){bolaBuka.tuju=.6;});
  buka.addEventListener('pointerleave',function(){bolaBuka.tuju=0;});
  var panel=el('div','ag-panel');panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-labelledby','agJudul');
  var atas=el('div','ag-atas'),judul=el('strong');judul.id='agJudul';
  var bBaru=tombolIkon('baru','',function(){mulaiBaru();}),bTutup=tombolIkon('tutup','',tutup);
  atas.append(judul,bBaru,bTutup);
  var log=el('div','ag-log');log.setAttribute('role','log');log.setAttribute('aria-live','polite');
  var bawah=el('div','ag-bawah'),form=el('form','ag-tulis'),kotak=el('textarea');kotak.rows=1;kotak.maxLength=1000;
  var bMik=tombolIkon('mik','',dengar,'ag-mik'),bKirim=el('button','ag-kirim');bKirim.type='submit';
  var Suara=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Suara)bMik.hidden=true;
  form.append(kotak,bMik,bKirim);
  bawah.append(form);
  panel.append(atas,log,bawah);akar.appendChild(panel);document.body.appendChild(akar);

  var isi=[],riwayat=[],sibuk=null,tunggu=null,model=UTAMA;
  try{var s0=JSON.parse(sessionStorage.getItem('gk_agen')||'null');if(s0&&Array.isArray(s0.isi)&&Array.isArray(s0.riwayat)){isi=s0.isi;riwayat=s0.riwayat;model=s0.model||UTAMA;}}catch(e){}
  function simpan(){try{sessionStorage.setItem('gk_agen',JSON.stringify({isi:isi,riwayat:riwayat.slice(-30),model:model}));}catch(e){}}

  function tombolKirim(){
    bKirim.replaceChildren(ikon(sibuk&&!tunggu?'henti':'kirim'));
    bKirim.setAttribute('aria-label',sibuk&&!tunggu?t('Hentikan','Stop'):t('Kirim','Send'));
    bKirim.disabled=!(sibuk&&!tunggu)&&!kotak.value.trim();
  }
  function namai(){
    labelBuka.textContent=t('Tanya AI','Ask AI');buka.setAttribute('aria-label',t('Tanya AI','Ask AI'));
    judul.textContent=t('Tanya AI','Ask AI');[[bBaru,t('Obrolan baru','New chat')],[bTutup,t('Tutup','Close')]].forEach(function(x){x[0].title=x[1];x[0].setAttribute('aria-label',x[1]);});
    kotak.placeholder=t('Tulis pertanyaan','Type a question');kotak.setAttribute('aria-label',kotak.placeholder);
    bMik.setAttribute('aria-label',t('Bicara','Speak'));bMik.title=t('Bicara','Speak');
    tombolKirim();if(log.querySelector('.ag-sambut'))sambut();
  }
  function sambut(){
    log.replaceChildren();
    var w=el('div','ag-sambut'),o=bola(132,true);w.appendChild(o.c);
    w.append(el('h2','',t('Mau tanya apa soal sawit','What would you like to know')),el('p','',t('Harga TBS, pupuk, panen, sampai cara jual ke pengepul','Prices, fertiliser, harvesting and selling your fruit')));
    var s=el('div','ag-saran');
    [[ 'Berapa harga TBS di Riau sekarang','What is the FFB price in Riau now'],['Pupuk untuk sawit umur 12 bulan','Fertiliser for 12 month old palms'],['Hitung uang dari 2 ton TBS','Calculate income from 2 tonnes of FFB'],['Bagaimana harga TBS dihitung','How is the FFB price calculated']].forEach(function(x){s.appendChild(tombol(t(x[0],x[1]),'',function(){kirim(t(x[0],x[1]));}));});
    w.appendChild(s);log.appendChild(w);log.scrollTop=0;requestAnimationFrame(o.mulai);
  }
  function keBawah(paksa){if(paksa||log.scrollHeight-log.scrollTop-log.clientHeight<140)log.scrollTop=log.scrollHeight;}
  function keJawab(){var b=log.querySelectorAll('.ag-saya'),x=b[b.length-1];log.scrollTop=x?Math.min(log.scrollHeight,x.offsetTop-10):log.scrollHeight;}
  function mulaiBaru(){if(sibuk)sibuk.abort();diam();tunggu=null;isi=[];riwayat=[];model=UTAMA;simpan();sambut();kotak.focus();}
  function bukaPanel(){
    panel.classList.remove('ag-tutup');panel.hidden=false;buka.hidden=true;
    if(!log.childNodes.length){
      if(riwayat.length)riwayat.forEach(function(r){if(r.s)log.appendChild(el('div','ag-saya',r.s));else log.appendChild(jawaban(r.a,false));});
      else sambut();
    }
    ukur();if(riwayat.length)keBawah(true);
    if(matchMedia('(hover:hover)').matches)kotak.focus();
  }
  function tutup(){
    hentiDengar();diam();panel.classList.add('ag-tutup');
    setTimeout(function(){panel.hidden=true;buka.hidden=false;bolaBuka.mulai();buka.focus({preventScroll:true});},150);
  }
  function ukur(){
    var v=window.visualViewport;if(!v||panel.hidden)return;
    var g=Math.max(0,innerHeight-v.height-v.offsetTop);
    panel.style.setProperty('--ag-geser',g+'px');
    if(g>80)panel.style.setProperty('--ag-tinggi',(v.height-8)+'px');else panel.style.removeProperty('--ag-tinggi');
  }
  if(window.visualViewport){visualViewport.addEventListener('resize',ukur);visualViewport.addEventListener('scroll',ukur);}
  buka.addEventListener('click',bukaPanel);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){if(dgr)hentiDengar();else tutup();}});
  kotak.addEventListener('input',function(){kotak.style.height='37px';kotak.style.height=Math.min(112,kotak.scrollHeight)+'px';tombolKirim();});
  kotak.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit();}});
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(sibuk&&!tunggu){sibuk.abort();return;}
    var s=kotak.value.trim();if(!s)return;
    kotak.value='';kotak.style.height='37px';
    if(tunggu){var f=tunggu;log.appendChild(el('div','ag-saya',s));f(s);}else kirim(s);
    tombolKirim();
  });

  function tanpaTitik(s){
    s=String(s);
    if(!EN())s=s.replace(/(^|[^\d.,])(\d{4,6})\.(\d{1,2})(?![\d.])/g,function(_,a,b,c){return a+Number(b).toLocaleString('id-ID')+','+c;}).replace(/(Rp ?\d{1,3}(?:\.\d{3})+)\.(\d{1,2})(?!\d)/g,'$1,$2').replace(/(^|[^\d.,])0\.(\d+)/g,'$10,$2').replace(/(\d)\.(\d{1,2})(?=\*{0,2}\s*(?:kg|kilogram|ton|ha|hektare?|liter|gram|persen|%))/g,'$1,$2');
    return s.replace(/\r/g,'').replace(/^\s*\d+[.)]\s+/gm,'- ').replace(/\.{2,}|…/g,'')
      .replace(/\.(\*{0,2}["')\]]*)(?=\s|$)/g,'$1\u2002');
  }
  function isiTeks(induk,s,gerak){
    s.split(/(\*\*[^*]+\*\*)/).forEach(function(b){
      var tebal=/^\*\*[^*]+\*\*$/.test(b),wadah=tebal?el('b'):induk;
      if(tebal)b=b.slice(2,-2);else b=b.replace(/\*\*/g,'');
      if(!gerak)wadah.appendChild(document.createTextNode(b));
      else b.split(/(\s+)/).forEach(function(k){
        if(!k)return;
        if(/^\s+$/.test(k)){wadah.appendChild(document.createTextNode(k));return;}
        var x=el('span','ag-kata',k);x.style.animationDelay=(gerak.n++*gerak.d)+'ms';wadah.appendChild(x);
      });
      if(tebal)induk.appendChild(wadah);
    });
  }
  function hitungan(s){
    var nama={};
    function nilai(x){
      var k=x.match(/\d+(?:\.\d+)?|[a-z_]\w*|[-+*\/()%]/gi)||[],i=0;
      if(k.join('')!==x.replace(/\s+/g,''))throw 0;
      function dasar(){
        var c=k[i++],v;
        if(c==='-')return -dasar();
        if(c==='('){v=jumlah();if(k[i++]!==')')throw 0;}
        else if(/^\d/.test(c||''))v=+c;
        else if(c&&Object.prototype.hasOwnProperty.call(nama,c.toLowerCase()))v=nama[c.toLowerCase()];
        else throw 0;
        while(k[i]==='%'){i++;v/=100;}
        return v;
      }
      function kali(){var v=dasar();while(k[i]==='*'||k[i]==='/'){var o=k[i++],w=dasar();v=o==='*'?v*w:v/w;}return v;}
      function jumlah(){var v=kali();while(k[i]==='+'||k[i]==='-'){var o=k[i++],w=kali();v=o==='+'?v+w:v-w;}return v;}
      var h=jumlah();if(i<k.length||!isFinite(h))throw 0;return h;
    }
    return s.replace(/\[\[([^\[\]]+)\]\]/g,function(_,x){
      var b=x.split('|'),e=b[0].trim(),u=(b[1]||'').trim(),m=e.match(/^([a-z_]\w*)\s*=\s*([\s\S]+)$/i),v;
      try{v=nilai(m?m[2]:e);}catch(z){return (m?m[2]:e).replace(/_/g,' ');}
      if(m)nama[m[1].toLowerCase()]=v;
      if(/^rp$/i.test(u))return (v<0?'-':'')+rp(Math.abs(v),0);
      return v.toLocaleString(EN()?'en-GB':'id-ID',{maximumFractionDigits:2})+(u?(u==='%'?'%':' '+u):'');
    }).replace(/Rp\s*(-?)Rp/g,'$1Rp').replace(/(\d) (kg|ton|persen|tahun|bulan|ha|karung|pohon)( per [a-z]+)? \2\b/g,'$1 $2$3');
  }
  function bersihkan(s){
    s=s.replace(/<kerja>[\s\S]*?<\/kerja>/gi,'');
    if(/<kerja>/i.test(s))throw new Error('kosong');
    return hitungan(s.replace(/<\/?kerja>/gi,'')).replace(/^\|.*\|$/gm,function(b){return EN()?b:b.replace(/(^|[^\d.,])(\d+)\.(\d{1,2})(?![\d.])/g,'$1$2,$3').replace(/(\|\s*(?:Rp ?)?[+-]?)(\d{4,})(?=(?:,\d+)?\s*\|)/g,function(x,p,n){return +n>1899&&+n<2100?x:p+rp(+n).slice(2);});}).replace(/([^\d.,]\d{3})\.(\d\d)(?![\d.])/g,EN()?'$1.$2':'$1,$2').replace(/\bRp ?(\d{4,})(?![\d.,]*\d)/g,function(x,n){return rp(+n);}).trim();
  }
  function pisah(s){
    var h={sumber:[],lanjut:[]};
    h.teks=s.replace(/^[ \t>*_-]*(SUMBER|LANJUT)[*_]*[ \t]*:[*_]*(.*)$/gm,function(x,n,i){
      if(n==='SUMBER')h.sumber=i.split(/[,;|]/).map(function(y){return y.replace(/[()*._\s]/g,'').toLowerCase();});
      else h.lanjut=i.split('|').map(function(y){return tanpaTitik(y.replace(/\*/g,'')).replace(/^[\s"\d).-]+|[\s"]+$/g,'');}).filter(function(y){return y.length>7&&y.length<91;}).slice(0,2);
      return '';
    }).trim();
    return h;
  }
  function angkaDari(s){return (s.replace(/(\d)\.(?=\d{3}(?!\d))/g,'$1').match(/\d+(?:[.,]\d+)?/g)||[]).map(function(x){return x.replace('.',',');}).filter(function(x,i,a){return a.indexOf(x)===i;});}
  function rujukan(k,isiJawab,tanya,dibaca){
    return dataLain('agen-pengetahuan.js','PENGETAHUAN').then(function(p){
      var a=[],ada={},aj=angkaDari(isiJawab),cocok=p.filter(function(y){return y.sumber&&y.kunci.test(tanya);}).map(function(y){
        return {id:y.id,n:angkaDari(y.isi).filter(function(x){return aj.indexOf(x)>=0;}).length};
      }).sort(function(x,y){return y.n-x.n;});
      var fakta=cocok.filter(function(x){return x.n>2||x.n&&k.indexOf(x.id)>=0;}).map(function(x){return x.id;});
      var hal=k.filter(function(x){return HAL[x]&&(!/^(sejarah-sawit|musim-panen|teknik-panen|panen-gambut|upah-panen|ramp-pengepul|alat-keamanan-kebun|rawan-pencurian|pupuk-sawit|hama-sawit|pruning-gulma|barcode-pohon|patok-tanah|sertifikat-tanah|kantor-desa|proposal-jalan-kebun|rawat-kebun|jual-tbs|mengenal-sawit|mapping-kebun|ninja-sawit)$/.test(x)||dibaca.indexOf(x)>=0&&!(cocok[0]&&cocok[0].n>2));});
      k=fakta.concat(hal);
      if(!k.length&&cocok[0])k=[cocok[0].id];
      k.forEach(function(x){
        var f=p.filter(function(y){return y.id===x&&y.sumber;})[0],r=f?f.sumber:HAL[x]&&x!=='index'&&x!=='bantuan'?[HAL[x][EN()?1:0],x+'.html']:null;
        if(r&&!ada[r[1]]&&a.length<3){ada[r[1]]=1;a.push(r);}
      });
      if(!a.length)return null;
      var w=el('p','ag-rujuk',t('Sumber','Sources'));
      a.forEach(function(r){var l=el('a','',r[0]);l.href=r[1];if(/^https:/.test(r[1])){l.target='_blank';l.rel='noopener';}w.appendChild(l);});
      return w;
    }).catch(function(){return null;});
  }
  function lanjutan(d){
    var w=el('div','ag-saran ag-lanjut');
    d.forEach(function(x){w.appendChild(tombol(x,'',function(){if(!sibuk)kirim(x);}));});
    return w;
  }
  function polos(s){return tanpaTitik(s).replace(/\*\*/g,'').replace(/^#+\s*/gm,'');}
  function jawaban(s,gerak){
    var w=el('div','ag-jawab'),ul=null,tb=null,bersih=tanpaTitik(s),g=gerak?{n:0,d:Math.min(28,2200/Math.max(1,bersih.split(/\s+/).length))}:null;
    bersih.split('\n').forEach(function(b){
      b=b.trim();if(!b){ul=null;tb=null;return;}
      var m;
      if(/^\|.*\|$/.test(b)){
        ul=null;if(/^[|\s:-]+$/.test(b))return;
        var kepala=!tb;if(kepala){var bk=el('div','ag-tabel');tb=el('table');bk.appendChild(tb);w.appendChild(bk);}
        var tr=el('tr');b.slice(1,-1).split('|').forEach(function(c){var sel=el(kepala?'th':'td');isiTeks(sel,c.trim(),g);tr.appendChild(sel);});tb.appendChild(tr);return;
      }
      tb=null;
      if(m=b.match(/^#+\s*(.+)/)){ul=null;var j=el('h4');isiTeks(j,m[1].replace(/\*\*/g,''),g);w.appendChild(j);return;}
      m=b.match(/^[-*•]\s+(.*)/);
      if(m){if(!ul){ul=el('ul');w.appendChild(ul);}var li=el('li');isiTeks(li,m[1],g);ul.appendChild(li);}
      else{ul=null;var p=el('p');isiTeks(p,b,g);w.appendChild(p);}
    });
    w.dataset.lama=g?g.n*g.d+300:0;
    return w;
  }
  function salin(s,b){
    var beres=function(){b.replaceChildren(ikon('cek'));setTimeout(function(){b.replaceChildren(ikon('salin'));},1600);};
    if(navigator.clipboard)navigator.clipboard.writeText(s).then(beres,function(){});
  }
  function diam(){if(!window.speechSynthesis)return;speechSynthesis.cancel();log.querySelectorAll('.ag-suara').forEach(function(b){b.setAttribute('aria-pressed','false');});}
  function aksi(s,tanya){
    var w=el('div','ag-aksi');
    w.appendChild(tombolIkon('salin',t('Salin','Copy'),function(e){salin(polos(s),e.currentTarget);}));
    var u=tombolIkon('ulang',t('Jawab ulang','Try again'),function(){if(!sibuk)kirim(tanya,true);});u.classList.add('ag-ulangi');w.appendChild(u);
    if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
      var bs=tombolIkon('suara',t('Bacakan','Read aloud'),function(){
        var aktif=bs.getAttribute('aria-pressed')==='true';diam();if(aktif)return;
        var suara=speechSynthesis.getVoices(),k=EN()?'en':'id',v=suara.filter(function(x){return x.lang.toLowerCase().replace('_','-').indexOf(k)===0;})[0];
        if(suara.length&&!v){bs.title=t('Perangkat ini belum punya suara bahasa Indonesia','This device has no English voice');bs.disabled=true;return;}
        var u=new SpeechSynthesisUtterance(polos(s).replace(/^\|[\s:|-]+\|$/gm,'').replace(/\|/g,', ').replace(/\u2002+/g,'. ').replace(/\n+/g,'. ').replace(/\bTBS\b/g,'T B S'));
        u.lang=EN()?'en-US':'id-ID';if(v)u.voice=v;u.onend=u.onerror=function(){bs.setAttribute('aria-pressed','false');};
        bs.setAttribute('aria-pressed','true');speechSynthesis.speak(u);
      });
      bs.setAttribute('aria-pressed','false');bs.className='ag-suara';w.appendChild(bs);
    }
    var nilai=[['suka',t('Membantu','Helpful'),1],['tidak',t('Kurang membantu','Not helpful'),0]].map(function(x){
      var b=tombolIkon(x[0],x[1],function(){
        nilai.forEach(function(y){y.setAttribute('aria-pressed',String(y===b));});
        if(typeof window.gtag==='function')window.gtag('event','nilai_jawaban_ai',{membantu:x[2]});
      });
      b.setAttribute('aria-pressed','false');w.appendChild(b);return b;
    });
    return w;
  }
  function kartuData(k){
    var w=el('div','ag-kartu ag-data'),h=el('div','ag-kepala'),st=el('small','',t('Menulis','Writing')),b=el('div');
    h.append(el('h3','',k.judul),st,tombolIkon('salin',t('Salin','Copy'),function(e){salin(k.judul+'\n'+k.baris.map(function(x){return x.join('  ');}).join('\n'),e.currentTarget);}));
    k.baris.forEach(function(x,i){var r=el('div','ag-baris');r.style.animationDelay=(i*110)+'ms';r.append(el('span','',x[0]),el('span','',x[1]));b.appendChild(r);});
    setTimeout(function(){st.textContent=t('Siap','Ready');},k.baris.length*110+250);
    w.append(h,b);return w;
  }
  function kartuHalaman(a){
    var w=el('div','ag-kartu'),nama=HAL[a.halaman][EN()?1:0];
    w.append(el('h3','',t('Buka halaman ','Open the page ')+nama),el('p','ag-ket',tanpaTitik(a.alasan||'').trim()));
    var k=el('div','ag-kaki'),ya=tombolIkon('buka',t('Buka','Open'),function(){location.href=a.halaman+'.html';},'ag-utama');
    k.append(tombolIkon('tutup',t('Nanti saja','Not now'),function(){w.remove();},'ag-biasa'),ya);
    w.appendChild(k);return w;
  }
  function kartuTanya(daftar,selesai){
    var w=el('form','ag-kartu'),i=0,jawab=daftar.map(function(){return {pilih:[],teks:''};});
    function terisi(){return jawab[i].pilih.length||jawab[i].teks.trim();}
    function lukis(){
      var q=daftar[i],h=el('div','ag-kepala'),f=el('div','ag-pilih'),satu=q.jenis!=='pilih_banyak';
      w.replaceChildren();h.appendChild(el('h3','',tanpaTitik(q.judul).trim()));
      if(daftar.length>1)h.appendChild(el('small','',(i+1)+'/'+daftar.length));
      w.appendChild(h);if(q.keterangan)w.appendChild(el('p','ag-ket',tanpaTitik(q.keterangan).trim()));
      var akhir=i===daftar.length-1,maju=el('button','ag-utama');maju.type='submit';maju.appendChild(ikon(akhir?'cek':'kanan'));maju.title=akhir?t('Kirim jawaban','Submit answer'):t('Lanjut','Next');maju.setAttribute('aria-label',maju.title);
      (q.pilihan||[]).slice(0,5).forEach(function(p){
        var l=el('label'),x=el('input');x.type=satu?'radio':'checkbox';x.name='ag-p'+i;x.checked=jawab[i].pilih.indexOf(p)>=0;
        x.addEventListener('change',function(){
          if(satu)jawab[i].pilih=[p];else jawab[i].pilih=x.checked?jawab[i].pilih.concat(p):jawab[i].pilih.filter(function(y){return y!==p;});
          maju.disabled=!terisi();
        });
        l.append(x,el('span','',tanpaTitik(p).trim()));f.appendChild(l);
      });
      w.appendChild(f);
      var tx=el('input','ag-teks');tx.type='text';tx.maxLength=200;tx.value=jawab[i].teks;tx.placeholder=(q.pilihan||[]).length?t('Jawaban lain','Something else'):t('Tulis jawaban','Type your answer');tx.setAttribute('aria-label',tx.placeholder);
      tx.addEventListener('input',function(){jawab[i].teks=tx.value;maju.disabled=!terisi();});w.appendChild(tx);
      var k=el('div','ag-kaki');
      if(i)k.appendChild(tombolIkon('kiri',t('Kembali','Back'),function(){i--;lukis();},'ag-biasa'));
      maju.disabled=!terisi();k.appendChild(maju);w.appendChild(k);keBawah();
    }
    w.addEventListener('submit',function(e){
      e.preventDefault();if(!terisi())return;
      if(i<daftar.length-1){i++;lukis();return;}
      selesai(daftar.map(function(q,n){return {pertanyaan:q.judul,jawaban:jawab[n].pilih.concat(jawab[n].teks.trim()||[]).join(', ')};}));
    });
    w.beres=function(r){
      w.replaceChildren(el('h3','',t('Jawaban terkirim','Answer sent')));
      r.forEach(function(x){w.appendChild(el('p','ag-ket',tanpaTitik(x.pertanyaan).trim().replace(/([^?])$/,'$1,')+' '+x.jawaban));});
    };
    lukis();return w;
  }

  function pikiran(){
    var w=el('div','ag-pikir'),kepala=el('div'),kisi=el('span','ag-kisi'),lb=el('span','ag-kilau',t('Berpikir','Thinking')),dt=el('span','ag-detik'),mulai=performance.now(),jeda=0,jedaMulai=0;
    for(var i=0;i<9;i++){var k=el('i');k.style.animationDelay=((i%3)+(2-Math.floor(i/3)))*120+'ms';kisi.appendChild(k);}
    dt.setAttribute('aria-hidden','true');kepala.append(kisi,lb,dt);
    var lk=el('div','ag-langkah'),ol=el('ol');lk.appendChild(ol);w.append(kepala,lk);
    function lama(){return Math.max(0,(performance.now()-mulai-jeda-(jedaMulai?performance.now()-jedaMulai:0))/1000);}
    var jam=setInterval(function(){dt.textContent=lama().toLocaleString(EN()?'en-GB':'id-ID',{minimumFractionDigits:1,maximumFractionDigits:1})+t(' dtk',' s');},100);
    return {el:w,
      langkah:function(s){
        var li=el('li','ag-kini');li.append(el('span','ag-putar'),el('span','',s));ol.appendChild(li);keBawah();
        return function(info){if(!li.classList.contains('ag-kini'))return;li.classList.remove('ag-kini');li.querySelectorAll('small').forEach(function(x){x.remove();});li.firstChild.replaceWith(ikon('cek'));if(info)li.appendChild(el('small','',info));};
      },
      kabar:function(s){var li=ol.querySelector('.ag-kini');if(!li)return;var k=li.querySelector('small');if(!k)li.appendChild(k=el('small'));k.textContent=s;},
      jeda:function(b){if(b)jedaMulai=performance.now();else if(jedaMulai){jeda+=performance.now()-jedaMulai;jedaMulai=0;}},
      selesai:function(){
        clearInterval(jam);var n=Math.max(1,Math.round(lama()));
        var b=el('button','',t('Berpikir ','Thought for ')+n+t(' detik',' s'));b.type='button';b.setAttribute('aria-expanded','false');b.appendChild(ikon('bawah'));
        kepala.replaceWith(b);lk.classList.add('ag-lipat');
        b.addEventListener('click',function(){var o=lk.classList.toggle('ag-lipat');b.setAttribute('aria-expanded',String(!o));if(!o)setTimeout(keBawah,320);});
      },
      buang:function(){clearInterval(jam);w.remove();}
    };
  }

  function pangkas(){
    var awal=function(c){return c.role==='user'&&c.parts.some(function(p){return p.text;});};
    while(isi.length>26||JSON.stringify(isi).length>40000){
      var n=1;while(n<isi.length&&!awal(isi[n]))n++;
      if(n>=isi.length)break;
      isi=isi.slice(n);
    }
  }
  function panggil(kini,sinyal,rumit,kabar){
    var batas=new AbortController(),stop=function(){batas.abort();},badan=JSON.stringify({isi:kini,model:model,bahasa:inggris?'en':'id'});
    sinyal.addEventListener('abort',stop);
    return new Promise(function(ok,gagal){
      var jalan=0,cadangan,waktu,usai=false,ulangi=0,kali=0,antre=false;
      function tutupi(){usai=true;clearTimeout(cadangan);clearTimeout(waktu);sinyal.removeEventListener('abort',stop);}
      function coba(){
        jalan++;kali++;if(kali>1)kabar(t('Gemini ramai, mencoba lagi','Gemini is busy, retrying'));
        fetch(ALAMAT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:badan,signal:batas.signal})
          .then(function(r){if(!r.ok)throw new Error('sibuk');return r.json();})
          .then(function(j){if(!j||!j.ok)throw new Error((j&&j.kode)||'gagal');if(usai)return;tutupi();stop();model=j.model||UTAMA;ok(j.isi);})
          .catch(function(e){
            jalan--;if(usai||(jalan&&!sinyal.aborted))return;
            if(!sinyal.aborted&&ulangi<2&&/^(sibuk|kosong|gagal)$/.test(e&&e.message)){ulangi++;clearTimeout(cadangan);cadangan=setTimeout(function(){coba();jadwal(10000);},2500*ulangi);return;}
            if(!sinyal.aborted&&!antre&&e&&e.message==='kuota'){antre=true;clearTimeout(cadangan);clearTimeout(waktu);kabar(t('Menunggu giliran','Waiting for a turn'));cadangan=setTimeout(coba,(62-new Date().getSeconds())*1000);waktu=setTimeout(habis,100000);return;}
            tutupi();gagal(e);
          });
      }
      function habis(){if(usai)return;tutupi();stop();gagal(new Error('sibuk'));}
      function jadwal(m){cadangan=setTimeout(function(){if(usai||kali>=(rumit?5:4))return;coba();jadwal(m<9000?9000:12000);},m);}
      coba();
      jadwal(rumit?9000:6000);
      waktu=setTimeout(habis,rumit?65000:45000);
    });
  }
  function pesanGagal(k){
    if(k==='kuota')return t('Sedang banyak yang bertanya, coba lagi satu menit lagi','Many people are asking right now, try again in a minute');
    if(k==='terlalu_panjang')return t('Obrolannya sudah panjang, mulai obrolan baru','This chat is too long, start a new one');
    if(k==='belum_ada_kunci'||k==='kunci_salah')return t('Tanya AI sedang tidak aktif','Ask AI is currently unavailable');
    if(k==='sibuk')return t('Gemini sedang ramai, coba lagi sebentar lagi','Gemini is busy, try again in a moment');
    return t('Jawaban belum bisa diambil, cek sambungan internet','Could not get an answer, check your connection');
  }

  function kirim(tanya,ulang){
    if(sibuk)return;
    if(log.querySelector('.ag-sambut'))log.replaceChildren();
    log.querySelectorAll('.ag-ulangi').forEach(function(b){b.remove();});
    if(ulang&&riwayat.length>1){
      var n=isi.length-1;while(n>0&&!(isi[n].role==='user'&&isi[n].parts.some(function(p){return p.text;})))n--;
      isi=isi.slice(0,n);riwayat=riwayat.slice(0,-2);
    }
    if(model!==UTAMA){
      isi=isi.map(function(c){return {role:c.role,parts:c.parts.map(function(p){var b=Object.assign({},p);delete b.thoughtSignature;if(b.functionCall)b.thoughtSignature='skip_thought_signature_validator';return b;})};});
      model=UTAMA;
    }
    pangkas();
    var ctl=sibuk=new AbortController(),letak=isi.length,kini=isi,rumit=RUMIT.test(tanya)||tanya.length>110||(tanya.match(/\?/g)||[]).length>1,lengkap=tanya.length<60&&riwayat.length>1?riwayat[riwayat.length-2].s+' '+tanya:tanya,kartu=[],halaman=null;
    if(!ulang)log.appendChild(el('div','ag-saya',tanya));
    var pk=pikiran();log.appendChild(pk.el);tombolKirim();keBawah(true);
    var beres=pk.langkah(t('Memahami pertanyaan','Understanding the question'));
    var hidup=function(){return sibuk===ctl;};

    var dibaca=[];
    function putaran(ke){
      return panggil(kini,ctl.signal,rumit,pk.kabar).then(function(m){
        if(!hidup())throw new Error('batal');
        beres();kini=kini.concat(m);
        var minta=m.parts.filter(function(p){return p.functionCall;}).map(function(p){return p.functionCall;});
        if(!minta.length){
          var hs=bersihkan(m.parts.filter(function(p){return p.text&&!p.thought;}).map(function(p){return p.text;}).join(''));
          if(hs)kini=kini.slice(0,-1).concat({role:'model',parts:[{text:hs}]});
          return hs;
        }
        if(ke>=6)throw new Error('gagal');
        return minta.reduce(function(antre,f){return antre.then(function(hs){
          if(!hidup())throw new Error('batal');
          var a=f.args||{},al=Object.prototype.hasOwnProperty.call(ALAT,f.name)?ALAT[f.name]:null,kerja;
          if(f.name==='baca_panduan')dibaca.push(a.halaman);
          var sls=pk.langkah(al?al.teks(a):t('Menyiapkan data','Preparing data'));
          if(!al)kerja=Promise.resolve({hasil:{galat:'alat tidak ada'},info:''});
          else if(f.name==='tanya_petani')kerja=tanyaPetani(a,pk,ctl);
          else kerja=al.jalan(a).catch(function(){return {hasil:{galat:'data tidak bisa dibaca sekarang'},info:t('gagal','failed')};});
          return kerja.then(function(r){
            sls(r.info);if(r.kartu&&r.kartu.baris.length&&kartu.length<2)kartu.push(r.kartu);if(r.halaman)halaman=r.halaman;
            var fr={name:f.name,response:r.hasil};if(f.id)fr.id=f.id;
            hs.push({functionResponse:fr});return hs;
          });
        });},Promise.resolve([])).then(function(hs){
          if(!hidup())throw new Error('batal');
          kini=kini.concat({role:'user',parts:hs});
          beres=pk.langkah(t('Menyusun jawaban','Writing the answer'));
          return putaran(ke+1);
        });
      });
    }

    konteks().then(function(k){
      if(!hidup())throw new Error('batal');
      return panduanUntuk(lengkap).reduce(function(antre,h){return antre.then(function(k){
        if(!hidup())throw new Error('batal');
        dibaca.push(h);var a={halaman:h},sls=pk.langkah(ALAT.baca_panduan.teks(a));
        return ALAT.baca_panduan.jalan(a).then(function(r){sls(r.info);return k+'\nPANDUAN SITUS '+HAL[h][0]+'\n'+r.hasil.isi;},function(){sls(t('gagal','failed'));return k;});
      });},Promise.resolve(k));
    }).then(function(k){
      if(!hidup())throw new Error('batal');
      var sls=rumit?pk.langkah(t('Mengumpulkan data terkait','Gathering related data')):null;
      inggris=/\b(what|how|why|when|where|which|who|is|are|can|should|does|the)\b/i.test(tanya)&&!/\b(apa|berapa|bagaimana|gimana|kenapa|kapan|yang|di|dan|saya|ini|untuk|harga|cara)\b/i.test(tanya)||EN()&&!/\b(apa|berapa|bagaimana|gimana|kenapa|kapan|yang|saya)\b/i.test(tanya);
      return dataTerkait(lengkap,rumit).then(function(x){if(sls)sls(x.length?x.length+t(' sumber',' sources'):'');return k+x.join('')+(rumit?'\n'+MENDALAM:'');});
    }).then(function(k){
      if(!hidup())throw new Error('batal');
      kini=isi.concat({role:'user',parts:[{text:k},{text:'Pertanyaan pengunjung: '+tanya+(inggris?'\nTulis seluruh jawaban dalam bahasa Inggris':'')}]});
      return putaran(1);
    }).then(function(s){
      if(!hidup())return;
      var ph=pisah(s);s=ph.teks;
      if(!s)throw new Error('kosong');
      log.querySelectorAll('.ag-lanjut').forEach(function(x){x.remove();});
      isi=kini.slice();isi[letak]={role:'user',parts:[{text:tanya}]};riwayat.push({s:tanya},{a:s});sibuk=null;simpan();pk.selesai();
      kartu.forEach(function(k){log.appendChild(kartuData(k));});
      var w=jawaban(s,true);log.appendChild(w);tombolKirim();keJawab();
      setTimeout(function(){
        if(!w.isConnected)return;
        if(halaman)log.appendChild(kartuHalaman(halaman));
        var ak=aksi(s,tanya);if(sibuk)ak.querySelector('.ag-ulangi').remove();
        w.after(ak);
        if(ph.lanjut.length&&!sibuk)log.appendChild(lanjutan(ph.lanjut));
        rujukan(ph.sumber.filter(function(x){return !/^(harga-resmi|cpo)$/.test(x)||/Rp ?\d|RM/.test(s);}),s,tanya,dibaca).then(function(r){if(r&&w.isConnected)w.after(r);});
        keJawab();
      },+w.dataset.lama);
    }).catch(function(e){
      var lepas=!hidup(),henti=ctl.signal.aborted;
      pk.buang();if(lepas)return;
      sibuk=null;tunggu=null;tombolKirim();
      log.querySelectorAll('form.ag-kartu').forEach(function(x){x.remove();});
      var g=el('div','ag-gagal',henti?t('Dihentikan','Stopped'):pesanGagal(e&&e.message));
      g.appendChild(tombolIkon('ulang',t('Coba lagi','Try again'),function(){if(sibuk)return;g.remove();kirimLagi(tanya);},'ag-biasa'));
      log.appendChild(g);keBawah(true);
      if(!henti)jawabData(tanya).then(function(s){if(s&&g.isConnected){g.before(jawaban(s,true));keBawah(true);}});
    });
  }
  function jawabData(s){
    if(!/harga|price/i.test(s)||!/tbs|sawit|buah|cpo|ffb/i.test(s))return Promise.resolve('');
    return Promise.all([wilayah(s),data()]).then(function(x){
      var b=x[1].resmi.filter(function(r){return x[0].indexOf(r.provinsi)>=0;}).map(function(r){return '- '+r.provinsi+(r.wilayah?' '+r.wilayah:'')+' **'+rp(r.harga)+'** per kg, '+r.periode;});
      if(/cpo/i.test(s)){var c=x[1].cpo.filter(function(r){return r.kpbn;}).sort(function(a,b){return a.tanggal<b.tanggal?1:-1;})[0];if(c)b.push('- CPO KPBN **'+rp(c.kpbn)+'** per kg, '+tgl(c.tanggal));}
      return b.length?t('Gemini belum menjawab, ini harga dari data situs','Gemini has not answered, here are prices from the site data')+'\n'+b.join('\n'):'';
    }).catch(function(){return '';});
  }
  function kirimLagi(s){
    var b=log.querySelectorAll('.ag-saya'),x=b[b.length-1];if(x&&x.textContent===s)x.remove();
    kirim(s);
  }
  function tanyaPetani(a,pk,ctl){
    var d=(Array.isArray(a.pertanyaan)?a.pertanyaan:[]).filter(function(q){return q&&q.judul;}).slice(0,3);
    if(!d.length)return Promise.resolve({hasil:{galat:'pertanyaan kosong'},info:''});
    return new Promise(function(ok,gagal){
      var k,usai=function(r,hasil){tunggu=null;pk.jeda(false);k.beres(r);log.appendChild(pk.el);tombolKirim();keBawah(true);ok({hasil:hasil,info:''});};
      k=kartuTanya(d,function(r){usai(r,{jawaban:r});});
      tunggu=function(s){k.remove();tunggu=null;pk.jeda(false);log.appendChild(pk.el);tombolKirim();keBawah(true);ok({hasil:{jawaban_bebas:s},info:''});};
      ctl.signal.addEventListener('abort',function(){gagal(new Error('batal'));});
      pk.jeda(true);log.appendChild(k);tombolKirim();keBawah(true);
    });
  }

  var dgr=null;
  function hentiDengar(){if(!dgr)return;var d=dgr;dgr=null;try{d.rec.abort();}catch(e){}d.el.remove();}
  function dengar(){
    if(dgr||(sibuk&&!tunggu))return;
    diam();
    var w=el('div','ag-dengar'),j=el('strong','',t('Mendengarkan','Listening')),p=el('p','',t('Silakan bicara','Go ahead and speak')),o=bola(216,true),bb=el('div','ag-bola'),k=el('div','ag-kaki');
    var rec=new Suara(),hasil='',galat='';rec.lang=EN()?'en-US':'id-ID';rec.interimResults=true;
    bb.appendChild(o.c);p.setAttribute('aria-live','polite');
    k.append(tombolIkon('tutup',t('Batal','Cancel'),hentiDengar,'ag-biasa'),tombolIkon('cek',t('Selesai','Done'),function(){try{rec.stop();}catch(e){}},'ag-utama'));
    w.append(j,p,bb,k);panel.appendChild(w);o.mulai();
    var ini=dgr={rec:rec,el:w};
    rec.onspeechstart=function(){o.tuju=1;};rec.onspeechend=function(){o.tuju=0;};
    rec.onresult=function(e){hasil='';for(var i=0;i<e.results.length;i++)hasil+=e.results[i][0].transcript;p.textContent=hasil;};
    rec.onerror=function(e){galat=e.error;};
    rec.onend=function(){
      if(dgr!==ini)return;
      hasil=hasil.trim().slice(0,1000);
      if(hasil){hentiDengar();if(tunggu){log.appendChild(el('div','ag-saya',hasil));tunggu(hasil);}else kirim(hasil);return;}
      o.set(false);j.textContent=t('Belum terdengar','Nothing heard');
      p.textContent=/not-allowed|service/.test(galat)?t('Izinkan mikrofon di peramban, atau tulis pertanyaannya','Allow the microphone in your browser, or type your question'):galat==='audio-capture'?t('Mikrofon tidak ditemukan, tulis saja pertanyaannya','No microphone found, type your question instead'):galat==='network'||galat==='language-not-supported'?t('Peramban ini belum bisa mengenali suara, tulis saja pertanyaannya','This browser cannot recognise speech, type your question instead'):t('Coba lagi atau tulis pertanyaannya','Try again or type your question');
      k.replaceChildren(tombolIkon('tulis',t('Tulis saja','Type instead'),function(){hentiDengar();kotak.focus();},'ag-biasa'),tombolIkon('ulang',t('Coba lagi','Try again'),function(){hentiDengar();dengar();},'ag-utama'));
    };
    try{rec.start();}catch(e){hentiDengar();}
  }

  namai();document.addEventListener('gk:lang',namai);
})();
