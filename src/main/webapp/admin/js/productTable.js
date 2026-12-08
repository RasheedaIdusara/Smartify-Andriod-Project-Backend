async function loadProducts() {
    try {
        const res = await fetch("http://localhost:8080/api/products");
        const data = await res.json();

        renderProducts(data);

    } catch (err) {
        console.error(err);
        alert("Error loading products");
    }
}

window.onload = () => {
    loadProducts();
};

function renderProducts(products) {

    const table = document.getElementById("productTable");
    table.innerHTML = "";

    products.forEach(p => {

        const firstImage = p.productImagesUrl?.[0] || "";

        let variantsHTML = "";
        //null check
        if (p.variants && Array.isArray(p.variants)) {
            p.variants.forEach(v => {
                variantsHTML += `
                    <div class="text-xs bg-gray-100 px-2 py-1 rounded mb-1">
                        ${v.ramAndStorage} - $${v.price}
                    </div>
                `;
            });
        } else {
            variantsHTML = `<span class="text-gray-400 text-xs">No variants</span>`;
        }

        table.innerHTML += `
        <div class="product-grid grid grid-cols-6 items-center px-4 py-4 hover:bg-gray-50 transition">

            <!-- Product -->
            <div class="flex items-center gap-3">
                <img src="${firstImage}" class="w-14 h-14 object-cover rounded-lg border"/>
                <div>
                    <div class="font-semibold text-gray-800">${p.productName}</div>
                    <div class="text-xs text-gray-500 line-clamp-1">
                        ${p.productDescription}
                    </div>
                </div>
            </div>

            <!-- Category -->
            <div class="text-sm text-gray-600">${p.categoryId}</div>

            <!-- Brand -->
            <div class="text-sm text-gray-600">${p.brandId}</div>

            <!-- Variants -->
            <div>${variantsHTML}</div>

            <!-- Status -->
            <div>
                <span class="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                    Active
                </span>
            </div>

            <!-- Actions -->
            <div class="flex justify-center gap-2 print-hide">

                <button onclick="editProduct('${p.productId}')"
                    class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm">
                    Edit
                </button>

                <button onclick="deleteProduct('${p.productId}')"
                    class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm">
                    Delete
                </button>

            </div>

        </div>
        `;
    });
}

function deleteProduct(id){

    if(!confirm("Delete this product?")) return;

    fetch(`http://localhost:8080/api/products/${id}`, {
        method: "DELETE"
    })
        .then(res => {
            if(res.ok){
                alert("Deleted");
                loadProducts(); // reload
            } else {
                alert("Error");
            }
        });
}

let currentProductId = null;
let currentProduct = null; //  NEW

function editProduct(id) {

    fetch(`http://localhost:8080/api/products`)
        .then(res => res.json())
        .then(data => {

            const product = data.find(p => p.productId === id);

            currentProductId = id;
            currentProduct = product;

            document.getElementById("editName").value = product.productName;
            document.getElementById("editDescription").value = product.productDescription;
            document.getElementById("editColors").value = product.colors.join(",");

            //NOW modal will open correctly
            document.getElementById("editModal").classList.remove("hidden");
            document.getElementById("editModal").classList.add("flex");
        });
}

function closeModal() {
    document.getElementById("editModal").classList.add("hidden");
}

function updateProduct() {

    const updatedProduct = {
        productId: currentProductId,
        productName: document.getElementById("editName").value,
        productDescription: document.getElementById("editDescription").value,
        colors: document.getElementById("editColors").value.split(","),

        //KEEP OLD VALUES
        brandId: currentProduct.brandId,
        categoryId: currentProduct.categoryId,
        variants: currentProduct.variants,
        productImagesUrl: currentProduct.productImagesUrl
    };

    fetch(`http://localhost:8080/api/products/${currentProductId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedProduct)
    })
        .then(res => res.json())
        .then(data => {
            alert("Product Updated!");
            closeModal();
            loadProducts();
        })
        .catch(err => {
            console.error(err);
            alert("Update failed");
        });
}

function printProducts() {

    const rows = document.querySelectorAll("#productTable > div");

    if (rows.length === 0) {
        alert("No products available to print");
        return;
    }

    // Current Date
    const currentDate = new Date();

    document.getElementById("print-date").textContent =
        "Generated Date: " + currentDate.toLocaleString();

    // Total Products
    document.getElementById("total-products").textContent =
        "Total Products: " + rows.length;

    // Open Print Dialog
    window.print();
}

