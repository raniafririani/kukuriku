// ============================================================
// DATA MENU KUKURIKU
// Tinggal tambah/edit/hapus item di sini kalau menu berubah.
// "sizes" bisa punya lebih dari satu ukuran (M/L) atau cuma "Reguler".
// ============================================================

const MENU = {
  "Main Menu": [
    {
      id: "riku-original",
      name: "Chicken Riku Original",
      desc: "Nasi Chicken Riku Original with Scramble Egg & Kailan Crispy",
      badge: "Best Seller",
      image: "https://raniafririani.github.io/kukuriku/assets/menu-original.png",
      sizes: { "M": 26000, "L": 30000 }
    },
    {
      id: "riku-spicy",
      name: "Chicken Riku Spicy",
      desc: "Nasi Chicken Riku Spicy with Kailan Crispy",
      badge: "Best Seller",
      image: "https://raniafririani.github.io/kukuriku/assets/menu-spicy.png",
      sizes: { "M": 26000, "L": 30000 }
    },
    {
      id: "riku-cheese",
      name: "Chicken Riku Cheese Sauce",
      desc: "Nasi Chicken Riku Cheese Sauce with Kailan Crispy",
      badge: "",
      image: "https://raniafririani.github.io/kukuriku/assets/menu-cheese.png",
      sizes: { "M": 27000, "L": 31000 }
    },
    {
      id: "riku-lemon",
      name: "Chicken Riku Lemon Herbs Blackpepper",
      desc: "Nasi Chicken Riku Lemon Herbs Blackpepper with Kailan Crispy",
      badge: "",
      image: "https://raniafririani.github.io/kukuriku/assets/menu-lemon.png",
      sizes: { "M": 26000, "L": 30000 }
    },
    {
      id: "riku-cabe-ijo",
      name: "Chicken Riku Sambal Cabe Ijo",
      desc: "Nasi Chicken Riku Geprek with Sambal Cabe Ijo & Kailan Crispy",
      badge: "Rekomendasi",
      image: "https://raniafririani.github.io/kukuriku/assets/sambal-cabe-ijo.png",
      sizes: { "M": 28000, "L": 31000 }
    },
    {
      id: "riku-geprek",
      name: "Chicken Riku Sambal Geprek",
      desc: "Nasi Chicken Riku Geprek with Sambal Korek & Kailan Crispy",
      badge: "",
      image: "https://raniafririani.github.io/kukuriku/assets/sambal-geprek.png",
      sizes: { "M": 28000, "L": 31000 }
    },
    {
      id: "riku-madura",
      name: "Chicken Riku Sambal Hitam Madura",
      desc: "Nasi Chicken Riku Geprek with Sambal Hitam Madura & Kailan Crispy",
      badge: "Rekomendasi",
      image: "https://raniafririani.github.io/kukuriku/assets/sambal-hitam-madura.png",
      sizes: { "M": 28000, "L": 31000 }
    },
    {
      id: "nasi-katsu",
      name: "Nasi Katsu Riku",
      desc: "Nasi dengan Chicken Katsu Riku",
      badge: "Rekomendasi",
      image: "https://raniafririani.github.io/kukuriku/assets/nasi-katsu-riku.png",
      sizes: { "Reguler": 28000 }
    },
    {
      id: "add-on-kailan",
      name: "Add On Nasi Gurih Kailan",
      desc: "Tambahan nasi gurih & kailan crispy",
      badge: "",
      image: "https://raniafririani.github.io/kukuriku/assets/add-on-nasi-gurih-kailan.png",
      sizes: { "Reguler": 1000 }
    }
  ],

  // ⚠️ PLACEHOLDER — ganti dengan menu Snack & Drink asli kamu
  "Snack & Drink": [
    { id: "es-teh-ghibli", name: "Es Teh Ghibli", desc: "Teh manis segar ala Kukuriku", badge: "", image: "", sizes: { "Reguler": 8000 } },
    { id: "es-jeruk-totoro", name: "Es Jeruk Totoro", desc: "Jeruk peras segar", badge: "", image: "", sizes: { "Reguler": 10000 } },
    { id: "kentang-goreng", name: "Kentang Goreng Kailan", desc: "Kentang goreng renyah", badge: "", image: "", sizes: { "Reguler": 15000 } }
  ],

  // ⚠️ PLACEHOLDER — ganti dengan Ghibli Set Menu asli kamu
  "Ghibli Set Menu": [
    { id: "ghibli-family-set", name: "Ghibli Family Set", desc: "Paket untuk 3-4 orang, cocok untuk sharing", badge: "", image: "", sizes: { "Reguler": 95000 } },
    { id: "ghibli-duo-set", name: "Ghibli Duo Set", desc: "Paket untuk 2 orang", badge: "", image: "", sizes: { "Reguler": 55000 } }
  ]
};
