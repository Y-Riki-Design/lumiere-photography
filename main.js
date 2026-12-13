document.addEventListener("DOMContentLoaded", () => {

    const menuButton = document.getElementById("menuButton");

    const nav = document.getElementById("nav");

    if (!menuButton || !nav) return;

    // メニュー開閉処理

    function toggleMenu(forceState) {

        const isOpen = typeof forceState === "boolean"

            ? forceState

            : !nav.classList.contains("active");

        nav.classList.toggle("active", isOpen);

        menuButton.classList.toggle("active", isOpen);

        document.body.classList.toggle("menu-open", isOpen);

        menuButton.setAttribute(

            "aria-expanded",

            String(isOpen)

        );

        menuButton.setAttribute(

            "aria-label",

            isOpen ? "メニューを閉じる" : "メニューを開く"

        );

    }

    // ハンバーガーボタンをクリック

    menuButton.addEventListener("click", () => {

        toggleMenu();

    });

    // メニュー内のリンクをクリックしたら閉じる

    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            toggleMenu(false);

        });

    });

    // ESCキーで閉じる

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            toggleMenu(false);

        }

    });

});