// destrucure mean extract karna y copy karna array ya obj me se 

// Array Destructure
let arr = [12,'ayan',false]
const [val1,val2,val3] = arr
console.log(val1,val2,val3)


// Object Destructuring
let obj ={
    name:'hasan',
    age:22,
    email:'hasancoder66@gmail.com'
}

const {name} =obj
console.log(name)

//  Object Destructuring #EXAMPLE
function abc({name,email,age}){
    console.log(name,age,email)
}
abc(obj)


// Array Destructure #EXAMPLE 
// rest #is use to collect multiple item into single array
let num = [1,1212,2,23,44,44]
let [n1,n2,n3,...n4] = num
console.log(n4)


// spread khol deta hai aarray ko
// spread operator use to expand an iterable 
let array = [12,43,32,4,65,3]
function num2(array){
    console.log(`exaample of spread operator `,...array)
}
num2(array)


// example of SPREAD OPE...
let no1 = [1,2,3,4]
let no2 = [5,6,7,8,9]
let combinedArr = [...no1,...no2]
console.log(combinedArr)