// ============================================================
//  BAZA.JS — MediShop uchun yagona ma'lumotlar ombori
//  LocalStorage asosida ishlaydi
// ============================================================

const BAZA = (() => {

  // ── Default dorilar ────────────────────────────────────────
  const DEFAULT_DORILAR = [
    {
      id: 1,
      nomi: "Paracetamol 500mg",
      kategoriya: "Og'riq qoldiruvchi",
      narx: 8500,
      ishlab_chiqarilgan: "2024-01",
      muddati: "2026-01",
      ishlab_chiqaruvchi: "Pharmstandard",
      tavsif: "Tana haroratini tushiradi, og'riqni kamaytiradi. Kattalar uchun kuniga 3-4 marta 1-2 ta.",
      rasm: "https://img.icons8.com/color/200/pill.png",
      mavjud: true,
      qoldiq: 120
    },
    {
      id: 2,
      nomi: "Amoxicillin 250mg",
      kategoriya: "Antibiotik",
      narx: 22000,
      ishlab_chiqarilgan: "2024-03",
      muddati: "2026-03",
      ishlab_chiqaruvchi: "Synthesis",
      tavsif: "Keng spektrli antibiotik. Faqat shifokor ruxsati bilan qabul qiling.",
      rasm: "https://img.icons8.com/color/200/capsule.png",
      mavjud: true,
      qoldiq: 85
    },
    {
      id: 3,
      nomi: "Vitamin C 1000mg",
      kategoriya: "Vitamin",
      narx: 15000,
      ishlab_chiqarilgan: "2024-05",
      muddati: "2026-05",
      ishlab_chiqaruvchi: "Bayer",
      tavsif: "Immunitetni mustahkamlaydi. Kuniga 1 ta effervescent tabletka.",
      rasm: "https://img.icons8.com/color/200/vitamins.png",
      mavjud: true,
      qoldiq: 200
    },
    {
      id: 4,
      nomi: "Ibuprofen 400mg",
      kategoriya: "Yallig'lanishga qarshi",
      narx: 12500,
      ishlab_chiqarilgan: "2023-11",
      muddati: "2025-11",
      ishlab_chiqaruvchi: "Abbott",
      tavsif: "Yallig'lanish va og'riqni kamaytiradi. Ovqat bilan birga qabul qiling.",
      rasm: "https://img.icons8.com/color/200/tablets.png",
      mavjud: true,
      qoldiq: 60
    },
    {
      id: 5,
      nomi: "Loratadine 10mg",
      kategoriya: "Allergiya",
      narx: 18000,
      ishlab_chiqarilgan: "2024-02",
      muddati: "2026-02",
      ishlab_chiqaruvchi: "Schering",
      tavsif: "Allergiya alomatlarini bartaraf etadi. Uyqu qoldirmaydi.",
      rasm: "https://img.icons8.com/color/200/pill-2.png",
      mavjud: true,
      qoldiq: 45
    },
    {
      id: 6,
      nomi: "Omeprazole 20mg",
      kategoriya: "Hazm tizimi",
      narx: 25000,
      ishlab_chiqarilgan: "2024-04",
      muddati: "2026-04",
      ishlab_chiqaruvchi: "AstraZeneca",
      tavsif: "Oshqozon kislotasini kamaytiradi. Ovqatdan 30 daqiqa oldin qabul qiling.",
      rasm: "https://img.icons8.com/color/200/medicine.png",
      mavjud: true,
      qoldiq: 75
    },
    {
      id: 7,
      nomi: "Metformin 500mg",
      kategoriya: "Diabet",
      narx: 9000,
      ishlab_chiqarilgan: "2024-01",
      muddati: "2026-01",
      ishlab_chiqaruvchi: "Teva",
      tavsif: "Qon shakari darajasini normallashtiradi. Shifokor nazoratida.",
      rasm: "https://img.icons8.com/color/200/syringe.png",
      mavjud: false,
      qoldiq: 0
    },
    {
      id: 8,
      nomi: "Aspirin 100mg",
      kategoriya: "Yurak-tomir",
      narx: 7500,
      ishlab_chiqarilgan: "2024-06",
      muddati: "2026-06",
      ishlab_chiqaruvchi: "Bayer",
      tavsif: "Qon ivishini oldini oladi. Kunlik profilaktika uchun.",
      rasm: "https://img.icons8.com/color/200/pill.png",
      mavjud: true,
      qoldiq: 300
    }
  ];

  // ── LocalStorage kalitlari ─────────────────────────────────
  const KEYS = {
    DORILAR: 'medishop_dorilar',
    ZAKAZLAR: 'medishop_zakazlar',
    SAVATCHA: 'medishop_savatcha',
    ADMIN_PAROL: 'medishop_admin_parol'
  };

  // ── Initsializatsiya ───────────────────────────────────────
  function init() {
    if (!localStorage.getItem(KEYS.DORILAR)) {
      localStorage.setItem(KEYS.DORILAR, JSON.stringify(DEFAULT_DORILAR));
    }
    if (!localStorage.getItem(KEYS.ZAKAZLAR)) {
      localStorage.setItem(KEYS.ZAKAZLAR, JSON.stringify([]));
    }
    if (!localStorage.getItem(KEYS.SAVATCHA)) {
      localStorage.setItem(KEYS.SAVATCHA, JSON.stringify([]));
    }
    if (!localStorage.getItem(KEYS.ADMIN_PAROL)) {
      localStorage.setItem(KEYS.ADMIN_PAROL, 'admin123');
    }
  }

  // ── Dorilar CRUD ──────────────────────────────────────────
  function getDorilar() {
    return JSON.parse(localStorage.getItem(KEYS.DORILAR)) || [];
  }

  function getDori(id) {
    return getDorilar().find(d => d.id === id) || null;
  }

  function qoshDori(dori) {
    const dorilar = getDorilar();
    const yangi = {
      ...dori,
      id: Date.now(),
      mavjud: dori.qoldiq > 0
    };
    dorilar.push(yangi);
    localStorage.setItem(KEYS.DORILAR, JSON.stringify(dorilar));
    return yangi;
  }

  function yangilaDori(id, yangilar) {
    const dorilar = getDorilar();
    const idx = dorilar.findIndex(d => d.id === id);
    if (idx === -1) return null;
    dorilar[idx] = { ...dorilar[idx], ...yangilar, mavjud: (yangilar.qoldiq ?? dorilar[idx].qoldiq) > 0 };
    localStorage.setItem(KEYS.DORILAR, JSON.stringify(dorilar));
    return dorilar[idx];
  }

  function ochirDori(id) {
    const dorilar = getDorilar().filter(d => d.id !== id);
    localStorage.setItem(KEYS.DORILAR, JSON.stringify(dorilar));
  }

  // ── Zakazlar ──────────────────────────────────────────────
  function getZakazlar() {
    return JSON.parse(localStorage.getItem(KEYS.ZAKAZLAR)) || [];
  }

  function qoshZakaz(zakaz) {
    const zakazlar = getZakazlar();
    const yangi = {
      ...zakaz,
      id: 'ZK-' + Date.now(),
      sana: new Date().toISOString(),
      holat: 'yangi'
    };
    zakazlar.unshift(yangi);
    localStorage.setItem(KEYS.ZAKAZLAR, JSON.stringify(zakazlar));
    // Qoldiqni kamaytir
    zakaz.mahsulotlar.forEach(item => {
      const dori = getDori(item.id);
      if (dori) yangilaDori(item.id, { qoldiq: Math.max(0, dori.qoldiq - item.miqdor) });
    });
    return yangi;
  }

  function yangilaZakazHolat(id, holat) {
    const zakazlar = getZakazlar();
    const idx = zakazlar.findIndex(z => z.id === id);
    if (idx === -1) return null;
    zakazlar[idx].holat = holat;
    localStorage.setItem(KEYS.ZAKAZLAR, JSON.stringify(zakazlar));
    return zakazlar[idx];
  }

  function ochirZakaz(id) {
    const zakazlar = getZakazlar().filter(z => z.id !== id);
    localStorage.setItem(KEYS.ZAKAZLAR, JSON.stringify(zakazlar));
  }

  // ── Savatcha ──────────────────────────────────────────────
  function getSavatcha() {
    return JSON.parse(localStorage.getItem(KEYS.SAVATCHA)) || [];
  }

  function savatchaQosh(doriId, miqdor = 1) {
    const savatcha = getSavatcha();
    const mavjud = savatcha.find(s => s.id === doriId);
    if (mavjud) {
      mavjud.miqdor += miqdor;
    } else {
      const dori = getDori(doriId);
      if (!dori) return;
      savatcha.push({ id: doriId, nomi: dori.nomi, narx: dori.narx, rasm: dori.rasm, miqdor });
    }
    localStorage.setItem(KEYS.SAVATCHA, JSON.stringify(savatcha));
  }

  function savatchaOchir(doriId) {
    const savatcha = getSavatcha().filter(s => s.id !== doriId);
    localStorage.setItem(KEYS.SAVATCHA, JSON.stringify(savatcha));
  }

  function savatchaTozala() {
    localStorage.setItem(KEYS.SAVATCHA, JSON.stringify([]));
  }

  function savatchaMiqdorYangilashtir(doriId, miqdor) {
    const savatcha = getSavatcha();
    const item = savatcha.find(s => s.id === doriId);
    if (item) {
      if (miqdor <= 0) return savatchaOchir(doriId);
      item.miqdor = miqdor;
      localStorage.setItem(KEYS.SAVATCHA, JSON.stringify(savatcha));
    }
  }

  // ── Admin autentifikatsiya ────────────────────────────────
  function adminKirish(parol) {
    return localStorage.getItem(KEYS.ADMIN_PAROL) === parol;
  }

  function parolYangilashtir(yangiParol) {
    localStorage.setItem(KEYS.ADMIN_PAROL, yangiParol);
  }

  // ── Statistika ───────────────────────────────────────────
  function getStatistika() {
    const dorilar = getDorilar();
    const zakazlar = getZakazlar();
    const bugungi = new Date().toDateString();

    return {
      jami_dorilar: dorilar.length,
      mavjud_dorilar: dorilar.filter(d => d.mavjud).length,
      jami_zakazlar: zakazlar.length,
      yangi_zakazlar: zakazlar.filter(z => z.holat === 'yangi').length,
      bugungi_zakazlar: zakazlar.filter(z => new Date(z.sana).toDateString() === bugungi).length,
      jami_daromad: zakazlar
        .filter(z => z.holat === 'yetkazildi')
        .reduce((s, z) => s + (z.jami || 0), 0),
      oz_qolgan: dorilar.filter(d => d.qoldiq > 0 && d.qoldiq < 20).length
    };
  }

  // ── Kategoriyalar ────────────────────────────────────────
  function getKategoriyalar() {
    const dorilar = getDorilar();
    return [...new Set(dorilar.map(d => d.kategoriya))];
  }

  // ── Export ───────────────────────────────────────────────
  init();

  return {
    getDorilar, getDori, qoshDori, yangilaDori, ochirDori,
    getZakazlar, qoshZakaz, yangilaZakazHolat, ochirZakaz,
    getSavatcha, savatchaQosh, savatchaOchir, savatchaTozala, savatchaMiqdorYangilashtir,
    adminKirish, parolYangilashtir,
    getStatistika, getKategoriyalar
  };

})();

// Global e'lon qil
window.BAZA = BAZA;
