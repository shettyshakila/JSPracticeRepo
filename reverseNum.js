function revNum(num){
    if (num ==0 && num<=9){
        return num;        
    }
let rem ;
let rev=0;
    while(num!=0){
        rem = num%10;
        rev = rev *10 + rem;
        num = Math.floor(num/10); // math.floor - rounds down the decimal to the nearest whole number
    }
    console.log(rev)
}
revNum(55558)