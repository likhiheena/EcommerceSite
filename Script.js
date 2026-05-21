// ====== IMAGE SLIDER ======
let slides = document.querySelectorAll(".slide");
let index = 0;

function changeSlide() {
    slides.forEach(slide => slide.classList.remove("active"));
    if (slides.length > 0) {
        slides[index].classList.add("active");
        index = (index + 1) % slides.length;
    }
}
setInterval(changeSlide, 4000);

// ====== API URLs ======
const API_PRODUCTS = "https://ecommerce21-1.onrender.com/api/Products";
const API_CATEGORIES = "https://ecommerce21-1.onrender.com/api/Category";

// ====== TOKEN ======
const headers = {
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1laWQiOiJoZWVuYSIsImVtYWlsIjoibGlraGlAZ21haWwuY29tIiwibmJmIjoxNzczODIxNDk1LCJleHAiOjE3NzM4MjUwOTUsImlhdCI6MTc3MzgyMTQ5NSwiaXNzIjoiQXBpIiwiYXVkIjoiTXlBcGlzIn0.ojNPH8AntTQA3EByoe2bYNzdpnvfg2ByGhP_rwIZkpg",
    "Content-Type": "application/json"
};

// ====== LOAD CATEGORIES ======
async function loadCategories() {
    try {
        const res = await fetch(API_CATEGORIES, { headers });
        if (!res.ok) throw new Error("Category API failed");

        const categories = await res.json();

        const categoryList = document.getElementById("categoryList");
        categoryList.innerHTML = "";

        // ALL button
        const allBtn = document.createElement("div");
        allBtn.className = "category-card";
        allBtn.innerText = "All";
        allBtn.onclick = loadProducts;
        categoryList.appendChild(allBtn);

        // categories
        categories.forEach(cat => {
            const div = document.createElement("div");
            div.className = "category-card";

            div.innerText = cat.categoryName;

            div.onclick = () => filterProducts(cat.categoryName);

            categoryList.appendChild(div);
        });

    } catch (err) {
        console.error("Category Error ", err);
    }
}

// ====== LOAD PRODUCTS ======
async function loadProducts() {
    try {
        const res = await fetch(API_PRODUCTS, { headers });
        if (!res.ok) throw new Error("Product API failed");

        const products = await res.json();

        renderProducts(products);

    } catch (err) {
        console.error("Product Error ", err);
    }
}

