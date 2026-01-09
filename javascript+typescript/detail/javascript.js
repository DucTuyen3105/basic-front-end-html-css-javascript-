const params = new Proxy(new URLSearchParams(window.location.search), {
  get: (searchParams, prop) => searchParams.get(prop),
});
// Get the value of "some_key" in eg "https://example.com/?some_key=some_value"
let { id } = params;
let productDetail = {
    id : '',
    price : 0,
    category: ' ',
    price: 0,
    quantity: 1,
};

let count = 1;
//* giả sử vì api trả về không có giá tiền */
let priceProductRender = 0;
let totalPrice = 0;
let txtCount = document.getElementById("txtCount");
let btnIncrease = document.getElementById("btnIncrease");
let btnDecrease = document.getElementById("btnDecrease");
let priceProduct = document.getElementById("price-product");
let addCart = document.getElementById('add-cart')
txtCount.innerHTML = count;
fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { method: "GET" })
  .then((response) => response.json())
  .then((data) => {
    //   carOption = data.map(item => {
    //     return {
    //       id: item.id,
    //       link: '<img src="img/bmw-1.jpg" width="100%" height="auto" />',
    //       carName: item.name,
    //       carPrice: 31000,
    //       category: item.company.name,

    //     }
    //   }),
    //     renderResult(carOption);
    document.getElementById("name-product").innerHTML = data.name;
    document.getElementById("category-product").innerHTML = data.company.name;
    priceProduct.innerHTML = 60000 + ' VND';
    //* giả sử api trả về *//
    priceProductRender = 60000
    totalPrice = 60000
    //*gán productDetail 
    productDetail.id = data.id
    productDetail.name = data.name
    productDetail.category = data.company.name
    productDetail.price = 60000
  });
btnIncrease.addEventListener("click", () => {
  count += 1;
  txtCount.innerHTML = count;
  totalPrice += priceProductRender;
  priceProduct.innerHTML = totalPrice + ' VND'
  productDetail.price = totalPrice
});
btnDecrease.addEventListener("click", () => {
    if(count == 1) return
    count -= 1;
    txtCount.innerHTML = count;
    totalPrice -= priceProductRender
    priceProduct.innerHTML = totalPrice + ' VND'
    productDetail.price = totalPrice
});
addCart.addEventListener("click",()=>{
    addProductToLocalStorage(productDetail,count)
});
const addProductToLocalStorage = (productDetail,quantity) => {
    let products = JSON.parse(localStorage.getItem('products')) || []
    const existingProductIndex = products.findIndex(product => {
        if(product.id === productDetail.id) return product
    })
    if(existingProductIndex !== -1)
    {
        products[existingProductIndex].quantity += quantity
    }else{
        productDetail.quantity = quantity
        products.push(productDetail)
    }
    console.log(products)
    localStorage.setItem('products',JSON.stringify(products))
}