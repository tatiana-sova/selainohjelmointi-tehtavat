const message = document.querySelector("#message");
const button = document.querySelector("#addmes");
const list = document.querySelector("#list");
list.replaceChildren();

button.addEventListener("click", () => {
    if (message.value.trim() === "") return;
    const p = document.createElement("p");
    p.textContent = message.value;
    list.append(p);
    message.value = "";
});