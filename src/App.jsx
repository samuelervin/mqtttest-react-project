import { useState } from "react";
import Button from "./components/Button";
import Text from "./components/Text";
import MqttListener from "./components/MqttListener";
import MqttSender from "./components/MqttSender"; // Add this import

function App() {

  return (
    <div
      id="app"
      className="flex flex-col items-center justify-center min-h-screen min-w-full mx-auto p-4 bg-white"
    >
      <h1 className="text-red-700 text-lg">MQTT Worker!</h1>
      <MqttSender topic="test/topic"/> {/* Add the MQTT sender here */}
      <MqttListener topic="test/topic" />
    </div>
  );
}

export default App;