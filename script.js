let total = 0;

/* Restaurant predefined menu prices */
let menuPrices = {
    "Chicken Burger": 450,
    "Pizza": 1200,
    "Pasta": 850,
    "BBQ Platter": 1500,
    "Sandwich": 400,
    "French Fries": 300
};

function openOrder(){
    document.getElementById("orderBox").style.display = "flex";
}

function closeOrder(){
    document.getElementById("orderBox").style.display = "none";
}

function addOrder(){
    let select = document.getElementById("orderSelect");
    let dishName = select.value;

    if(dishName === ""){
        alert("Dish select karo!");
        return;
    }

    let price = menuPrices[dishName];

    let li = document.createElement("li");
    li.innerHTML = `
        <span>${dishName} - <b>Rs ${price}</b></span>
        <span class="delete-btn" onclick="removeOrder(this, ${price})">❌</span>
    `;

    document.getElementById("orderList").appendChild(li);

    total += price;
    document.getElementById("totalPrice").innerText = total;

    select.value = "";
}

function removeOrder(element, price){
    element.parentElement.remove();
    total -= price;
    document.getElementById("totalPrice").innerText = total;
}
function submitOrder(){
    let orderList = document.getElementById("orderList");

    if(orderList.children.length === 0){
        alert("Order empty hai!");
        return;
    }

  
    orderList.innerHTML = "";
    total = 0;
    document.getElementById("totalPrice").innerText = total;

   
    closeOrder();

    
    document.getElementById("successPopup").style.display = "flex";
}

function closeSuccess(){
    document.getElementById("successPopup").style.display = "none";
}
