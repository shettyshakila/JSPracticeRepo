function averagearr(arr){
let =len = arr.length;
var sum=0;
for (let val of arr){
    sum= sum+val
}
console.log(sum)
let avg = sum/len;
console.log(`average of marks = ${avg}`)
}
averagearr([2,3,4,5,6]);


console.log(" ------------items price after applying 10% offer --------")
function offeritems(price){
    console.log(`before applying offer = ${price}`)
    for (let i =0;i<price.length;i++){
        offer  = price[i]/10;
        price[i] = price[i]-offer;        
    }
     console.log(`after applying offer   = ${price}`) 
}
offeritems([250,300,450,500,690,780])


console.log(" ------------index array with loop - of --------")
function itemArray(items) {
    let idx =0;
    for (let value of items){
          console.log(`value of items at  ${idx} is ${value}`)
                 idx++;
    } 
}
itemArray([40,50,55,60,70])