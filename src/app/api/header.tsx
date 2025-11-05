import moment from "moment";
import config from "../../../config";

export function header(custParam: string = "") {
  const { API_SECRET, API_KEY } = config;

  const CryptoJS = require("crypto-js");
  var timestamp = moment().unix().toString();
  var plainText = API_KEY + API_SECRET + timestamp;
  var sha256Hash = CryptoJS.SHA256(plainText);
  var base64 = CryptoJS.enc.Base64.stringify(sha256Hash);
  const decodedCustparam = Buffer.from(custParam, 'hex').toString('utf-8');

  return {
    "X-API-KEY": API_KEY,
    "X-TIMESTAMP": timestamp,
    "X-SIGNATURE": base64,
    "X-CUST-PARAM": decodedCustparam,
  };
}
