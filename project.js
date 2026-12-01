    const graphicscardstore = [
        {
            name: "RTX5090" 
            ,brand: "NVIDIARTX"
            ,generation: "RTX50Series" 
            ,price: 1999
            ,image: "img/5090.jpg"
        }
        ,{
            name: "RTX5080"
            ,brand: "NVIDIARTX"
            ,generation: "RTX50Series"
            ,price: 999
            ,image: "img/5080.jpg"
        }
        ,{
            name: "RTX5070TI"
            ,brand: "NVIDIARTX"
            ,generation: "RTX50Series"
            ,price: 749
            ,image: "img/5070ti.jpg"
        }
        ,{
            name: "RTX5070" 
            ,brand: "NVIDIARTX"
            ,generation: "RTX50Series"
            ,price: 549
            ,image: "img/5070.jpg"
        }
        ,{
            name: "RTX5060TI16GB"
            ,brand: "NVIDIARTX"
            ,generation: "RTX50Series"
            ,price: 429
            ,image: "img/5060ti16gb.jpg"
        }
        ,{
            name: "RTX5060TI8GB"
            ,brand: "NVIDIARTX"
            ,generation: "RTX50Series"
            ,price: 379
            ,image: "img/5060ti8gb.jpg"
        }
        ,{
            name: "RTX5060"
            ,brand: "NVIDIARTX"
            ,generation: "RTX50Series"
            ,price: 299
            ,image: "img/5060.jpg"
        }
        ,{
            name: "RTX5050"
            ,brand: "NVIDIARTX"
            ,generation: "RTX50Series"
            ,price: 249
            ,image: "img/5050.jpg"
        }
        ,{
            name: "RTX4060"
            ,brand: "NVIDIARTX"
            ,generation: "RTX40Series"
            ,price: 299
            ,image: "img/4060.jpg"
        }
        ,{
            name: "RTX4060TI8GB"
            ,brand: "NVIDIARTX"
            ,generation: "RTX40Series"
            ,price: 399
            ,image: "img/4060ti8gb.jpg"
        }
        ,{
            name: "RTX4060TI16GB"
            ,brand: "NVIDIARTX"
            ,generation: "RTX40Series"
            ,price: 499
            ,image: "img/4060ti16gb.jpg"
        }
        ,{
            name: "RTX4070"
            ,brand: "NVIDIARTX"
            ,generation: "RTX40Series"
            ,price: 599
            ,image: "img/4070.jpg"
        }
        ,{
            name: "RTX4070TI"
            ,brand: "NVIDIARTX"
            ,generation: "RTX40Series"
            ,price: 799
            ,image: "img/4070ti.jpg"
        }
        ,{
            name: "RTX4080"
            ,brand: "NVIDIARTX"
            ,generation: "RTX40Series"
            ,price: 999
            ,image: "img/4080.jpg"
        }
        ,{
            name: "RTX4090"
            ,brand: "NVIDIARTX"
            ,generation: "RTX40Series"
            ,price: 1599
            ,image: "img/4090.jpg"
        }
        ,{
            name: "RX9070XT" 
            ,brand: "RADEONRX"
            ,generation: "RX9000Series"
            ,price: 599
            ,image: "img/9070xt.jpg"
        }
        ,{
            name: "RX9070"
            ,brand: "RADEONRX"
            ,generation: "RX9000Series"
            ,price: 549
            ,image: "img/9070.jpg"
        }
        ,{
            name: "RX9060XT"
            ,brand: "RADEONRX"
            ,generation: "RX9000Series"
            ,price: 349
            ,image: "img/9060xt.jpg"
        }
        ,{
            name: "RX9050"
            ,brand: "RADEONRX"
            ,generation: "RX9000Series"
            ,price: 279
            ,image: "img/9050.jpg"
        }
        ,{
            name: "RX7900XTX" 
            ,brand: "RADEONRX"
            ,generation: "RX7000Series"
            ,price: 999
            ,image: "img/7900xtx.jpg"
        }
        ,{
            name: "RX7900XT"
            ,brand: "RADEONRX"
            ,generation: "RX7000Series"
            ,price: 899
            ,image: "img/7900xt.jpg"
        }
        ,{
            name: "RX7900GRE"
            ,brand: "RADEONRX"
            ,generation: "RX7000Series"
            ,price: 549
            ,image: "img/7900gre.jpg"
        }
        ,{
            name: "RX7800XT" 
            ,brand: "RADEONRX"
            ,generation: "RX7000Series"
            ,price: 499
            ,image: "img/7800xt.jpg"
        }
        ,{
            name: "RX7700XT"
            ,brand: "RADEONRX"
            ,generation: "RX7000Series"
            ,price: 449
            ,image: "img/7700xt.jpg"
        }
        ,{
            name: "RX7600XT" 
            ,brand: "RADEONRX"
            ,generation: "RX7000Series"
            ,price: 329
            ,image: "img/7600xt.jpg"
        }
        ,{
            name: "RX7600"
            ,brand: "RADEONRX"
            ,generation: "RX7000Series"
            ,price: 269
            ,image: "img/7600.jpg"
        }
        ,{
            name: "B570"
            ,brand: "INTELARC"
            ,generation: "BATTLEMAGE"
            ,price: 219
            ,image: "img/b570.jpg"
        }
        ,{
            name: "B580"
            ,brand: "INTELARC"
            ,generation: "BATTLEMAGE"
            ,price: 249
            ,image: "img/b580.jpg"
        }
    ]
        function filterbynbg(parameter, parameter2){
            return graphicscardstore.filter(card=>card[parameter] === parameter2)
    }
        function filterbyprice(minimum, maximum){
            return graphicscardstore.filter(card=>card.price >= minimum && card.price <= maximum )
        }
    const cart = []
