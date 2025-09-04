import React, { useEffect, useState } from 'react';
import mqtt from 'mqtt';

const MQTT_BROKER_URL = 'wss://test.mosquitto.org:8081'; // Example public broker
const MQTT_TOPIC = 'test/doggies'; // Change to your topic

const MqttListener = ({ topic = MQTT_TOPIC, brokerUrl = MQTT_BROKER_URL }) => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const client = mqtt.connect(brokerUrl);

    client.on('connect', () => {
      client.subscribe(topic);
    });

    client.on('message', (receivedTopic, payload) => {
      if (payload.toString() === "ESP32 alive!" || payload.toString() === "ping") {
        console.log("Ignoring heartbeat message");
        return;
      } else {
        console.log("Received message:", payload.toString());
        setMessages(prev => [...prev, payload.toString()]);
      }
    });

    return () => {
      client.end();
    };
  }, [topic, brokerUrl]);

  return (
    <div className="my-4 w-full flex flex-col items-center">
      <strong>MQTT Messages:</strong>
      <pre
        className="mt-2 bg-gray-100 text-blue-300 p-2 rounded overflow-x-auto"
        style={{
          minHeight: '2em',
          maxHeight: '80vh',
          width: '95vw',
          maxWidth: '1200px'
        }}
      >
        {messages.length > 0 ? messages.join('\n') : 'No message received yet.'}
      </pre>
    </div>
  );
};

export default MqttListener;