import { useState } from "react";

function NewColor({ onAddColor }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleSubmit = () => {
    onAddColor(value);
    setValue("");
  };

  return (
    <div className="flex gap-2 m-2">
      <input
        value={value}
        onChange={handleChange}
        className="border px-2 py-1 rounded"
        placeholder="Enter a color..."
      />
      <button
        onClick={handleSubmit}
        className="py-0.5 px-4 rounded-md bg-blue-500 text-white active:opacity-50 shadow-md"
      >
        Add
      </button>
    </div>
  );
}

export default NewColor;
