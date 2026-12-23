

document.addEventListener("DOMContentLoaded", function () {

    const imageInput = document.getElementById("productImage");
    const uploadArea = document.querySelector(".upload-area");

    // Create image preview
    const preview = document.createElement("img");

    preview.style.width = "150px";
    preview.style.height = "150px";
    preview.style.objectFit = "contain";
    preview.style.marginTop = "15px";
    preview.style.borderRadius = "12px";
    preview.style.display = "none";

    uploadArea.appendChild(preview);

    // Create remove button
    const removeButton = document.createElement("button");

    removeButton.textContent = "Remove Image";
    removeButton.type = "button";
    removeButton.style.display = "none";
    removeButton.style.marginTop = "10px";
    removeButton.style.padding = "10px 20px";
    removeButton.style.border = "none";
    removeButton.style.borderRadius = "8px";
    removeButton.style.background = "#6335ee";
    removeButton.style.color = "white";
    removeButton.style.cursor = "pointer";

    uploadArea.appendChild(removeButton);

    // Image upload function
    function uploadImage(file) {

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image!");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image must be smaller than 5MB!");
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {

            preview.src = event.target.result;
            preview.style.display = "block";

            uploadArea.querySelector("h3").textContent =
                "Image Uploaded Successfully!";

            uploadArea.querySelector("p").textContent =
                file.name;

            removeButton.style.display = "inline-block";
        };

        reader.readAsDataURL(file);
    }

    // Select image
    imageInput.addEventListener("change", function () {
        uploadImage(this.files[0]);
    });

    // Drag and drop
    uploadArea.addEventListener("dragover", function (event) {
        event.preventDefault();
        uploadArea.style.background = "#eeeaff";
    });

    uploadArea.addEventListener("dragleave", function () {
        uploadArea.style.background = "#faf9ff";
    });

    uploadArea.addEventListener("drop", function (event) {

        event.preventDefault();

        uploadArea.style.background = "#faf9ff";

        const file = event.dataTransfer.files[0];

        if (!file) return;

        const transfer = new DataTransfer();
        transfer.items.add(file);
        imageInput.files = transfer.files;

        uploadImage(file);
    });

    // Remove image
    removeButton.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        imageInput.value = "";
        preview.src = "";
        preview.style.display = "none";

        uploadArea.querySelector("h3").textContent =
            "Drag & Drop an Image Here";

        uploadArea.querySelector("p").textContent =
            "or click to upload";

        removeButton.style.display = "none";
    });

});

