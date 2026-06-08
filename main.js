// function copyCode(btn) {
//     const parent = btn.parentElement.parentElement;

//     const code = parent.querySelector("code");

//     navigator.clipboard.writeText(code.innerText);

//     btn.innerText = "Copied ✓";

//     setTimeout(() => {
//         btn.innerText = "Copy";
//     }, 2000);
// }

function copyCode(btn) {
    const card = btn.closest(".copy-card");
    const code = card.querySelector("code");

    navigator.clipboard.writeText(code.innerText);

    btn.textContent = "Copied ✓";

    setTimeout(() => {
        btn.textContent = "Copy";
    }, 2000);
}