function addtocart(itemname){
        cart.push(graphicscardstore.find((graphicscard)=>graphicscard.name === itemname))
}
//function removefromcart(itemname){
  //      cart.splice(cart.indexOf(itemname),1)
//}
function removefromcart(itemname){
    let index = cart.findIndex(item => item.name === itemname);
    if(index !== -1){
        cart.splice(index, 1);
    }
}
function totalcost(cart){
    cost = 0
    i = 0
    while(i+1<=cart.length){
        cost += cart[i].price
        i++
    }
    return cost
}
function inject(itemname){
    const container = document.querySelector(".container");
    let index = graphicscardstore.findIndex(graphicscard => graphicscard.name === itemname)
    container.insertAdjacentHTML(
        "beforeend",
        `<div class="Card">
            <h2 class="itemname">${itemname}</h2>
            <h3 class="price">$${graphicscardstore[index].price}</h3>
            <img src="${graphicscardstore[index].image}" alt="${itemname}"/>
            <h4 class="brand">${graphicscardstore[index].brand}</h4>
            <h5 class="generation">${graphicscardstore[index].generation}</h5>
            <button class="addcart"  data-itemname="${itemname}">Add to Cart</button>
        </div>`,
    );
}
for(i=0; i<graphicscardstore.length; i++){
    inject(graphicscardstore[i].name)
}
const Cards = document.querySelectorAll(".Card");
const btns = document.querySelectorAll(".filter");
btns.forEach(btn => {
btn.addEventListener("click", function(event){
    const category = event.target.closest(".filter").getAttribute("data-filtertype");
    Cards.forEach(Card => {
        let detail = Card.querySelector("." + category);
        if(category === "all"){
            Card.style.display = "flex";
        }
        else if(detail && detail.textContent.trim() === btn.textContent.trim()){
            Card.style.display = "flex";
        }
        else{
            Card.style.display = "none";
        }
    });
    
});
});
function showcart(itemname){
    const cartcontainer = document.querySelector("#cart");
    let cartindex = cart.findIndex(cart => cart.name === itemname)
    cartcontainer.insertAdjacentHTML(
        "beforeend",
        `<div class="cartitem">
            <img src="${cart[cartindex].image}" alt="${itemname}"/>
            <h2 class="cartitemname">${itemname}</h2>
            <h3 class="cartprice">$${cart[cartindex].price}</h3>
            <button class="removecart" data-itemname="${itemname}">Remove from Cart</button>
        </div>`,
    );
}
function updatecart(){
    const cartcontainer = document.querySelector("#cart");
    cartcontainer.innerHTML = "";
    for(let i = 0; i < cart.length; i++){
        showcart(cart[i].name);
    }
    const carttitle = document.querySelector("#carttitle");
    carttitle.textContent = `Cart Total: $${totalcost(cart)}`;
}
const cartbtns = document.querySelectorAll(".addcart")
cartbtns.forEach(cartbtn =>{
    cartbtn.addEventListener("click", function(event){
        addtocart(event.target.closest(".addcart").getAttribute("data-itemname"));
        updatecart();
    })
})
const cartcontainer = document.querySelector("#Cart");
cartcontainer.addEventListener("click", function(event){
    const removebtn = event.target.closest(".removecart");
        const itemname = removebtn.getAttribute("data-itemname");
        removefromcart(itemname);
        updatecart();
});