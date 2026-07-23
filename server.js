const express = require("express");

const app = express();

app.use(express.json());

const PORT = 3000;

const sensorData = [];


app.get("/", (req, res) => {
    res.send("Hello World");
});


app.get("/status", (req, res) => {
    res.json({
        status: "online",
        message: "Server is running"
    });
});


app.get("/device/:name", (req, res) => {

    res.json({
        device: req.params.name
    });

});


app.post("/device/sensor1/data", (req, res) => {

    const reading = req.body;

    sensorData.push(reading);

    res.json({
        message: "Sensor data received successfully.",
        data: reading
    });

});


app.get("/device/sensor1/data", (req, res) => {

    res.json(sensorData);

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});