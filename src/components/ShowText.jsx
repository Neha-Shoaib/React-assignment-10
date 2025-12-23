import { useState } from "react";
export default function ShowText() {
  const [text, setText] = useState("");
  const [display, setDisplay] = useState("");
  const [loading, setLoading] = useState(false);
  const handleClick = () => {
    setLoading(true);
    setDisplay("");
    setTimeout(() => {
      setLoading(false);
      setDisplay(text);
    }, 2000);
  };

  return (
    <>
      <div className="container">
        <input
          type="text"
          placeholder="type something..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
        />

        <button onClick={handleClick} disabled={loading || !text}>
          {loading ? "Please Wait" : "Show Text"}
        </button>

        {loading && <p className="loading">Loading...</p>}

        {!loading && display && <p className="result">"{display}"</p>}
      </div>
    </>
  );
}
