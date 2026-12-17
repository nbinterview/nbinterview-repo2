const productArr = [
    {
        name: "Books",
        price: 2000,
        quantity: 2
    },
    {
        name: "Mobiles",
        price: 20000,
        quantity: 3
    },
    {
        name: "TV",
        price: 100000,
        quantity: 3
    },
    {
        name: "Watch",
        price: 3000,
        quantity: 3
    },
    {
        name: "keyboard",
        price: 2000,
        quantity: 0
    }
]

const totalStackValue = productArr?.map((data) => data?.price * data?.quantity)
const mostExpensiveProduct = productArr.reduce((max, product) => product.price > max.price ? product : max)
const zeroQuantityValue = productArr?.filter((data) => data.quantity === 0)

console.log("totalStackValue", totalStackValue)
console.log("zeroQuantityValue", zeroQuantityValue)
console.log("mostExpensiveProduct", mostExpensiveProduct)

const str = "aabbcdd"
const firstNonRepeatFrequency = (str) => {
    const charCount = {};
    for (const char of str) {
        if (charCount[char]) {
            charCount[char]++
        } else {
            charCount[char] = 1
        }
    }

    for (const char of str) {
        if (charCount[char] === 1) {
            return char;
        }
    }

    return null;
}


const output = firstNonRepeatFrequency(str)
console.log("output", output)