// alert("JS connected");
let cart = [];
const cartItems =document.getElementById("cart-items");
const  totalE1 = document.getElementById("total");
const addButton = document.querySelectorAll(".add-btn");
//Adding items to cart
addButton.forEach(button=>{button.addEventListener("click",()=>{
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    cart.push({name,price});
    updateCart();
});
});
//Update cart UI
function updateCart(){
    cartItems.innerHTML=" ";
    let total = 0;
    cart.forEach((item , index) => {
        total+=item.price;
     const li = document.createElement("li");
     li.innerHTML=`${item.name}- ₹ ${item.price} 
    <span class="remove" onClick="removeItem(${index})">X</span>`;
     cartItems.appendChild(li);
    });
    totalE1.textContent = total;
}
function removeItem(index){
    cart.splice(index,1);
    updateCart();
}