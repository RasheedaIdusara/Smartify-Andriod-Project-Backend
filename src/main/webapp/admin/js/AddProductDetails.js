async function BrandRegister() {

    const popup = Notification();
    const brandInput = document.getElementById("brandInput").value;
    console.log(brandInput);

    const brandReg = {
        brandInput: brandInput
    }

    const brandRegjson = JSON.stringify(brandReg);

    const response = await fetch(
        "BrandReg", {
            method: "POST",
            body: brandRegjson,
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

    if (response.ok) {

        const json = await response.json();

        if (json.status) {

            popup.success({
                "message": json.message
            });

        } else {
            popup.error({
                "message": json.message
            });
        }

    } else {
        popup.error({
            "message": "Server Problam Try again Later"
        });
    }


}

async function ConditionRegister() {

    const popup = Notification();
    const conditionInput = document.getElementById("conditionInput").value;
    console.log(conditionInput);

    const conditionReg = {
        conditionInput: conditionInput
    }

    const conditionRegjson = JSON.stringify(conditionReg);

    const response = await fetch(
        "ConditionReg", {
            method: "POST",
            body: conditionRegjson,
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

    if (response.ok) {

        const json = await response.json();

        if (json.status) {

            popup.success({
                "message": json.message
            });

        } else {
            popup.error({
                "message": json.message
            });
        }

    } else {
        popup.error({
            "message": "Server Problam Try again Later"
        });
    }


}


async function StorageRegister() {

    const popup = Notification();
    const storageInput = document.getElementById("storageInput").value;
    console.log(storageInput);

    const storageReg = {
        storageInput: storageInput
    }

    const storageRegjson = JSON.stringify(storageReg);

    const response = await fetch(
        "StorageReg", {
            method: "POST",
            body: storageRegjson,
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

    if (response.ok) {

        const json = await response.json();

        if (json.status) {

            popup.success({
                "message": json.message
            });

        } else {
            popup.error({
                "message": json.message
            });
        }

    } else {
        popup.error({
            "message": "Server Problam Try again Later"
        });
    }


}

async function ColorRegister() {

    const popup = Notification();
    const colorInput = document.getElementById("colorInput").value;
    console.log(colorInput);

    const colorReg = {
        colorInput: colorInput
    }

    const colorRegjson = JSON.stringify(colorReg);

    const response = await fetch(
        "ColorReg", {
            method: "POST",
            body: colorRegjson,
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

    if (response.ok) {

        const json = await response.json();

        if (json.status) {

            popup.success({
                "message": json.message
            });

        } else {
            popup.error({
                "message": json.message
            });
        }

    } else {
        popup.error({
            "message": "Server Problam Try again Later"
        });
    }


}

async function loadBrandData() {

    const response = await fetch("LoadProductData");

    if (response.ok) {

        const json = await response.json();

        if (json.status) {

            loadSelect("modelBrandSelect", json.brandList, "name");



        } else {
            document.getElementById("message").innerHTML = "Unable to load data";
        }

    } else {
        document.getElementById("message").innerHTML = "Unable to load data";
    }

}

function loadSelect(selectId, list, property) {
    const select = document.getElementById(selectId);

    list.forEach(item => {

        const option = document.createElement("option");
        option.value = item.id;
        option.innerHTML = item[property];
        select.appendChild(option);

    });
}

async function ModelRegister() {

    const popup = Notification();
    const brandid = document.getElementById("modelBrandSelect").value;
    const modelInput = document.getElementById("modelInput").value;

    console.log(brandid);
    console.log(modelInput);

    const modelReg = {

        brandid: brandid,
        modelInput: modelInput

    }

    const modelregjson = JSON.stringify(modelReg);

    const response = await fetch(
        "ModelReg", {
            method: "POST",
            body: modelregjson,
            headers: {
                "Content-Type": "application/json"
            }
        }
    );

    if (response.ok) {

        const json = await response.json();

        if (json.status) {

            popup.success({
                "message": json.message
            });

        } else {
            popup.error({
                "message": json.message
            });
        }

    } else {
        popup.error({
            "message": "Server Problam Try again Later"
        });
    }


}