import React, { useState } from 'react';

const Text = () => {
  const [text, setText] = useState('');

  return (
    <div className="my-4">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type something..."
        className="border px-2 py-1"
      />
      <p className="mt-2">You typed: {text}</p>
    </div>
  );
};

export default Text;