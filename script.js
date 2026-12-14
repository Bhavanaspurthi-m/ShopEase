// =========================
// PRODUCTS
// =========================

const products = [

{id:1,name:"iPhone 15",price:79999,category:"Electronics",rating:"⭐⭐⭐⭐⭐",discount:"10% OFF",image:"images/iphone15.jpg"},

{id:2,name:"Samsung Galaxy S24",price:74999,category:"Electronics",rating:"⭐⭐⭐⭐⭐",discount:"15% OFF",image:"images/s24.jpg"},

{id:3,name:"MacBook Air M3",price:109999,category:"Electronics",rating:"⭐⭐⭐⭐⭐",discount:"12% OFF",image:"images/macbook.jpg"},

{id:4,name:"Sony Headphones",price:14999,category:"Electronics",rating:"⭐⭐⭐⭐⭐",discount:"18% OFF",image:"images/sony.jpg"},

{id:5,name:"Canon Camera",price:55999,category:"Electronics",rating:"⭐⭐⭐⭐⭐",discount:"20% OFF",image:"images/canon.jpg"},

{id:6,name:"Levi's Jeans",price:2499,category:"Fashion",rating:"⭐⭐⭐⭐⭐",discount:"20% OFF",image:"images/levis.jpg"},

{id:7,name:"H&M T-Shirt",price:899,category:"Fashion",rating:"⭐⭐⭐⭐",discount:"10% OFF",image:"images/hm.jpg"},

{id:8,name:"Nike Hoodie",price:2999,category:"Fashion",rating:"⭐⭐⭐⭐⭐",discount:"25% OFF",image:"images/nikehoodie.jpg"},

{id:9,name:"Puma Jacket",price:3499,category:"Fashion",rating:"⭐⭐⭐⭐⭐",discount:"18% OFF",image:"images/pumajacket.jpg"},

{id:10,name:"Zara Shirt",price:1999,category:"Fashion",rating:"⭐⭐⭐⭐",discount:"15% OFF",image:"images/zara.jpg"},

{id:11,name:"Nike Air Max",price:6999,category:"Footwear",rating:"⭐⭐⭐⭐⭐",discount:"15% OFF",image:"images/nikeairmax.jpg"},

{id:12,name:"Adidas Running Shoes",price:5499,category:"Footwear",rating:"⭐⭐⭐⭐⭐",discount:"20% OFF",image:"images/adidasrunning.jpg"},

{id:13,name:"Puma Sneakers",price:3999,category:"Footwear",rating:"⭐⭐⭐⭐",discount:"18% OFF",image:"images/pumasneakers.jpg"},

{id:14,name:"Woodland Boots",price:4999,category:"Footwear",rating:"⭐⭐⭐⭐⭐",discount:"10% OFF",image:"images/woodlandboots.jpg"},

{id:15,name:"Crocs Sandals",price:2499,category:"Footwear",rating:"⭐⭐⭐⭐",discount:"15% OFF",image:"images/crocs.jpg"},

{id:16,name:"Apple Watch Series 9",price:39999,category:"Watches",rating:"⭐⭐⭐⭐⭐",discount:"8% OFF",image:"images/applewatch.jpg"},

{id:17,name:"Samsung Galaxy Watch",price:29999,category:"Watches",rating:"⭐⭐⭐⭐⭐",discount:"12% OFF",image:"images/galaxywatch.jpg"},

{id:18,name:"Titan Neo",price:5999,category:"Watches",rating:"⭐⭐⭐⭐",discount:"15% OFF",image:"images/titanneo.jpg"},

{id:19,name:"Casio G-Shock",price:8999,category:"Watches",rating:"⭐⭐⭐⭐⭐",discount:"10% OFF",image:"images/casio.jpg"},

{id:20,name:"Fossil Gen 6",price:15999,category:"Watches",rating:"⭐⭐⭐⭐⭐",discount:"12% OFF",image:"images/fossil.jpg"},

{id:21,name:"Power Bank",price:1499,category:"Accessories",rating:"⭐⭐⭐⭐",discount:"20% OFF",image:"images/powerbank.jpg"},

{id:22,name:"Bluetooth Speaker",price:1999,category:"Accessories",rating:"⭐⭐⭐⭐⭐",discount:"15% OFF",image:"images/speaker.jpg"},

{id:23,name:"Backpack",price:1299,category:"Accessories",rating:"⭐⭐⭐⭐",discount:"20% OFF",image:"images/backpack.jpg"},

{id:24,name:"Webcam",price:2499,category:"Accessories",rating:"⭐⭐⭐⭐",discount:"18% OFF",image:"images/webcam.jpg"},

{id:25,name:"Wireless Charger",price:1499,category:"Accessories",rating:"⭐⭐⭐⭐",discount:"10% OFF",image:"images/wirelesscharger.jpg"}

];


