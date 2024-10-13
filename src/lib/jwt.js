import jsonwebtoken from "jsonwebtoken";
import util from "util";

/**
 * Verifies cookie
 * @function
 * @param {string} token
 * @param {string} secretOrPublicKey
 */
const verify = util.promisify(jsonwebtoken.verify);

/**
 * Signs cookie
 * @function
 * @param {string | Buffer | object} payload
 * @param {string} secretOrPublicKey
 */
const sign = util.promisify(jsonwebtoken.sign);
const decode = util.promisify(jsonwebtoken.decode);

export default {
	verify, 
	sign,
	decode
}