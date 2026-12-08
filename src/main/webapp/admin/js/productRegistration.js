const BASE_URL = "http://localhost:8080/api";

// LOAD CATEGORIES
async function loadCategories() {
    const res = await fetch(BASE_URL + "/categories");
    const data = await res.json();

    const select = document.getElementById("categorySelect");
    select.innerHTML = "<option>Select Category</option>";

    data.forEach(c => {
        select.innerHTML += `
            <option value="${c.categoryId}">
                ${c.categoryName}
            </option>
        `;
    });
}

function validateCategory(name, image) {

    if (!name || name.trim() === "") {
        alert("Category name required");
        return false;
    }

    if (!image || image.trim() === "") {
        alert("Category image URL required");
        return false;
    }

    return true;
}

function validateBrand(categoryId, name, image) {

    if (!categoryId || categoryId === "Select Category") {
        alert("Please select a category");
        return false;
    }

    if (!name || name.trim() === "") {
        alert("Brand name required");
        return false;
    }

    if (!image || image.trim() === "") {
        alert("Brand image URL required");
        return false;
    }

    return true;
}

// ADD CATEGORY
async function addCategory() {

    const name = document.getElementById("catName").value;
    const image = document.getElementById("catImage").value;

    if (!validateCategory(name, image)) {
        return;
    }

    await fetch(BASE_URL + "/categories", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            categoryName: name,
            categoryImageUrl: image
        })
    });

    alert("Category Added");
    loadCategories();
}

// ADD BRAND
async function addBrand() {

    const categoryId = document.getElementById("categorySelect").value;
    const name = document.getElementById("brandName").value;
    const image = document.getElementById("brandImage").value;

    if (!validateBrand(categoryId, name, image)) {
        return;
    }

    await fetch(BASE_URL + "/brands", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            brandName: name,
            brandImageUrl: image,
            categoryId: categoryId
        })
    });

    alert("Brand Added");
}

window.onload = loadCategories
