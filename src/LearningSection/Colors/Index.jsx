import { useState } from "react";
import ColorList from "./ColorList";
import NewColor from "./NewColor";

function Colors() {
  const [colors, setColors] = useState(["blue", "black", "green"]);
  const [activeColor, setActiveColor] = useState("blue");

  const addColor = (newColor) => {
    if (newColor.trim() !== "") {
      setColors([...colors, newColor]);
    }
  };

  return (
    <div>
      <NewColor onAddColor={addColor} />
      <ColorList
        colors={colors}
        activeColor={activeColor}
        setActiveColor={setActiveColor}
      />
    </div>
  );
}

export default Colors;
