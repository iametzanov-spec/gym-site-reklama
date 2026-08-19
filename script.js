// =====================================
// IRON CLUB
// ЯЗЫК RU / KZ
// КОРЗИНА
// =====================================


// -----------------------------
// LANGUAGE
// -----------------------------

let currentLanguage = "ru";

const ruButton = document.getElementById("ruBtn");
const kzButton = document.getElementById("kzBtn");

function setLanguage(language) {

    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-ru]").forEach(element => {

        const translation = element.dataset[language];

        if (translation) {
            element.textContent = translation;
        }

    });

    ruButton.classList.toggle(
        "active",
        language === "ru"
    );

    kzButton.classList.toggle(
        "active",
        language === "kz"
    );
}


ruButton.addEventListener("click", () => {
    setLanguage("ru");
});


kzButton.addEventListener("click", () => {
    setLanguage("kz");
});


// -----------------------------
// CART
// -----------------------------

let cart = [];

const cartButton =
    document.getElementById("cartButton");

const cartWindow =
    document.getElementById("cart");

const cartOverlay =
    document.getElementById("cartOverlay");

const closeCart =
    document.getElementById("closeCart");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

const checkout =
    document.querySelector(".checkout");


function openCart() {

    cartWindow.classList.add("open");

    cartOverlay.classList.add("open");

    document.body.classList.add("no-scroll");
}


function closeCartWindow() {

    cartWindow.classList.remove("open");

    cartOverlay.classList.remove("open");

    document.body.classList.remove("no-scroll");
}


cartButton.addEventListener(
    "click",
    openCart
);


closeCart.addEventListener(
    "click",
    closeCartWindow
);


cartOverlay.addEventListener(
    "click",
    closeCartWindow
);


// -----------------------------
// ADD PRODUCTS
// -----------------------------

const addButtons =
    document.querySelectorAll(".add-to-cart");


addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const product = {
            name: button.dataset.product,
            price: Number(button.dataset.price)
        };

        cart.push(product);

        updateCart();

        openCart();

    });

});


// -----------------------------
// UPDATE CART
// -----------------------------

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;


    cart.forEach((product, index) => {

        total += product.price;


        const item =
            document.createElement("div");

        item.className = "cart-item";


        item.innerHTML = `

            <div>

                <strong>
                    ${product.name}
                </strong>

                <span>
                    ${product.price.toLocaleString("ru-RU")} ₸
                </span>

            </div>

            <button
                class="remove-item"
                data-index="${index}">
                ×
            </button>

        `;


        cartItems.appendChild(item);

    });


    cartCount.textContent = cart.length;


    cartTotal.textContent =
        total.toLocaleString("ru-RU") + " ₸";


    document
        .querySelectorAll(".remove-item")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const index =
                        Number(button.dataset.index);

                    cart.splice(index, 1);

                    updateCart();

                }
            );

        });

}


// -----------------------------
// CHECKOUT
// -----------------------------

checkout.addEventListener(
    "click",
    () => {

        if (cart.length === 0) {

            alert(
                currentLanguage === "ru"
                    ? "Корзина пустая."
                    : "Себет бос."
            );

            return;
        }


        alert(
            currentLanguage === "ru"
                ? "Заказ оформлен! Мы свяжемся с вами."
                : "Тапсырыс рәсімделді! Біз сізбен байланысамыз."
        );


        cart = [];

        updateCart();

        closeCartWindow();

    }
);


// -----------------------------
// MEMBERSHIP BUTTONS
// -----------------------------

document
    .querySelectorAll(".membership-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                alert(
                    currentLanguage === "ru"
                        ? "Абонемент выбран! Администратор свяжется с вами."
                        : "Абонемент таңдалды! Әкімші сізбен байланысады."
                );

            }
        );

    });


// -----------------------------
// SMOOTH SCROLL
// -----------------------------

document
    .querySelectorAll('a[href^="#"]')
    .forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const target =
                    document.querySelector(
                        link.getAttribute("href")
                    );

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }
        );

    });


// -----------------------------
// START
// -----------------------------

setLanguage("ru");

updateCart();