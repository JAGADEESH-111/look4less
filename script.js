
const productImage = document.getElementById("productImage");
const uploadArea = document.querySelector(".upload-area");

productImage.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please upload a valid image!");
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image must be less than 5MB!");
        return;
    }

    // Display image preview
    const reader = new FileReader();

    reader.onload = function (event) {

        let preview = document.getElementById("imagePreview");

        if (!preview) {
            preview = document.createElement("img");
            preview.id = "imagePreview";

            preview.style.width = "150px";
            preview.style.height = "150px";
            preview.style.objectFit = "contain";
            preview.style.marginTop = "15px";
            preview.style.borderRadius = "12px";

            uploadArea.appendChild(preview);
        }

        preview.src = event.target.result;

        uploadArea.querySelector("h3").textContent =
            "Image uploaded successfully!";

        uploadArea.querySelector("p").textContent =
            file.name;

        console.log("Uploaded image:", file);
    };

    reader.readAsDataURL(file);

});
