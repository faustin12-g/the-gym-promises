// const extractWordsAndNumbers = (arr) => {
//     const flatten = (input) => {
//         let words = "";
//         let nums = "";
//         return input.reduce((acc, val)=>{
//             if(Array.isArray(val))
//             {
//                return flatten()
//             }
//             else{
//                 return nums += val
//             }
//         })
//     }
// }

// console.log(extractWordsAndNumbers([1,2,4,[2,4,5,[2,3]]], [2,4]))



let person = {
    name:{firstName:"John", lastName:"Smith"}
}

let display = ({name:{ firstName, lastName }}) => {
    console.log(`Hello ${firstName} ${lastName}! How are you doin' today? It's been while since we last talk. We are ${new Date()}`);
};

display(person); 