const users = [
  {
    id: 1,
    name: "Nguyen Van A",
    age: 22,
    gender: "male",
    score: 8.5,
    isActive: true,
    skills: ["HTML", "CSS", "JavaScript"],
    address: { city: "Ha Noi", district: "Cau Giay" },
  },
  {
    id: 2,
    name: "Tran Thi B",
    age: 19,
    gender: "female",
    score: 7.2,
    isActive: false,
    skills: ["Python", "SQL"],
    address: { city: "Da Nang", district: "Hai Chau" },
  },
  {
    id: 3,
    name: "Le Van C",
    age: 25,
    gender: "male",
    score: 9.1,
    isActive: true,
    skills: ["Java", "Spring", "Docker"],
    address: { city: "Ho Chi Minh", district: "Quan 1" },
  },
  {
    id: 4,
    name: "Pham Thi D",
    age: 21,
    gender: "female",
    score: 6.8,
    isActive: true,
    skills: [],
    address: { city: "Ha Noi", district: "Dong Da" },
  },
  {
    id: 5,
    name: "Hoang Van E",
    age: 28,
    gender: "male",
    score: 5.9,
    isActive: false,
    skills: ["C++", "Algorithms"],
    address: { city: "Hai Phong", district: "Le Chan" },
  },
];
/*map*/
/* lưu ý về key sau */
const newArrayMap = users.map(user => ({
    id : user.id * 2,
      ...user,
})
)

// console.log(newArrayMap)
/*filter*/
const newArrayFilter = users.filter(user => user.id % 2 == 0)
// console.log(newArrayFilter)
/*reduce*/
const newArrayReduce1 = users.reduce((prev,cur)=>{
    if(cur.id % 2 == 0)
    {
        prev += cur.id;
    }
    return prev;
},0)
// console.log(newArrayReduce1)
const newArrayReduce2 = users.reduce((prev,cur)=>{
    if(cur.id % 2 === 0)
    {
        prev.push(cur)
    }
    return prev;
},[])
// console.log(newArrayReduce2)
/*some*/
const newArraySome = users.some(user => user.id % 2 === 0);
// console.log(newArraySome)
/* trả về boolean */
tmp = [{id : 2},{id : 4}]
const newArrayEvery = tmp.every(user => user.id % 2 === 0);
// console.log(newArrayEvery);
/*find tìm phần tử đầu tiên thỏa mãn điều kiện */
const newArrayFind = users.find(user => user.id % 2 === 0);
// console.log(newArrayFind);
/* find index tìm vị trí đầu tiện */
const newArrayFindIndex = users.findIndex(user => user.id % 2 === 0);
console.log(newArrayFindIndex);