// =========================
// CART
// =========================

let cart =
JSON.parse(localStorage.getItem("shopeaseCart")) || [];

let phoneVerified = false;

let demoOtp = null;


// =========================
// ELEMENTS
// =========================

const productSection =
document.getElementById("productsSection");


// =========================
// SHOP NOW
// =========================

function shopNow(){

document.getElementById("shop")
.scrollIntoView({
behavior:"smooth"
});

}


// =========================
// SHOW ALL PRODUCTS
// =========================

function showAllProducts(){

document.getElementById("categoryTitle")
.innerText = "Popular Products";

displayProducts(products);

shopNow();

}


// =========================
// CATEGORY FILTER
// =========================

function filterCategory(category){

const filtered =
products.filter(item =>
item.category === category
);

document.getElementById("categoryTitle")
.innerText = category + " Products";

displayProducts(filtered);

shopNow();

}


// =========================
// DISPLAY PRODUCTS
// =========================

function displayProducts(items){

productSection.innerHTML = "";

if(items.length === 0){

productSection.innerHTML =
"<p>No products found.</p>";

return;

}

items.forEach(product => {

productSection.innerHTML += `

<div class="product-card">

<div class="product-image-wrap">

<span class="discount-badge">
${product.discount}
</span>

<img
src="${product.image}"
alt="${product.name}"
onerror="this.src='https://placehold.co/500x400?text=Product+Image'"
>

</div>

<div class="product-info">

<small>${product.category}</small>

<h3>${product.name}</h3>

<p class="rating">
${product.rating}
</p>

<div class="product-bottom">

<strong>
₹${product.price.toLocaleString("en-IN")}
</strong>

<button
class="add-btn"
onclick="addToCart(${product.id})">

+

</button>

</div>

<button
class="view-btn"
onclick="viewProduct(${product.id})">

View Details

</button>

</div>

</div>

`;

});

}


// =========================
// VIEW PRODUCT
// =========================

function viewProduct(id){

const product =
products.find(item => item.id === id);

document.getElementById("modalImage").src =
product.image;

document.getElementById("modalName").innerText =
product.name;

document.getElementById("modalCategory").innerText =
product.category;

document.getElementById("modalRating").innerText =
product.rating;

document.getElementById("modalPrice").innerText =
"₹" + product.price.toLocaleString("en-IN");

document.getElementById("modalDiscount").innerText =
product.discount;

document.getElementById("modalAddBtn").onclick =
function(){

addToCart(product.id);

closeProductModal();

};

document.getElementById("productModal")
.classList.remove("hidden");

}


// =========================
// CLOSE PRODUCT POPUP
// =========================

function closeProductModal(){

document.getElementById("productModal")
.classList.add("hidden");

}


// =========================
// ADD TO CART
// =========================

function addToCart(id){

const product =
products.find(item => item.id === id);

const existing =
cart.find(item => item.id === id);

if(existing){

existing.qty++;

}else{

cart.push({
...product,
qty:1
});

}

saveCart();

renderCart();

showToast(
product.name + " Added To Cart"
);

}


// =========================
// SAVE CART
// =========================

function saveCart(){

localStorage.setItem(
"shopeaseCart",
JSON.stringify(cart)
);

}


// =========================
// CART DISPLAY
// =========================

function renderCart(){

let subtotal = 0;

let count = 0;

const cartItems =
document.getElementById("cartItems");

cartItems.innerHTML = "";

if(cart.length === 0){

cartItems.innerHTML =
'<p class="empty-cart">Your cart is empty.</p>';

}

cart.forEach(item => {

subtotal += item.price * item.qty;

count += item.qty;

cartItems.innerHTML += `

<div class="cart-item">

<div>

<strong>${item.name}</strong>

<small>
₹${item.price.toLocaleString("en-IN")} each
</small>

<div class="quantity">

<button
onclick="changeQty(${item.id},-1)">
−
</button>

<span>${item.qty}</span>

<button
onclick="changeQty(${item.id},1)">
+
</button>

</div>

</div>

<strong>
₹${(item.price * item.qty).toLocaleString("en-IN")}
</strong>

</div>

`;

});

const discount =
phoneVerified ? Math.round(subtotal * 0.05) : 0;

document.getElementById("cartCount")
.innerText = count;

document.getElementById("subtotal")
.innerText = subtotal.toLocaleString("en-IN");

document.getElementById("discountAmount")
.innerText = discount.toLocaleString("en-IN");

document.getElementById("total")
.innerText = (subtotal - discount).toLocaleString("en-IN");

document.getElementById("discountNote")
.innerText = phoneVerified
? "Your extra 5% member discount is applied."
: "Verify your mobile number to unlock 5% discount.";

}


