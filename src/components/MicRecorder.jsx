import { useState } from "react";
import "../styles/MicRecorder.css";

const MicRecorder = ({ setTranscript }) => {

  const [listening, setListening] = useState(false);

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    const speech = event.results[0][0].transcript;
    setTranscript(speech);
  };

  const startListening = () => {
    recognition.start();
    setListening(true);
  };

  const stopListening = () => {
    recognition.stop();
    setListening(false);
  };

  return (
    <div>

      {listening ? (
        <button onClick={stopListening}>
          Stop Recording
        </button>
      ) : (
        <button onClick={startListening}>
          Start Recording
        </button>
      )}

    </div>
  );
};

export default MicRecorder;