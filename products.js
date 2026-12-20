// ============================================================
//  FILE INI UNTUK DIUBAH SERING: harga dan foto produk.
//  THIS FILE IS THE ONE TO EDIT OFTEN: product prices and pictures.
// ============================================================
//
//  name  : nama produk. Product name. (Nama contoh, ganti dengan produk asli.
//          Example names, replace with your real products.)
//  price : angka rupiah tanpa titik, contoh 25000. Pakai null untuk menampilkan
//          "Tanya harga". Number in rupiah, e.g. 25000. Use null to show "Ask for price".
//  image : alamat foto, contoh "images/klepon.jpg". Taruh foto di folder "images".
//          Pakai "" jika belum ada foto. Hanya pakai foto milik sendiri atau yang
//          Anda punya izin pakainya.
//          Photo path, e.g. "images/klepon.jpg", files go in the "images" folder.
//          Use "" if there is no photo. Only use photos you own or have permission to use.
//  alt   : (opsional) deskripsi foto untuk pembaca layar, dalam dua bahasa.
//          (optional) photo description for screen readers, in both languages.
//  desc  : deskripsi singkat dalam dua bahasa. Tulis hanya hal yang benar tentang
//          produk Anda (bahan, ukuran). Kosongkan "" jika belum ada.
//          Short description in both languages. Write only what is true about your
//          product (ingredients, size). Leave "" if not ready.
//
//  Tambah produk: salin satu blok { ... }, tempel setelah koma.
//  Add a product: copy one { ... } block and paste it after a comma.

const PRODUCTS = {
  desserts: [
    {
      name: "Pudding Klepon",
      price: null,
      image: "",
      alt: { id: "Pudding Klepon", en: "Pudding Klepon" },
      desc: { id: "", en: "" }
    },
    {
      name: "Bolu Pandan",
      price: null,
      image: "",
      alt: { id: "Bolu Pandan", en: "Bolu Pandan" },
      desc: { id: "", en: "" }
    },
    {
      name: "Kolak Pisang",
      price: null,
      image: "",
      alt: { id: "Kolak Pisang", en: "Kolak Pisang" },
      desc: { id: "", en: "" }
    }
  ],

  frozen: [
    {
      name: "Rendang Sapi",
      price: null,
      image: "",
      alt: { id: "Rendang Sapi", en: "Rendang Sapi" },
      desc: { id: "", en: "" }
    },
    {
      name: "Soto Ayam",
      price: null,
      image: "",
      alt: { id: "Soto Ayam", en: "Soto Ayam" },
      desc: { id: "", en: "" }
    },
    {
      name: "Pempek Palembang",
      price: null,
      image: "",
      alt: { id: "Pempek Palembang", en: "Pempek Palembang" },
      desc: { id: "", en: "" }
    }
  ]
};
