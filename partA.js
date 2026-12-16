// 1. Return total stock of the values 

const arr = [
    {
        name: "laptop",
        price: 20000,
        qty: 2
    },
    {
        name: "mobile",
        price: 15000,
        qty: 3
    }
]

const output = [];
let stockvalue = 0;

for(let i in arr) {
    if(arr[i].qty !== 0) {
        output.push((arr[i].price * arr[i].qty))
    }
}

console.log(output)

// 2. Returns first non-repeating charater 

const str = "aabbcdd";
const freq = {};
let freqChar = null;

for(let i=0; i<str.length; i++) {
    freq[str[i]] = (freq[str[i]] || 0) + 1
}

for(let i=0; i<str.length; i++) {
    if(freq[str[i]] === 1) {
        freqChar = str[i]
        break;
    }
}

console.log("First non-repeating character is: ", freqChar)