
const { runScheduler } = require("./vehicle_maintenance_scheduler/scheduler");
const { getTopNotifications } = require("./notification_app_be/priority");

const credentials = {
    "email": "ullas_kamma@srmap.edu.in",
    "name": "kamma ullas",
    "rollNo": "ap23110011303",
    "accessCode": "QkbpxH",
    "clientID": "72ba5aea-c8d7-40a7-bf08-e5164931ea18",
    "clientSecret": "hSrnEgvAzwTDNEek"
    };

(async () => {
    await runScheduler(credentials);

    const top = await getTopNotifications(credentials);
    console.log("Top Notifications:", top);
})();