import { analyseimg } from "./utils/imganalysis.js";

document.getElementById("analbtn").addEventListener("click", async() => {
    const fileInput = document.getElementById("imageUpload");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please upload an image");
        return;
    }

    const result = await analyseimg(file)
    document.getElementById("similarity").innerText = "Similarity: " + result.simil + "%";
    document.getElementById("risk").innerText = "Risk Level: " + result.risk;
    document.getElementById("actions").innerText = "Suggested Action: " + result.action;
});