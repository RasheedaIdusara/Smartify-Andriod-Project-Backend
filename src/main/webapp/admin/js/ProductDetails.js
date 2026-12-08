function addVariant() {


    const container = document.getElementById("variantContainer");

    const div = document.createElement("div");
    div.className = "grid grid-cols-4 gap-2 mb-2 items-center";

    div.innerHTML = `
    <input placeholder="RAM/Storage (8GB/128GB)" class="ram border p-2 rounded"/>
    <input type="number" placeholder="Price" class="price border p-2 rounded"/>
    <input type="number" placeholder="Stock" class="stock border p-2 rounded"/>
    <button onclick="removeVariant(this)"
            class="bg-red-500 text-white px-3 py-2 rounded">
        ❌
    </button>
`;

    container.appendChild(div);

}


function removeVariant(button) {
    button.parentElement.remove();

}

function validateProduct(product) {

    // basic fields
    if (!product.productName.trim()) {
        alert("Product name is required");
        return false;
    }

    if (!product.productDescription.trim()) {
        alert("Product description is required");
        return false;
    }

    if (!product.categoryId) {
        alert("Please select a category");
        return false;
    }

    if (!product.brandId) {
        alert("Please select a brand");
        return false;
    }

    // colors validation
    if (product.colors.length === 0) {
        alert("Please enter at least one color");
        return false;
    }

    // images validation
    if (product.productImagesUrl.length === 0) {
        alert("Please add at least one image URL");
        return false;
    }

    // variants validation
    if (product.variants.length === 0) {
        alert("Add at least one variant");
        return false;
    }

    for (let i = 0; i < product.variants.length; i++) {

        const v = product.variants[i];

        if (!v.ramAndStorage.trim()) {
            alert(`Variant ${i + 1}: RAM/Storage is required`);
            return false;
        }

        if (isNaN(v.price) || v.price <= 0) {
            alert(`Variant ${i + 1}: Enter valid price`);
            return false;
        }

        if (isNaN(v.stockCount) || v.stockCount < 0) {
            alert(`Variant ${i + 1}: Enter valid stock`);
            return false;
        }
    }

    return true;
}


function submitProduct() {


    const variants = [];

    document.querySelectorAll("#variantContainer > div").forEach(v => {
        variants.push({
            ramAndStorage: v.querySelector(".ram").value,
            price: parseFloat(v.querySelector(".price").value),
            stockCount: parseInt(v.querySelector(".stock").value)
        });
    });

    const images = [document.getElementById("img1").value
        , document.getElementById("img2").value
        , document.getElementById("img3").value].filter(url => url.trim() !== ""); // remove empty

    const product = {
        productName: document.getElementById("name").value,
        productDescription: document.getElementById("description").value,
        brandId: document.getElementById("brand").value,
        categoryId: document.getElementById("category").value,
        colors: document.getElementById("colors").value
            .split(",")
            .map(c => c.trim())
            .filter(c => c !== ""),
        productImagesUrl: images,
        variants: variants
    };

    if (!validateProduct(product)) {
        return; // stop submission
    }

    fetch("http://localhost:8080/api/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    })
        .then(async res => {

            const text = await res.text();

            try {
                const data = JSON.parse(text);

                if (res.ok) {
                    console.log("Saved Product:", data);

                    alert("Product Saved Successfully!");

                    // Clear fields only after successful save
                    resetProductForm();
                } else {
                    alert("❌ " + data.message);
                }

            } catch (e) {
                console.error("Not JSON:", text);
                alert("Server Error");
            }

        })
        .catch(err => {
            console.error(err);
            alert("Network Error");
        });

}


function resetProductForm() {

    // Clear basic fields
    document.getElementById("name").value = "";
    document.getElementById("description").value = "";
    document.getElementById("colors").value = "";

    // Reset category and brand
    document.getElementById("category").value = "";

    document.getElementById("brand").innerHTML =
        '<option value="">Select Brand</option>';

    // Clear image URLs
    document.getElementById("img1").value = "";
    document.getElementById("img2").value = "";
    document.getElementById("img3").value = "";

    // Clear selected image files
    document.querySelectorAll('input[type="file"]')
        .forEach(input => {
            input.value = "";
        });

    // Remove all variants
    document.getElementById("variantContainer").innerHTML = "";

    // Add a new empty variant
    addVariant();
}


async function uploadImageAndSetUrl(fileInput, targetInputId) {

    const file = fileInput.files[0];

    if (!file) {
        return;
    }

    try {

        const imageUrl = await uploadImageToImgBB(file);

        document.getElementById(targetInputId).value = imageUrl;

    } catch (error) {

        console.error(error);

        alert("Image upload failed");
    }
}

async function uploadImageToImgBB(file){

    const API_KEY = "YOUR_IMGBB_API_KEY";

    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(
        "https://api.imgbb.com/1/upload?key=" + API_KEY,
        {
            method: "POST",
            body: formData
        }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
        throw new Error("ImgBB upload failed");
    }

    return data.data.url;

}

async function loadCategories() {

    const res = await fetch("http://localhost:8080/api/categories");
    const data = await res.json();

    const select = document.getElementById("category");
    select.innerHTML = `<option value="">Select Category</option>`;

    data.forEach(cat => {
        select.innerHTML += `
            <option value="${cat.categoryId}">
                ${cat.categoryName}
            </option>
        `;
    });
}

async function loadBrands(categoryId) {

    const res = await fetch(`http://localhost:8080/api/brands?categoryId=${categoryId}`);
    const data = await res.json();

    const select = document.getElementById("brand");
    select.innerHTML = `<option value="">Select Brand</option>`;

    data.forEach(brand => {
        select.innerHTML += `
            <option value="${brand.brandId}">
                ${brand.brandName}
            </option>
        `;
    });
}

document.getElementById("category").addEventListener("change", (e) => {

    const categoryId = e.target.value;

    if (categoryId) {
        loadBrands(categoryId);
    } else {
        document.getElementById("brand").innerHTML =
            `<option value="">Select Brand</option>`;
    }
});

window.onload = () => {
    loadCategories();
};