// =========================
// CHANGE QUANTITY
// =========================

function changeQty(id,value){

const item =
cart.find(x => x.id === id);

if(!item) return;

item.qty += value;

if(item.qty <= 0){

cart =
cart.filter(x => x.id !== id);

}

saveCart();

renderCart();

}


// =========================
// TOAST
// =========================

function showToast(message){

const toast =
document.getElementById("toast");

toast.innerText = message;

toast.classList.add("show");

clearTimeout(showToast.timer);

showToast.timer = setTimeout(() => {

toast.classList.remove("show");

},2600);

}


// =========================
// OTP GENERATION
// =========================

// DEMO OTP ONLY.
// This does not send an actual SMS.

document.getElementById("sendOtpBtn")
.addEventListener("click",()=>{

const phone =
document.getElementById("phone").value.trim();

if(!/^[6-9]\d{9}$/.test(phone)){

showToast("Enter a valid 10-digit mobile number");

return;

}

demoOtp =
String(Math.floor(100000 + Math.random()*900000));

document.getElementById("otpArea")
.classList.remove("hidden");

document.getElementById("otpHint")
.innerText =
"DEMO OTP: " + demoOtp +
" (For project testing only)";

showToast("Demo OTP Generated");

});


// =========================
// OTP VERIFICATION
// =========================

document.getElementById("verifyOtpBtn")
.addEventListener("click",()=>{

const entered =
document.getElementById("otp").value.trim();

if(demoOtp && entered === demoOtp){

phoneVerified = true;

document.getElementById("verifiedStatus")
.classList.remove("hidden");

document.getElementById("otpHint")
.innerText = "Mobile number verified successfully.";

renderCart();

showToast("5% Discount Unlocked!");

}else{

showToast("Incorrect OTP. Try Again.");

}

});


// Reset verification when phone changes

document.getElementById("phone")
.addEventListener("input",()=>{

phoneVerified = false;

demoOtp = null;

document.getElementById("verifiedStatus")
.classList.add("hidden");

document.getElementById("otpArea")
.classList.add("hidden");

renderCart();

});


// =========================
// SEARCH
// =========================

document.getElementById("search")
.addEventListener("input",function(){

const value =
this.value.toLowerCase().trim();

document.getElementById("categoryTitle")
.innerText = value
? "Search Results"
: "Popular Products";

const filtered =
products.filter(product =>

(product.name + " " + product.category)
.toLowerCase()
.includes(value)

);

displayProducts(filtered);

});


// =========================
// DARK MODE
// =========================

document.getElementById("themeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle("dark");

document.getElementById("themeBtn")
.innerText =
document.body.classList.contains("dark")
? "☀️"
: "🌙";

});


// =========================
// CART SCROLL
// =========================

document.getElementById("cartJump")
.addEventListener("click",()=>{

document.getElementById("cart")
.scrollIntoView({
behavior:"smooth"
});

});


// =========================
// CHECKOUT
// =========================

document.getElementById("checkout")
.addEventListener("click",()=>{

const form =
document.getElementById("deliveryForm");

if(cart.length === 0){

showToast("Your cart is empty");

return;

}

if(!form.reportValidity()){

form.querySelector(":invalid")?.focus();

return;

}

if(!phoneVerified){

showToast("Verify your mobile number first");

document.getElementById("phone").focus();

return;

}

const name =
document.getElementById("customerName").value.trim();

showToast(
"Thank you " + name +
"! Order Placed Successfully."
);

cart = [];

saveCart();

renderCart();

form.reset();

phoneVerified = false;

demoOtp = null;

document.getElementById("otpArea")
.classList.add("hidden");

document.getElementById("verifiedStatus")
.classList.add("hidden");

});


// =========================
// MODAL CLOSE
// =========================

document.getElementById("productModal")
.addEventListener("click",function(event){

if(event.target.id === "productModal"){

closeProductModal();

}

});

document.addEventListener("keydown",event=>{

if(event.key === "Escape"){

closeProductModal();

}

});


// =========================
// INITIAL LOAD
// =========================

displayProducts(products);

renderCart();
