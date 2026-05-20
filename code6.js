// ! OS MODULE

const { log } = require("console");
const os = require("os")

console.log("platform:", os.platform());

console.log(os.hostname());

console.log(os.homedir());



console.log("User:", os.userInfo());

//! os cpu architecture
console.log("CPU Architecture:", os.arch());

//! System Memory

console.log("Free Memory:", os.freemem(), "bytes");

//! Total Memory
console.log("Total memory:", os.totalmem());

//! System Uptime

console.log("System uptime", os.uptime());

//! Operating system name 
console.log("Opearting system:", os.type());
