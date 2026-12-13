document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (!contactForm) return;

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        formMessage.textContent =
            "フォームの入力が完了しました。現在はデモ表示のため、実際の送信は行われません。";

        formMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});