async function getSingleProduct() {
    const response = await fetch('https://dummyjson.com/products/1');
    const product = await response.json();

    const container = document.getElementById("productDetail");

    container.innerHTML = `
      <img src="${product.thumbnail}" alt="${product.title}">
      
      <div class="details">
        <h2>${product.title}</h2>
        <p><strong>Brand:</strong> ${product.brand || "No Brand"}</p>
        <p class="rating">⭐ ${product.rating}</p>
        <p class="price">$${product.price}</p>
        <p class="desc">${product.description}</p>
        <p><strong>Stock:</strong> ${product.stock}</p>
        <p><strong>Category:</strong> ${product.category}</p>
        
        <button class="btn">Buy Now</button>
      </div>
    `;
}

getSingleProduct();