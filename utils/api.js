const axios = require("axios");
const { getToken } = require("../config/auth");

async function callAPI(method, url, data, credentials) {
    const token = await getToken(credentials);

    return axios({
        method,
        url,
        data,
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });
}

module.exports = { callAPI };