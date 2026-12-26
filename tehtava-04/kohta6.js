let size = 10;
document.querySelector("p").style.fontSize = `${size}px`;

document.addEventListener("keydown", function onClick(e) {
    if (e.key === "ArrowUp") {
        e.preventDefault();
        size = size * 1.1;
        if (size > 100) {
            document.querySelector("p").textContent = "💥";
            document.removeEventListener("keydown", onClick);
        }
        document.querySelector("p").style.fontSize = `${size}px`;
    }
    if (e.key === "ArrowDown") {
        e.preventDefault();
        size = size / 1.1;
        document.querySelector("p").style.fontSize = `${size}px`;
    }
});

