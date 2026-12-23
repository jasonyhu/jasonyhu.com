fetch("/header.html")
    .then(response => response.text())
    .then(data => {
        const header = document.getElementById("header");
        header.innerHTML = data;
        header.querySelector(`.menu a[href="${window.location.pathname}"]`)?.classList.add("active");
    });