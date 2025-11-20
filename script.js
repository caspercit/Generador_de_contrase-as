const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const lengthSlider = document.getElementById("length");
const lengthVal = document.getElementById("lengthVal");
const strengths = document.getElementById("strengthBar");

lengthSlider.oninput = () => {
    lengthVal.textContent = lengthSlider.value;
};

document.getElementById("generateBtn").onclick = generarPassword;

function generarPassword() {
    const may = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const min = "abcdefghijklmnopqrstuvwxyz";
    const num = "0123456789";
    const sym = "!@#$%^&*()_-+=<>?/{}[]";

    let caracteres = "";
    if (uppercase.checked) caracteres += may;
    if (lowercase.checked) caracteres += min;
    if (numbers.checked) caracteres += num;
    if (symbols.checked) caracteres += sym;

    if (caracteres === "") {
        alert("Selecciona al menos un tipo de carácter");
        return;
    }

    let password = "";
    for (let i = 0; i < lengthSlider.value; i++) {
        password += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }

    passwordInput.value = password;
    evaluarFuerza(password);
}

function evaluarFuerza(pass) {
    let score = 0;
    if (pass.length > 8) score++;
    if (pass.length > 12) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    const colores = ["red", "orange", "yellow", "greenyellow", "lime"];
    strengths.style.background = colores[score - 1] || "gray";
}

copyBtn.onclick = () => {
    navigator.clipboard.writeText(passwordInput.value);
    copyBtn.textContent = "Copiado ✔";
    setTimeout(() => copyBtn.textContent = "Copiar", 1500);
};
