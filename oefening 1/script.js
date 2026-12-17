let res = await fetch("https://sampleapis.assimilate.be/bitcoin/current");
let btc = await res.json();
console.log(btc);
let spanEL = document.querySelector("span");
spanEL.textContent = btc.bpi.EUR.rate;
