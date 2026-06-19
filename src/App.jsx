import { useRef } from "react";
import { useState } from "react";

function App() {
  const [likes, setLikes] = useState(0);

  const sampleRef = useRef(null);

  return (
    <div>
      <button onClick={() => setLikes((likes) => likes + 1)}>{likes}</button>
      <p>How many of you likes this!...</p>
    </div>
  );
}

export default App;
