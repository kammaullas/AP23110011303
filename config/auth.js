const axios = require("axios");

let token = null;

async function getToken(credentials) {
    if (token) return token;

    const res = await axios.post(
        "http://20.207.122.201/evaluation-service/auth",
        credentials
    );

    token = res.data.access_token;
    return token;
}

module.exports = { getToken };