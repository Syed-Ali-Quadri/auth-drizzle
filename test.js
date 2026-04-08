// const crypto = require('crypto');

// // Generate 16 random bytes synchronously
// const buffer = crypto.randomBytes(166);
// console.log(`${buffer.length} bytes: ${buffer}`);
// console.log(`${buffer.length} bytes in string: ${buffer.toString()}`);
// console.log(`${buffer.length} bytes in string hex: ${buffer.toString('hex')}`);


// import generateToken from "./src/app/common/utilities/generate-token.ts";
// // const generateToken = require("./src/app/common/utilities/generate-token");

// console.log(generateToken());

import EmailService from "./src/app/common/config/email.ts";

EmailService.sendEmailForMagicLink("syedaliquadri100@gmail.com", {magicLinkUrl: "https://www.google.com"})