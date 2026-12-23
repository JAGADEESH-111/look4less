
const imageInput = document.getElementById("productImage");
const imagePreview = document.getElementById("imagePreview");
const uploadArea = document.querySelector(".upload-area");

function showImage(file) {

    if (!file || !file.type.startsWith("image/")) {
        alert("Please select a valid image!");
        return;
    }

    const imageURL = URL.createObjectURL(file);

    imagePreview.innerHTML = `
        <img src="${imageURL}" width="180">
        <p>${file.name}</p>
        <button id="removeImage">Remove Image</button>
    `;

    document.getElementById("removeImage").addEventListener("click", function() {
        URL.revokeObjectURL(imageURL);
        imageInput.value = "";
        imagePreview.innerHTML = "";
    });
}

// Normal upload
imageInput.addEventListener("change", function() {
    showImage(this.files[0]);
});

// Drag over
uploadArea.addEventListener("dragover", function(e) {
    e.preventDefault();
    uploadArea.style.background = "#eeeaff";
});

// Drag leave
uploadArea.addEventListener("dragleave", function() {
    uploadArea.style.background = "#faf9ff";
});

// Drop image
uploadArea.addEventListener("drop", function(e) {
    e.preventDefault();

    uploadArea.style.background = "#faf9ff";

    const file = e.dataTransfer.files[0];

    showImage(file);
});


