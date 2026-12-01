// Interacciones generales de PRETTYEYES
document.addEventListener("DOMContentLoaded", () => {
  // Filtrado de productos por categoría
  const filter = document.getElementById("categoryFilter");
  const products = document.querySelectorAll(".product-item");
  const noProducts = document.getElementById("noProducts");

  if (filter) {
    filter.addEventListener("change", () => {
      let visible = 0;
      products.forEach((product) => {
        const show = filter.value === "all" || product.dataset.category === filter.value;
        product.classList.toggle("d-none", !show);
        if (show) visible++;
      });
      if (noProducts) noProducts.classList.toggle("d-none", visible !== 0);
    });
  }

  // Validación y respuesta visual del formulario (demo front-end)
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      form.classList.add("was-validated");
      if (form.checkValidity()) {
        const success = document.getElementById("formSuccess");
        success.classList.remove("d-none");
        form.reset();
        form.classList.remove("was-validated");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
});
