function data() {
      var a = document.getElementById("n1").value.trim();
      var b = document.getElementById("n2").value.trim();
      var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

      if (a === "" || b === "") {
        alert("All fields are mandatory");
        return false;
      } 
      else if (!emailPattern.test(a)) {
        alert("Invalid email format!");
        return false;
      } 
      else if (b.length < 8) {
        alert("Password must be at least 8 characters long");
        return false;
      } 
      else {
        alert("Register Successful!");
        return true;
      }
    }

    function togglePassword() {
      var pass = document.getElementById("n2");
          if (!pass) return;
      if (pass.type === "password") {
        pass.type = "text";
      } else {
        pass.type = "password";
      }
    }

    document.addEventListener("DOMContentLoaded", function () {
      const productDetail = document.querySelector(".product-detail");

      if (productDetail) {
        const params = new URLSearchParams(window.location.search);
        const name = params.get("name");
        const imagePath = params.get("image");

        if (!name || !imagePath) {
          productDetail.textContent = "Select a product from a collection to view its details.";
          return;
        }

        const product = document.createElement("article");
        product.className = "product-detail-card";

        const image = document.createElement("img");
        image.src = imagePath;
        image.alt = name;

        const information = document.createElement("div");
        information.className = "product-detail-information";

        const heading = document.createElement("h1");
        heading.textContent = name;

        const price = document.createElement("p");
        price.className = "product-detail-price";
        price.textContent = params.get("price") || "Price unavailable";

        const ratingText = params.get("rating");
        if (ratingText) {
          const rating = document.createElement("p");
          rating.className = "product-detail-rating";
          rating.textContent = ratingText;
          information.append(rating);
        }

        const backLink = document.createElement("a");
        backLink.className = "product-detail-back";
        backLink.href = "index.html";
        backLink.textContent = "Continue shopping";

        information.prepend(heading, price);
        information.append(backLink);
        product.append(image, information);
        productDetail.replaceChildren(product);
        document.title = name + " | Product Details";
      }

      document.addEventListener("click", function (event) {
        const button = event.target.closest(".product button, .starting button, .tringle button");
        if (!button) return;

        const card = button.closest(".product > div, .starting > div, .tringle > div");
        const image = card && card.querySelector("img");
        const paragraphs = card ? [...card.querySelectorAll("p")] : [];

        if (!card || !image || paragraphs.length === 0) return;

        const texts = paragraphs.map(function (paragraph) {
          return paragraph.textContent.replace(/\s+/g, " ").trim();
        });
        const params = new URLSearchParams({
          name: texts[0],
          price: texts.find(function (text) { return text.startsWith("Rs."); }) || "",
          rating: texts.find(function (text) { return text.includes("⭐"); }) || "",
          image: image.getAttribute("src")
        });

        window.location.href = "product.html?" + params.toString();
      });
    });

