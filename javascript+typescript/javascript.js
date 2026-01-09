const renderCategory = () => {
  const categoryCardOption = [
    { label: "Used Card", value: "used-card" },
    { label: "Sell Card", value: "sell-card" },
    { label: "Buy Card", value: "buy-card" },
    { label: "Test Cart", value: "test-card" },
  ];
  const categoryRender = categoryCardOption.map((item) => {
    const stringHTML = `<option value="${item.value}">${item.label}</option>`;
    return stringHTML;
  });
  // console.log(categoryRender)
  document.getElementById("category-card").innerHTML = categoryRender;
};
/*
<option value="used-card">Used Card</option>
<option value="sell-card">Sell Card</option>
<option value="buy-card">Buy Card</option>
*/
/*practical*/
/* <div class="box-trending">
            <div class="logo-trending">
              
              <img src="img/bmw-1.jpg" width="100%" height="auto" />
            </div>
            <div class="trending-main">BMW version</div>
            <div class="trending-sub gray">25.000 Vehicle</div>
          </div> */
const renderTrending = () => {
  // const carOption = [
  //   {
  //     link: '<img src="img/bmw-1.jpg" width="100%" height="auto" />',
  //     carName: "BMW1",
  //     carPrice: "250000",
  //     category: 'BMW',
  //   },
  //   {
  //     link: '<img src="img/bmw-1.jpg" width="100%" height="auto" />',
  //     carName: " version",
  //     carPrice: "300000",
  //     category: 'BMW',
  //   },
  //   {
  //     link: '<img src="img/bmw-1.jpg" width="100%" height="auto" />',
  //     carName: "BMW3",
  //     carPrice: "350000",
  //     category: 'BMW'
  //   },
  //   {
  //     link: '<img src="img/bmw-1.jpg" width="100%" height="auto" />',
  //     carName: "BMW4",
  //     carPrice: "370000",
  //     category: 'BMW'
  //   },
  // ];

  let carOption = [];
  const isCheckTrendingSome = carOption.some(
    (car) => Number(car.carPrice) <= 250000
  );
  if (isCheckTrendingSome) {
    document.getElementById("txt-result-some").innerHTML =
      "Tồn tại chiếc xe có giá dưới 250000";
  } else {
    document.getElementById("txt-result-some").innerHTML = "Không tồn tại";
  }
  const isCheckTrendingEvery = carOption.every((car) => car.category === "BMW");
  if (isCheckTrendingEvery) {
    document.getElementById("txt-result-every").innerHTML =
      "Tất cả các xe đều là BMW";
  } else {
    document.getElementById("txt-result-every").innerHTML =
      "Tồn tại xe không cùng loại BMW";
  }
  const renderResult = (result) => {
    const groupTrendingRender = result.map((car) => {
      return `<div class="box-trending" onclick = "window.location.href = './detail/index.html?id=${car.id}'">
            <div class="logo-trending">
              
              ${car.link}
            </div>
            <div class="trending-main">${car.carName}</div>
            <div class="trending-sub gray">${car.carPrice}</div>
          </div>`;
    });
    document.getElementById("group-trending").innerHTML =
      groupTrendingRender.join(" ");
  };
  fetch("https://jsonplaceholder.typicode.com/users", { method: "GET" })
    .then((response) => response.json())
    .then(data => {
      carOption = data.map(item => {
        return {
          id: item.id,
          link: '<img src="img/bmw-1.jpg" width="100%" height="auto" />',
          carName: item.name,
          carPrice: 31000,
          category: item.company.name,

        }
      }),
        renderResult(carOption);
    });

  document.getElementById("search-trending").addEventListener("keyup", (e) => {
    const { value } = e.target;
    let resultTrending = [...carOption];
    if (value) {
      resultTrending = resultTrending.filter((car) => {
        return (
          car.carName.toUpperCase().indexOf(String(value).toUpperCase()) !== -1
        );
      });
    }
    renderResult(resultTrending);
  });
};
document.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    document.getElementById("wrapper-header-mobile").classList.add("sticky");
  } else {
    document.getElementById("wrapper-header-mobile").classList.remove("sticky");
  }
});
renderCategory();
renderTrending();
