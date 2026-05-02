const { callAPI } = require("../utils/api");
const { knapsack } = require("./knapsack");
const { Log } = require("../logging_middleware/logger");

async function runScheduler(credentials) {
    try {
        const depotsRes = await callAPI(
            "GET",
            "http://20.207.122.201/evaluation-service/depots",
            null,
            credentials
        );

        const vehiclesRes = await callAPI(
            "GET",
            "http://20.207.122.201/evaluation-service/vehicles",
            null,
            credentials
        );

        const depots = depotsRes.data.depots;
        const tasks = vehiclesRes.data.vehicles;

        for (let depot of depots) {
            const result = knapsack(tasks, depot.MechanicHours);

            console.log(
                `Depot ${depot.ID} → Max Impact: ${result}`
            );

            await Log(
                "backend",
                "info",
                "service",
                `Depot ${depot.ID} processed with impact ${result}`,
                credentials
            );
        }
    } catch (err) {
        console.error(err);
    }
}

module.exports = { runScheduler };