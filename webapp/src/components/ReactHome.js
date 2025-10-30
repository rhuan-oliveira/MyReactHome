import React, { useEffect, useState } from 'react';
import socketio from 'socket.io-client';
import api from '../services/api';

export default function ReactHome() {
  const [sensors, setSensors] = useState([]);

  async function loadSensors() {
    const response = await api.get('/sensor');
    console.log(response.data);
    setSensors(response.data);
  };


  useEffect(() => {
    loadSensors();

    const socket = socketio('http://localhost:3000');
    socket.on('sensorUpdate', socketdata => {
      setSensors(socketdata);
    })

  }, []);

  async function handleSubmit(id, state) {
    let set = '';
    state === 'off' ? set = 'on' : set = 'off';

    await api.post(`/sensor/update`, {
      id: `${id}`,
      state: `${set}`
    });
  }

  return (
    <div className="container">
      <div className="list">
        {sensors.map(sensor => (
          <div key={sensor.id} className="listItem">
            <button onClick={() => handleSubmit(sensor.id, sensor.state)}>
              <div className="location">{sensor.location}</div>
              <div className="location">Temp {sensor.value}ºC</div>
              <div className={sensor.state === 'off' ? 'stateoff' : 'stateon'}>
                <div className="statetext">{sensor.state === 'off' ? 'SWITCH OFF' : 'SWITCH ON'}</div>
              </div>
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
