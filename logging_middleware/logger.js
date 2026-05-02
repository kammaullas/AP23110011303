const { callAPI } = require("../utils/api");

async function Log(stack, level, pkg, message, credentials) {
    try {
        await callAPI(
            "POST",
            "http://20.207.122.201/evaluation-service/logs",
            {
                stack,
                level,
                package: pkg,
                message
            },
            credentials
        );
    } catch (err) {
        console.error("Logging failed:", err.message);
    }
}

module.exports = { Log };