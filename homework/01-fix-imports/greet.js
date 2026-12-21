export default function greet(name) {  //فيه ديفولت يعني لما تسوي امبورت بدون اقواس 
  return "Hello, " + name + "!";
}

export function shout(text) { //نسوي لها اقواس الشوت لما نسوي لها امبورت 
  return text.toUpperCase() + "!";
}
