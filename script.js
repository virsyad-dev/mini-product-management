const products = [
  {
    id: 1,
    name: "Laptop",
    price: 10000000,
    stock: 5,
  },
  {
    id: 2,
    name: "Mouse",
    price: 200000,
    stock: 15,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 500000,
    stock: 8,
  },
];

let currentEditId = null;

function displayProduct() {
  const productList = document.getElementById("product-list");

  productList.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
        <h3>${product.name}</h3>
        <p>Price: Rp.${product.price}</p>
        <p>Stock: ${product.stock}</p>
        <button class="btn-edit" onclick="editProduct(${product.id})">Edit</button>
    `;

    productList.appendChild(card);
  });
}

function totalProduct() {
  const totalStocks = products.reduce(
    (sum, product) => (sum += product.stock),
    0,
  );

  document.getElementById("total-stock").textContent = totalStocks;
}

function editProduct(id) {
  const product = products.find((product) => product.id == id);

  if (product) {
    document.getElementById("input-name").value = product.name;
    document.getElementById("input-price").value = product.price;
    document.getElementById("input-stock").value = product.stock;
  }

  currentEditId = id;

  productForm.querySelector("button[type='submit']").textContent =
    "Simpan Perubahan";
}

const productForm = document.getElementById("product-form");

productForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameInput = document.getElementById("input-name").value;
  const priceInput = parseInt(document.getElementById("input-price").value);
  const stockInput = parseInt(document.getElementById("input-stock").value);

  if (currentEditId != null) {
    const productIndex = products.findIndex(
      (product) => product.id === currentEditId,
    );

    if (productIndex !== -1) {
      products[productIndex].name = nameInput;
      products[productIndex].price = priceInput;
      products[productIndex].stock = stockInput;
    }

    currentEditId = null;
    productForm.querySelector("button[type='submit']").textContent =
      "Tambah Produk";
  } else {
    const newProduct = {
      id: products.length + 1,
      name: nameInput,
      price: priceInput,
      stock: stockInput,
    };

    products.push(newProduct);
  }

  displayProduct();
  totalProduct();
});

displayProduct();
totalProduct();
