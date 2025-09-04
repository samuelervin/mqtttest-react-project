import React, { useState } from 'react';
import mqtt from 'mqtt';
import Button from './Button';

const MQTT_BROKER_URL = 'wss://test.mosquitto.org:8081'; // Example broker
const MQTT_TOPIC = 'test/doggies'; // Change to your topic

const MqttSender = ({ topic = MQTT_TOPIC, brokerUrl = MQTT_BROKER_URL }) => {
  const [text, setText] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const sendMessage = () => {
    setStatus('Connecting...');
    setSending(true);
    const client = mqtt.connect(brokerUrl);

    client.on('connect', () => {
      client.publish(topic, text, {}, (err) => {
        if (err) {
          setStatus('Failed to send');
        } else {
          setStatus('Message sent!');
          setText('');
          setTimeout(() => setStatus(''), 5000); // Clear status after 5 seconds
        }
        setSending(false);
        client.end();
      });
    });

    client.on('error', () => {
      setStatus('Connection error');
      setSending(false);
      client.end();
    });
  };

  return (
    <div className="my-4">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Message to send"
        className="border px-2 py-1"
        disabled={sending}
      />
      <Button onClick={sendMessage} className="ml-2" disabled={sending || !text.trim()}>
        {sending ? 'Sending...' : 'Send'}
      </Button>
      <div className="mt-2 text-md text-green-600 rounded border-white-500 p-4">{status}</div>
    </div>
  );
};

export default MqttSender;