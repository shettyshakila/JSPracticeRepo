function countChar(str){
    let charCount = {};

for (let char of str){
    if(charCount[char]){
        charCount[char]++;
    }else
    charCount[char] =1;
}
console.log(charCount)
}

countChar("shdsshheeklkhd")


function occurOfthis(strchar, targetChar){
    let count = strchar.length;
    let targetcount =0;

    for (let i =0;i<count;i++){
        if(targetChar === strchar[i]){
            targetcount++;
        }
    }
    console.log(`occurance of ${targetChar} is ${targetcount}`)
}
occurOfthis("shakila shetty", 'e')

