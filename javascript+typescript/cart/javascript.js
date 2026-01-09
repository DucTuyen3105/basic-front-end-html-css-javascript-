const renderCart = () => {
  const bodyCart = document.getElementById("body-cart");
  const totalPriceRender = document.getElementById('total-price');
  const products = JSON.parse(localStorage.getItem("products"));
  console.log(products)
  const totalPrice = products.reduce((sum,item) => {
    return sum += Number(sum) + Number(item.price) * Number(item.quantity)
  },0)
  const bodyCartRender = products.map((item) => {
    const stringHTML = 
    // `<div class="row-cart">
    //           <div class="col-1"><img src = "/javascript+typescript/img/bmw-1.jpg" width = "70px"></div>
    //           <div class="col-2">${item.name}</div>
    //           <div class="col-3">${item.quantity}</div>
    //           <div class="col-4">
    //           <div class = "btn btn-main" id = "remove-id-${item.id}"><img src = "/javascript+typescript/img/bin.png" width = "20px" height = "auto"></div>
    //           </div>
    //         </div>`;
    ` <div class="row-cart">
              <div class="col-1">
                <img src="/javascript+typescript/img/bmw-1.jpg" width="70px" />
              </div>
              <div class="col-2">${item.name}</div>
              <div class="col-3">
                <div class = "btn btn-main" id = "decrease">-</div>
                <div class = "count" id = "cnt">${item.quantity}</div>
                <div class = "btn btn-main" id = "increase">+</div>
              </div>
              <div class="col-4">
                <div class="btn btn-main" id="remove-id-${item.id}">
                  <img
                    src="/javascript+typescript/img/bin.png"
                    width="20px"
                    height="auto"
                  />
                </div>
              </div>
            </div>`
    return stringHTML;
  });
  bodyCart.innerHTML = bodyCartRender.join(" ");
  totalPriceRender.innerHTML = totalPrice
  addRemoveListener();
};
/*Trong javascript khi gọi hàm render thì chỉ render đúng 1 lần */
const addRemoveListener = () => {
  const products = JSON.parse(localStorage.getItem("products"))
  products.forEach((element) => {
    const removeButton = document.getElementById(`remove-id-${element.id}`);
    if (removeButton) {
      removeButton.addEventListener("click", () => {
        const newProducts = products.filter((item) => item.id !== element.id);
        localStorage.setItem('products',JSON.stringify(newProducts));
        renderCart()
      });
    }
  });
};
renderCart();
