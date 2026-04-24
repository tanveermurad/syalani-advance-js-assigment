async function getProducts() {
    const response = await fetch('https://dummyjson.com/products');
    const data = await response.json(); 

    console.log(data.products); 

    const container = document.getElementById("productContainer");

    data.products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            
            <div class="card-content">
              <div class="title">${product.title}</div>
              <div class="brand">${product.brand || "No Brand"}</div>
              <div class="rating">⭐ ${product.rating}</div>
              <div class="price">$${product.price}</div>
              <div class="stock">${product.availabilityStatus || "In Stock"}</div>
              <a href="singleproduct.html" class="btn">Buy Now</a>
            </div>
        `;

        container.appendChild(card);
    });
}

getProducts();

