/* =========================================================
   GunungKebun - ambil data tambahan dari Google Sheet
   Dipakai index.html, cpo.html, harga-resmi.html, berita.html.

   Cara kerja: halaman langsung tampil dengan data bawaan
   (cpo-data.js, harga-resmi-data.js, berita-data.js). Setelah itu
   halaman mencoba membaca tab Google Sheet lewat Apps Script:
     cpo_global  (kolom sama dengan cpo-data.js)
     resmi       (kolom sama dengan harga-resmi-data.js)
     berita      (kolom sama dengan berita-data.js)
   Baris dari Sheet digabung dengan data bawaan. Bila tanggal dan
   provinsi sama, baris Sheet yang dipakai. Jadi di Sheet cukup
   menambah baris baru, tidak perlu menyalin data lama.
   Bila tab belum dibuat atau gagal dimuat, data bawaan tetap tampil.
   ========================================================= */
(function(){
  'use strict';
  var URL_SHEET="https://script.google.com/macros/s/AKfycby7Neph2HMxlhaapyN42YR1pvqowOJ2zbQYBgPSgyM0ClF48KDniDRdolvHHeLP2U80/exec";
  var ANGKA=["harga","harga_lalu","cpo","indeks_k","kpbn","fcpo","rotterdam"];
  var YA=["rekap","sorotan"];
  var cache={};

  function angka(v){
    if(typeof v==="number")return isFinite(v)?v:null;
    var s=String(v==null?"":v).replace(/[^\d.,-]/g,"");
    if(!s)return null;
    if(/,\d{1,2}$/.test(s))s=s.replace(/\./g,"").replace(",",".");
    else if(/\.\d{3}(\D|$)/.test(s)&&!/\.\d{1,2}$/.test(s))s=s.replace(/\./g,"").replace(/,/g,"");
    else s=s.replace(/,/g,"");
    var n=parseFloat(s);return isFinite(n)?n:null;
  }
  function tanggal(v){
    var s=String(v==null?"":v).trim();
    var m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return m[1]+"-"+("0"+m[2]).slice(-2)+"-"+("0"+m[3]).slice(-2);
    m=s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/);if(m)return m[3]+"-"+("0"+m[2]).slice(-2)+"-"+("0"+m[1]).slice(-2);
    var d=new Date(s);return isNaN(d)?s:d.toISOString().slice(0,10);
  }
  /* Apps Script bisa mengirim rows sebagai daftar objek atau daftar baris (baris pertama = judul kolom) */
  function keObjek(rows){
    if(!Array.isArray(rows)||!rows.length)return [];
    var list=rows;
    if(Array.isArray(rows[0])){
      var head=rows[0].map(function(h){return String(h).trim().toLowerCase();});
      list=rows.slice(1).map(function(r){var o={};head.forEach(function(h,i){if(h)o[h]=r[i];});return o;});
    }
    return list.filter(function(o){return o&&Object.keys(o).some(function(k){return String(o[k]==null?"":o[k]).trim()!=="";});}).map(function(o){
      var b={};
      Object.keys(o).forEach(function(k){
        var key=String(k).trim().toLowerCase(),v=o[k];
        if(ANGKA.indexOf(key)>=0)b[key]=angka(v);
        else if(YA.indexOf(key)>=0)b[key]=/^(true|ya|yes|1|benar)$/i.test(String(v).trim());
        else if(key==="tanggal"||key==="tanggal_akhir")b[key]=tanggal(v);
        else b[key]=v==null?"":String(v).trim();
      });
      return b;
    });
  }
  function ambil(tab){
    if(cache[tab])return cache[tab];
    var p=new Promise(function(ok,gagal){
      if(!URL_SHEET||!window.fetch){gagal(new Error("tanpa sheet"));return;}
      var t=setTimeout(function(){gagal(new Error("waktu habis"));},9000);
      fetch(URL_SHEET+"?sheet="+encodeURIComponent(tab)).then(function(r){if(!r.ok)throw new Error("status "+r.status);return r.json();})
        .then(function(j){clearTimeout(t);if(!j||j.error||!Array.isArray(j.rows))throw new Error((j&&j.error)||"format");ok(keObjek(j.rows));})
        .catch(function(e){clearTimeout(t);gagal(e);});
    });
    cache[tab]=p;return p;
  }
  /* gabungkan data bawaan dan data Sheet. kunci(b) menentukan baris yang dianggap sama */
  function gabung(bawaan,tambahan,kunci){
    var peta={},urut=[];
    (bawaan||[]).concat(tambahan||[]).forEach(function(b){
      var k=kunci(b);if(!(k in peta))urut.push(k);peta[k]=b;
    });
    return urut.map(function(k){return peta[k];});
  }
  var KUNCI={
    cpo_global:function(b){return String(b.tanggal);},
    resmi:function(b){return [b.provinsi,b.wilayah||"",String(b.jenis||"").toLowerCase(),b.tanggal_akhir].join("|");},
    berita:function(b){return String(b.url||b.judul);}
  };
  /* gkDariSheet("resmi", dataBawaan).then(function(semua){...}) : hanya dipanggil bila Sheet berisi baris baru */
  window.gkDariSheet=function(tab,bawaan){
    return ambil(tab).then(function(rows){
      if(!rows.length)throw new Error("tab "+tab+" kosong");
      return gabung(bawaan,rows,KUNCI[tab]||function(b){return JSON.stringify(b);});
    });
  };
  /* untuk tab lama (tren, pks): coba beberapa nama tab, hasil selalu {rows:[objek]} */
  window.gkTabLama=function(url,nama){
    var i=0;
    function coba(){
      if(i>=nama.length)return Promise.reject(new Error("tab "+nama.join("/")+" tidak ditemukan"));
      var n=nama[i++];
      return fetch(url+"?sheet="+encodeURIComponent(n)).then(function(r){if(!r.ok)throw new Error("status "+r.status);return r.json();})
        .then(function(j){if(!j||j.error||!Array.isArray(j.rows))return coba();var o={};for(var k in j)o[k]=j[k];o.rows=keObjek(j.rows);return o;});
    }
    return coba();
  };
  /* penetapan terbaru tiap provinsi/wilayah/jenis dari daftar riwayat */
  window.gkTerbaru=function(list){
    var m={};
    (list||[]).forEach(function(r){
      if(!r||!r.provinsi||!r.harga)return;
      var k=[r.provinsi,r.wilayah||"",String(r.jenis||"").toLowerCase()].join("|");
      if(!m[k]||String(r.tanggal_akhir)>String(m[k].tanggal_akhir))m[k]=r;
    });
    return Object.keys(m).map(function(k){return m[k];});
  };
})();