// ====== FILTER PRODUCTS ======
function filterProducts(categoryName) {
    loadProducts().then(() => {
        const allCards = document.querySelectorAll(".product-card");

        allCards.forEach(card => {
            if (card.dataset.category === categoryName) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// ====== RENDER PRODUCTS ======
function renderProducts(products) {
    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    products.forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card";

        
        const categoryName = p.category?.categoryName || "";

        card.dataset.category = categoryName;

        card.innerHTML = `
            <img src="${p.imageUrl || 'https://via.placeholder.com/200'}" />
            
            <h3>${p.productName}</h3>
            
            <p>₹${p.price}</p>

            <p>${categoryName}</p>

            <button>Buy Now</button>
        `;

        productList.appendChild(card);
    });
}
// ====== RUN ======
window.onload = () => {
    loadCategories();
    loadProducts();
};
const apiUrl = "https://ecommerce21-1.onrender.com/api/categories";

const container = document.getElementById("categories");
const loading = document.getElementById("loading");

fetch("https://ecommerce21-1.onrender.com/api/Category")
.then(res => res.json())
.then(data => {
    let container = document.getElementById("categoryList");

    data.forEach(c => {
        let div = document.createElement("div");
        div.className = "category-card";

        div.innerHTML = `
            <img src="${c.imageUrl || 'https://via.placeholder.com/300'}">
            <h3>${c.categoryName}</h3>
        `;
        div.onclick = () => {
            window.location.href = `shop.html?category=${c.categoryName}`;
        };

        container.appendChild(div);
    });
});
function openCategory(id) {
    window.location.href = "products.html?categoryId=" + id;
}
fetch("https://ecommerce21-1.onrender.com/api/Products")
.then(res => res.json())
.then(data => {
    let container = document.getElementById("productList");

    data.forEach(p => {
        let div = document.createElement("div");
        div.className = "product-card";

        div.innerHTML = `
            <div class="badge">New</div>

            <img src="${p.imageUrl}">

            <div class="product-info">
                <h3>${p.productName}</h3>
                <p class="price">₹${p.price}</p>

                <div class="add-btn">Add to Cart</div>
            </div>
        `;

        container.appendChild(div);
    });
});

// fetch("https://ecommerce21-1.onrender.com/api/Products", {
//     method: "GET",
//     headers: {
//         "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1laWQiOiJoZWVuYSIsImVtYWlsIjoibGlraGlAZ21haWwuY29tIiwibmJmIjoxNzczODIxNDk1LCJleHAiOjE3NzM4MjUwOTUsImlhdCI6MTc3MzgyMTQ5NSwiaXNzIjoiQXBpIiwiYXVkIjoiTXlBcGlzIn0.ojNPH8AntTQA3EByoe2bYNzdpnvfg2ByGhP_rwIZkpg"
//     }
// })
// .then(res => res.json())
// .then(data => {
//     let html = "";

//     data.forEach(p => {
//         html += `<img src="${p.imageUrl}">`;
//     });

//     document.getElementById("gallery").innerHTML = html;
// });


// Load New Arrivals
// arrivals new add karna ah 
fetch("https://ecommerce21-1.onrender.com/api/Products?type=new")
.then(res => res.json())
.then(data => {
  let container = document.getElementById("new-arrival-list");
  data.forEach(p => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button class="add-to-cart" data-id="${p.id}">Add to Cart</button>
      </div>`;
  });
});



fetch("https://ecommerce21-1.onrender.com/api/Discount")
.then(res => res.json())
.then(data => {
    let container = document.getElementById("discount-list");

    data.forEach(d => {
        let div = document.createElement("div");
        div.className = "discount-card";

        div.innerHTML = `
            <div class="discount-badge">SALE</div>

            <div class="discount-token">
                🎟 ${d.token}
            </div>

            <div class="discount-timer" id="timer-${d.id}">
                Loading timer...
            </div>
        `;

        container.appendChild(div);

        startTimer(d.endTime, `timer-${d.id}`);
    });
});

// TIMER FUNCTION
function startTimer(endTime, elementId) {
    let timer = document.getElementById(elementId);

    function update() {
        let now = new Date().getTime();
        let end = new Date(endTime).getTime();
        let diff = end - now;

        if (diff <= 0) {
            timer.innerHTML = "⛔ Expired";
            return;
        }

        let hours = Math.floor(diff / (1000 * 60 * 60));
        let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((diff % (1000 * 60)) / 1000);

        timer.innerHTML = `⏳ Ends in: ${hours}h ${minutes}m ${seconds}s`;
    }

    update();
    setInterval(update, 1000);
}
// fetch("https://ecommerce21-1.onrender.com/api/Discount")
//   .then(res => res.json())
//   .then(data => {
//     let container = document.getElementById("discount-list");
    
//     data.forEach(d => {
//       // Check if discount is active based on time
//       const now = new Date();
//       const start = new Date(d.startTime);
//       const end = new Date(d.endTime);
      
//       if(now >= start && now <= end) {
//         container.innerHTML += `
//           <div class="product-card">
//             <h3>Token: ${d.token}</h3>
//             <p>Discount: ${d.discountPercentage}%</p>
//             <p>Offer ends: ${end.toLocaleString()}</p>
//           </div>
//         `;
//       }
//     });
//   })
//   .catch(err=>console.log(err));
//   let originalPrice = 1000; // fetch from product info
// let discount = d.discountPercentage;
// let discountedPrice = originalPrice - (originalPrice * discount / 100);