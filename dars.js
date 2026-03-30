// const obj1 = {}
// const obj2 = {}

// console.log(obj1 === obj2) // false , Потому что это разные объекты в памяти, 
 
//копирование объектов
// const object1 = {name : 'Alisher'}
// const object2 = Object.assign({}, object1)

// object2.name = 'Alisherbek'

// console.log(object1) // {name : 'Alisher'}
// console.log(object2) // {name : 'Alisherbek'}  

// // spread operator
// const object3 = {...object1}
// object3.name = 'Alisherbek'
// console.log(object3) // {name : 'Alisherbek'}

// //обединение объектов
// const objA = {a: 1, b1: 2}
// const objB = {b: 3, c: 4}

// const objC = {...objA, ...objB}
// console.log(objC) // {a: 1, b1: 2, b: 3, c: 4} , так как objB перезаписывает значение b из objA

//
const user = {
    name : 'Alisher',
    age : 25,
    city : {
        // name : 'Tashkent',
        population : 2000000
    }
}
console.log(user.city?.name);
console.log('hi');