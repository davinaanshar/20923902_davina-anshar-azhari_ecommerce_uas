// js/product.js
document.addEventListener("DOMContentLoaded", () => {
  const buyBtn = document.querySelector(".buy-btn");

  if (buyBtn) {
    buyBtn.addEventListener("click", () => {
      const name = buyBtn.dataset.name;
      const price = Number(buyBtn.dataset.price);
      const image = buyBtn.dataset.image;

      // Ambil keranjang lama dari localStorage
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      // Tambahkan produk baru
      cart.push({ name, price, image });

      // Simpan kembali ke localStorage
      localStorage.setItem("cart", JSON.stringify(cart));

      // Kasih notifikasi
      alert(`${name} ditambahkan ke keranjang!`);

      // Arahkan ke halaman keranjang
      window.location.href = "cart.html";
    });
  }
});
