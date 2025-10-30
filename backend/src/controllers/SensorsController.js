let sensors = [];
let nextId = 1;

module.exports = {
  async store(req, res) {
    const newSensor = { ...req.body, id: nextId++ };
    sensors.push(newSensor);
    res.json(newSensor);
  },

  async index(req, res) {
    res.json(sensors);
  },

  async update(req, res) {
    const { id, state, value } = req.body;
    sensors = sensors.map(sensor =>
      sensor.id === parseInt(id) ? { ...sensor, state, value } : sensor
    );
    const connection = require('./UpdateAll').connection();
    connection.sendEvent("sensorUpdate", sensors);
    res.json({ ok: true });
  },

  async indexone(req, res) {
    const { id } = req.query;
    const sensor = sensors.find(sensor => sensor.id === parseInt(id));
    res.json(sensor);
  }
};
