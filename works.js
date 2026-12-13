document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       CATEGORY FILTER
    ===================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const workCards = document.querySelectorAll(".work-card");

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach((btn) => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            workCards.forEach((card) => {

                const cardCategory = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory
                ) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }

            });

        });

    });


    /* =====================================
       IMAGE FALLBACK
       各作品に個別の代替画像を設定
    ===================================== */

    const fallbackImages = {

        "01": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",

        "02": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=85",

        "03": "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=85",

        "04": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",

        "05": "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",

        "06": "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85",

        "07": "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",

        "08": "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",

        "09": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85",

        "10": "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=85",

        "11": "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=1200&q=85",

        "12": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=85"

    };


    document.querySelectorAll(".work-card").forEach((card) => {

        const image = card.querySelector(".work-image img");

        const number = card.querySelector(".work-number");

        if (!image || !number) return;

        const workNumber = number.textContent.trim();

        image.addEventListener("error", () => {

            if (image.dataset.fallbackApplied === "true") {
                return;
            }

            image.dataset.fallbackApplied = "true";

            const fallback = fallbackImages[workNumber];

            if (fallback) {
                image.src = fallback;
            }

        });

    });


    /* =====================================
       PROJECT MODAL
    ===================================== */

    const modal = document.createElement("div");

    modal.className = "project-modal";

    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = `

        <div
            class="project-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label="作品詳細"
        >

            <button
                type="button"
                class="project-modal-close"
                aria-label="閉じる"
            >
                ×
            </button>

            <img
                class="project-modal-image"
                src=""
                alt=""
            >

            <div class="project-modal-info">

                <div>

                    <span class="modal-category"></span>

                    <h3 class="modal-title"></h3>

                </div>

                <span class="modal-number"></span>

            </div>

        </div>

    `;

    document.body.appendChild(modal);


    const modalImage = modal.querySelector(".project-modal-image");

    const modalCategory = modal.querySelector(".modal-category");

    const modalTitle = modal.querySelector(".modal-title");

    const modalNumber = modal.querySelector(".modal-number");

    const closeButton = modal.querySelector(".project-modal-close");


    let previousActiveElement = null;


    /* =====================================
       OPEN MODAL
    ===================================== */

    document.querySelectorAll(".work-view").forEach((button) => {

        button.addEventListener("click", () => {

            const card = button.closest(".work-card");

            if (!card) return;

            const image = card.querySelector(".work-image img");

            const category = card.dataset.category;

            const title = card.querySelector(".work-info h3");

            const number = card.querySelector(".work-number");

            if (!image) return;

            modalImage.src = image.src;

            modalImage.alt = image.alt;

            modalCategory.textContent = category.toUpperCase();

            modalTitle.textContent = title
                ? title.textContent
                : "Selected Work";

            modalNumber.textContent = number
                ? number.textContent
                : "";


            previousActiveElement = document.activeElement;

            modal.classList.add("active");

            modal.setAttribute("aria-hidden", "false");

            document.body.classList.add("modal-open");

            closeButton.focus();

        });

    });


    /* =====================================
       CLOSE MODAL
    ===================================== */

    function closeModal() {

        modal.classList.remove("active");

        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

        if (previousActiveElement) {
            previousActiveElement.focus();
        }

    }


    closeButton.addEventListener("click", closeModal);


    modal.addEventListener("click", (event) => {

        if (event.target === modal) {
            closeModal();
        }

    });


    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {
            closeModal();
        }

    });

});