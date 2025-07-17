function reverseString (str){
let count = str.length;
let rev =" ";
    for(let i = count-1;i>=0;i--){

         rev = rev + str.charAt(i)
    }
    console.log(rev)
}
reverseString("shakilashetty")

console.log("----------------------------Method-2--------------------------")
const strng = "javascript programs"
const reversed = strng.split('').reverse().join('');
console.log(reversed)

console.log("----------------------------Method-3--------------------------")

const st = "Java script prgm"
let revrse = "";
for (let i = st.length - 1; i >= 0; i--) {
    revrse += st[i]
}
console.log(revrse);