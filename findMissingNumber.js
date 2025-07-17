function missingNumber(arr){

    for (let i =0;i<arr.length;i++){
        //10,11,12,13,15
        //0 ,1, 2, 3, 4
        //i = 3
        //
       if(arr[i +1] != arr[i] + 1) {
        return arr[i] +1;
       }
    }
    return null;
}
let misArr = missingNumber([10,11,12,13,15])
console.log(misArr)

