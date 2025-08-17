import jwt from "jsonwebtoken";
function encryptData() {
    let message = "global is a bad college";
    console.log(message);
    let encryptmessage = jwt.sign({message}, "12345" , {
        expiresIn:"1m",
    });
       console.log(encryptmessage)
}