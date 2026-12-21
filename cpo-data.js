/* =========================================================
   HARGA CPO HARIAN (dipakai cpo.html dan widget "Acuan Pasar CPO"
   di index.html). Tambah baris baru di paling bawah.
   tanggal YYYY-MM-DD, kpbn Rp/kg, kpbn_status deal|WD|tawaran,
   kpbn_lokasi, fcpo RM/ton, rotterdam US$/ton, sumber, sumber_fcpo
   ========================================================= */
const PO="https://palmoilmagazine.com/cpo-price/";
const CPO_HARIAN=[
 {tanggal:"2026-11-19",kpbn:14100,kpbn_status:"tawaran",kpbn_lokasi:"Belawan",fcpo:null,rotterdam:1520,sumber:PO+"2026/11/20/kpbn-inacom-cpo-price-falls-idr-90-to-idr-14100-kg-on-thursday-nov-19-rotterdam-market-also-weakens/",sumber_fcpo:""},
 {tanggal:"2026-11-20",kpbn:13838,kpbn_status:"WD",kpbn_lokasi:"Belawan",fcpo:null,rotterdam:null,sumber:PO+"2026/11/21/kpbn-inacom-cpo-price-falls-to-idr-14008-kg-on-friday-nov-20-dumai-records-highest-bid/",sumber_fcpo:""},
 {tanggal:"2026-11-23",kpbn:13640,kpbn_status:"WD",kpbn_lokasi:"Belawan",fcpo:null,rotterdam:null,sumber:PO+"2026/11/24/kpbn-inacom-cpo-price-falls-2-50-to-idr-13658-kg-on-nov-23-as-malaysia-futures-slide/",sumber_fcpo:""},
 {tanggal:"2026-11-24",kpbn:13400,kpbn_status:"WD",kpbn_lokasi:"Belawan",fcpo:null,rotterdam:1470,sumber:PO+"2026/11/25/kpbn-inacom-cpo-price-falls-by-idr-202-kg-to-idr-13456-on-tuesday-nov-24-rotterdam-vegetable-oil-market-weakens/",sumber_fcpo:""},
 {tanggal:"2026-11-25",kpbn:13636,kpbn_status:"WD",kpbn_lokasi:"Belawan",fcpo:null,rotterdam:1470,sumber:PO+"2026/11/26/kpbn-inacom-cpo-highest-bid-rises-idr-180-to-idr-13636-kg-on-wednesday-nov-25-rotterdam-cpo-hits-us1470-ton/",sumber_fcpo:""},
 {tanggal:"2026-11-26",kpbn:13739,kpbn_status:"WD",kpbn_lokasi:"Dumai",fcpo:null,rotterdam:1450,sumber:PO+"2026/11/27/kpbn-inacom-cpo-tender-withdrawn-at-idr-13739-kg-on-nov-26-rotterdam-prices-fall-us20/",sumber_fcpo:""},
 {tanggal:"2026-11-27",kpbn:14008,kpbn_status:"WD",kpbn_lokasi:"Belawan",fcpo:null,rotterdam:1470,sumber:PO+"2026/11/28/kpbn-inacom-cpo-price-rises-to-idr-14008-kg-on-friday-nov-27-rotterdam-gains-us20/",sumber_fcpo:""},
 {tanggal:"2026-11-30",kpbn:null,kpbn_status:"",kpbn_lokasi:"",fcpo:4266,rotterdam:null,sumber:PO+"2026/12/01/kpbn-inacom-cpo-price-holds-at-idr-14008-kg-on-monday-nov-30-as-malaysia-market-weakens/",sumber_fcpo:""},
 {tanggal:"2026-12-02",kpbn:14125,kpbn_status:"WD",kpbn_lokasi:"Belawan",fcpo:4372,rotterdam:null,sumber:PO+"2026/12/03/kpbn-inacom-cpo-price-withdraws-at-idr-14125-kg-on-wednesday-dec-2-as-malaysian-palm-oil-futures-rally-3/",sumber_fcpo:""},
 {tanggal:"2026-12-03",kpbn:14300,kpbn_status:"deal",kpbn_lokasi:"Belawan",fcpo:4301,rotterdam:null,sumber:PO+"2026/12/04/kpbn-inacom-cpo-price-rises-idr-175-to-idr-14300-kg-while-malaysia-futures-fall-1-65/",sumber_fcpo:""},
 {tanggal:"2026-12-08",kpbn:14108,kpbn_status:"WD",kpbn_lokasi:"Belawan",fcpo:null,rotterdam:1470,sumber:PO+"2026/12/09/kpbn-inacom-cpo-price-withdraws-at-idr-14400-kg-on-tuesday-dec-8-highest-bid-idr-14108/",sumber_fcpo:""},
 {tanggal:"2026-12-09",kpbn:14188,kpbn_status:"WD",kpbn_lokasi:"Dumai",fcpo:null,rotterdam:null,sumber:PO+"2026/12/10/kpbn-inacom-cpo-tender-remains-withdrawn-on-dec-9-2026-as-highest-bid-rises-to-idr-14188-kg/",sumber_fcpo:""},
 {tanggal:"2026-12-10",kpbn:14600,kpbn_status:"deal",kpbn_lokasi:"Belawan",fcpo:4262,rotterdam:1475,sumber:PO+"2026/12/11/kpbn-inacom-cpo-price-rises-idr-150-to-idr-14600-kg-on-thursday-dec-10-rotterdam-cpo-hits-us1475/",sumber_fcpo:"https://www.bernama.com/en/news.php?id=2646566"},
 {tanggal:"2026-12-11",kpbn:14603,kpbn_status:"WD",kpbn_lokasi:"Belawan",fcpo:null,rotterdam:1500,sumber:PO+"2026/12/12/kpbn-inacom-cpo-price-rises-idr-200-to-idr-14800-kg-on-friday-dec-11-rotterdam-cpo-gains-us25-30-tonne/",sumber_fcpo:""},
 {tanggal:"2026-12-14",kpbn:14670,kpbn_status:"WD",kpbn_lokasi:"Belawan",fcpo:null,rotterdam:null,sumber:PO+"2026/12/15/kpbn-inacom-cpo-price-holds-at-idr-14800-kg-on-monday-dec-14-highest-bid-rises-to-idr-14670/",sumber_fcpo:""},
 {tanggal:"2026-12-15",kpbn:14850,kpbn_status:"deal",kpbn_lokasi:"Belawan",fcpo:4314,rotterdam:null,sumber:PO+"2026/12/16/kpbn-inacom-cpo-price-rises-idr-50-to-idr-14850-kg-on-tuesday-dec-15-cpko-dumai-hits-idr-27880/",sumber_fcpo:"https://bernama.com/en/news.php?id=2648533"},
 {tanggal:"2026-12-16",kpbn:15000,kpbn_status:"deal",kpbn_lokasi:"Belawan",fcpo:null,rotterdam:null,sumber:PO+"2026/12/17/kpbn-inacom-cpo-price-rises-idr-150-to-idr-15000-kg-on-wednesday-dec-16-highest-at-belawan-and-dumai/",sumber_fcpo:""},
 {tanggal:"2026-12-17",kpbn:15350,kpbn_status:"deal",kpbn_lokasi:"Belawan",fcpo:4556,rotterdam:null,sumber:PO+"2026/12/18/kpbn-inacom-cpo-price-surges-idr-350-to-idr-15350-kg-on-thursday-dec-17/",sumber_fcpo:"https://www.bernama.com/en/news.php?id=2649429"},
 {tanggal:"2026-12-18",kpbn:15600,kpbn_status:"deal",kpbn_lokasi:"Dumai",fcpo:null,rotterdam:null,sumber:PO+"2026/12/20/kpbn-inacom-cpo-price-rises-idr-250-to-idr-15600-kg-on-friday-dec-18-as-rotterdam-ole-prices-surge/",sumber_fcpo:""}
];
