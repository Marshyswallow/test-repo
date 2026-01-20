document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "product1", price: 29.99 },
    { id: 2, name: "product2", price: 29.99 },
    { id: 3, name: "product3", price: 29.99 },
  ];

  const cart=[];
const  productList=document.getElementById("product_list")
const cartItems=document.getElementById("cart_items")
const emptyCartMessage=document.getElementById("message")
const cartTotalMessage=document.getElementById("cart_total")
const totalPriceDisplay=document.getElementById("total_price" )
const checkoutBtn=document.getElementById("checkout_btn")


products.forEach(product => {
  const productDiv=document.createElement("div")
  productDiv.classList.add("product");
  productDiv.innerHTML=`
  <span>${product.name}-$${product.price.toFixed(2)}</span>
  <button data-id="${product.id}">Add to Cart</button>`;
  productList.appendChild(productDiv);
});

productList.addEventListener("click",(e)=>{
 if(e.target.tagName==="BUTTON"){
    const productId=(e.target.getAttribute("data-id"));
    const product=products.find(p=> p.id===productId);
    addTocart(product);
 }
});

function addTocart(product){
  cart.push(product)
  console.log(cart)
}


});
 
