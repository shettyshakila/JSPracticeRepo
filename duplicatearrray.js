function duplicateArray(arr){
const uniqueArray = [];
const seen = {};
    for (let val of arr){
        if(!seen[val]){
            uniqueArray.push(val);
            seen[val] = true;
        }
    }
console.log(uniqueArray)
}
duplicateArray([1,2,3,4,1,1,2,2,3,3,6,78,5,9,5,6])

console.log("------------------method 2 - -------------")


function duplicateArray1(arr3){
const uniqueArray1 = [];
const seen1 = {};
    for (let val1 of arr3){
        if(seen1[val1]){
        if(!uniqueArray1.includes(val1)){
            uniqueArray1.push(val1) 
        }
        }
        else {
            seen1[val1] = true;
        }
    }
console.log(uniqueArray1)
}
duplicateArray1([55,66,88,99,55,77,66,99,22,33,44,22,11,22,44])


console.log("------------------method 3- -------------")
const arr1 = [1, 2, 3, 2, 4, 1, 5];
const uniqueArr = [...new Set(arr1)];
console.log(uniqueArr); 

console.log("------------------method 4 - -------------")
const arr2 = [1, 2, 3, 2, 4, 1, 5];
const uniqueArr1 = arr2.filter((value, index) => arr2.indexOf(value) === index);
console.log(uniqueArr1);