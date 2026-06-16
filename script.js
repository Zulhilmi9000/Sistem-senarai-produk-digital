const btnData = document.getElementById("btnData");
const productList = document.getElementById("productList");
const statusBox = document.getElementById("statusBox");

btnData.addEventListener("click", dapatkanDataProduk);

async function dapatkanDataProduk() {

  // Kosongkan data lama sebelum paparkan data baharu
  productList.innerHTML = "";

  // Papar status semasa proses mengambil data
  statusBox.className = "status-box";
  statusBox.textContent = "Sedang mendapatkan data produk...";

  try {

    // Ambil data dari API 
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    // Semak API berjaya bagi respons ke tak
    if (!response.ok) {
      throw new Error("Respons API tidak berjaya.");
    }

    // Tukarkan data JSON kepada objek JavaScript
    const products = await response.json();

    // Semak struktur data dalam Console Browser
    console.log("Struktur data daripada API:", products);

    // tunjuk mesej berjaya
    statusBox.className = "status-box success";
    statusBox.textContent =
      "Data produk berjaya dimuatkan.";

    // Ulang setiap produk dan bina kad maklumat
    products.forEach((product) => {

      const card = document.createElement("article");
      card.className = "product-card";

      card.innerHTML = `
        <div class="avatar">${product.title.charAt(0)}</div>
        <h3>${product.title}</h3>
        <p>${product.body}</p>
      `;

      // Masukkan kad ke dalam halaman
      productList.appendChild(card);
    });

  } catch (error) {

    // kalau ada bug connection atau API gagal
    console.error("Ralat sambungan/API:", error);

    statusBox.className = "status-box error";
    statusBox.textContent =
      "Ralat: Data gagal dimuatkan. Sila semak sambungan internet atau status API.";
  }
}