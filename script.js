
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Glow Beauty!");

    // Homepage Shop Button
    const shopButton = document.querySelector(".home-shop-wrap .shop-button");

    if (shopButton) {
        shopButton.addEventListener("click", function () {
            const productsSection = document.querySelector("#products");

            if (productsSection) {
                productsSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    // Product Search
    const searchInput = document.getElementById("productSearch");

    if (searchInput) {
        const products = document.querySelectorAll(".product-card");

        let noResults = document.querySelector(".no-products-message");

        if (!noResults) {
            noResults = document.createElement("p");
            noResults.className = "no-products-message";
            noResults.textContent = "Sorry, no products found. Try another search.";
            searchInput.insertAdjacentElement("afterend", noResults);
        }

        noResults.style.display = "none";

        searchInput.addEventListener("input", function () {
            const searchValue = searchInput.value.toLowerCase().trim();
            let visibleCount = 0;

            products.forEach(function (product) {
                const heading = product.querySelector("h3");
                const productName = heading ? heading.textContent.toLowerCase() : "";

                const matches = productName.includes(searchValue);

                product.style.display = matches ? "" : "none";

                if (matches) {
                    visibleCount++;
                }
            });

            noResults.style.display = visibleCount === 0 ? "block" : "none";
        });
    }

});
