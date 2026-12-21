// Task 1: hello-node (Easy)
// Run your first file with Node and read a word from the command line.
//
// - Open the Terminal in this folder. Run: node hello.js Ana
// - process.argv is an array. The first two items are paths. Your word is process.argv[2].
// - Print Hello, and the name and an exclamation mark.
// - If nobody gives a name (node hello.js), use "stranger".
//
// Expected result:
// node hello.js Ana  ->  Hello, Ana!
// node hello.js  ->  Hello, stranger!// three.js lodar.js prettier 
// three.js, lodar.js, prettier 
// your code 
const username = process.argv[2] || "stranger";
console.log("Hello, " + username + "!");

