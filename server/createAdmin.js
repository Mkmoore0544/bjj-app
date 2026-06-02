const bcrypt = require("bcryptjs");

// CHANGE THESE
const username = "user";
const password = "user123";

bcrypt.hash(password, 10, (err, hash) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log("Encrypted Password:");
  console.log(hash);
});