const categoryCardOption = [
    {label: "Used Card",value: "used-card"},
    {label: "Sell Card",value: "sell-card"},
    {label: "Buy Card",value: "buy-card"},
    {label: "Test Cart",value: "test-card"}
]
const categoryRender = categoryCardOption.map((item)=>{
    const stringHTML = `<option value="${item.value}">${item.label}</option>`
    return stringHTML;
});
// console.log(categoryRender)
document.getElementById('category-card').innerHTML = categoryRender;
/*
<option value="used-card">Used Card</option>
<option value="sell-card">Sell Card</option>
<option value="buy-card">Buy Card</option>
*/
/*pratical*/
/*
<div class="box-finding">
            <div class="logo-finding">
              <img src="img/bmw-car-1.png" width="100%" height="auto" />
            </div>
            <div class="box-content-finding">
              <div class="finding-main">BMW version</div>
              <div class="btn btn-secondary">25.000 Vehicle</div>
            </div>
          </div>
          */
const carOption = [
    {link : '<img src="img/bmw-car-1.png" width="100%" height="auto" />',carName : 'BMW1 version', carQuantity : '25.000'},
    {link : '<img src="img/bmw-car-1.png" width="100%" height="auto" />',carName : 'BMW2 version', carQuantity : '30.000'},
    {link : '<img src="img/bmw-car-1.png" width="100%" height="auto" />',carName : 'BMW3 version', carQuantity : '30.000'},
    {link : '<img src="img/bmw-car-1.png" width="100%" height="auto" />',carName : 'BMW4 version', carQuantity : '30.000'},
]
const carRender = carOption.map(car => {
    const stringHTML = `<div class="box-finding">
            <div class="logo-finding">
              ${car.link}
            </div>
            <div class="box-content-finding">
              <div class="finding-main">${car.carName}</div>
              <div class="btn btn-secondary">${car.carQuantity}</div>
            </div>
          </div>`
    return stringHTML
})
document.getElementById('group-finding').innerHTML = carRender