const { callAPI } = require("../utils/api");

function getWeight(type) {
    if (type === "Placement") return 3;
    if (type === "Result") return 2;
    return 1;
}

async function getTopNotifications(credentials) {
    const res = await callAPI(
        "GET",
        "http://20.207.122.201/evaluation-service/notifications",
        null,
        credentials
    );

    const notifications = res.data.notifications;

    notifications.sort((a, b) => {
        const scoreA =
            getWeight(a.Type) +
            new Date(a.Timestamp).getTime();

        const scoreB =
            getWeight(b.Type) +
            new Date(b.Timestamp).getTime();

        return scoreB - scoreA;
    });

    return notifications.slice(0, 10);
}

module.exports = { getTopNotifications };