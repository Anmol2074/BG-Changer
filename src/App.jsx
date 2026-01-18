import { useState } from "react"


function App() {
  const [color, setColor] = useState("olive")

  return (
   <div className="w-full h-screen duration-200"
   style = {{backgroundColor: color}}
   >
    <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
      <div className="flex flex-wrap justify-center gap-3 shadow-2xl bg-white px-3 py-2 rounded-3xl">
        <button
  onClick={() => setColor("red")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "red" }}>
  Red
</button>

<button
  onClick={() => setColor("blue")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "blue" }}>
  Blue
</button>

<button
  onClick={() => setColor("green")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "green" }}>
  Green
</button>

<button
  onClick={() => setColor("yellow")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "yellow" }}>
  Yellow
</button>

<button
  onClick={() => setColor("purple")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "purple" }}>
  Purple
</button>

<button
  onClick={() => setColor("pink")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "pink" }}>
  Pink
</button>

<button
  onClick={() => setColor("orange")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "orange" }}>
  Orange
</button>

<button
  onClick={() => setColor("black")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "black", color: "white" }}>
  Black
</button>

<button
  onClick={() => setColor("gray")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "gray" }}>
  Gray
</button>

<button
  onClick={() => setColor("brown")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "brown" }}>
  Brown
</button>

<button
  onClick={() => setColor("cyan")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "cyan" }}>
  Cyan
</button>

<button
  onClick={() => setColor("teal")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "teal" }}>
  Teal
</button>

<button
  onClick={() => setColor("lime")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "lime" }}>
  Lime
</button>

<button
  onClick={() => setColor("indigo")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "indigo", color: "white" }}>
  Indigo
</button>

<button
  onClick={() => setColor("violet")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "violet" }}>
  Violet
</button>

<button
  onClick={() => setColor("crimson")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "crimson", color: "white" }}>
  Crimson
</button>

<button
  onClick={() => setColor("maroon")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "maroon", color: "white" }}>
  Maroon
</button>

<button
  onClick={() => setColor("navy")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "navy", color: "white" }}>
  Navy
</button>

<button
  onClick={() => setColor("olive")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "olive", color: "white" }}>
  Olive
</button>

<button
  onClick={() => setColor("gold")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "gold" }}>
  Gold
</button>

<button
  onClick={() => setColor("silver")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "silver" }}>
  Silver
</button>

<button
  onClick={() => setColor("coral")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "coral" }}>
  Coral
</button>

<button
  onClick={() => setColor("salmon")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "salmon" }}>
  Salmon
</button>

<button
  onClick={() => setColor("khaki")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "khaki" }}>
  Khaki
</button>

<button
  onClick={() => setColor("orchid")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "orchid" }}>
  Orchid
</button>

<button
  onClick={() => setColor("plum")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "plum" }}>
  Plum
</button>

<button
  onClick={() => setColor("lavender")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "lavender" }}>
  Lavender
</button>

<button
  onClick={() => setColor("beige")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "beige" }}>
  Beige
</button>

<button
  onClick={() => setColor("mintcream")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "mintcream" }}>
  Mint
</button>

<button
  onClick={() => setColor("seagreen")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "seagreen", color: "white" }}>
  SeaGreen
</button>

<button
  onClick={() => setColor("slateblue")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "slateblue", color: "white" }}>
  SlateBlue
</button>

<button
  onClick={() => setColor("steelblue")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "steelblue", color: "white" }}>
  SteelBlue
</button>

<button
  onClick={() => setColor("tomato")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "tomato" }}>
  Tomato
</button>

<button
  onClick={() => setColor("wheat")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "wheat" }}>
  Wheat
</button>

<button
  onClick={() => setColor("tan")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "tan" }}>
  Tan
</button>

<button
  onClick={() => setColor("chocolate")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "chocolate", color: "white" }}>
  Chocolate
</button>

<button
  onClick={() => setColor("darkcyan")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "darkcyan", color: "white" }}>
  DarkCyan
</button>

<button
  onClick={() => setColor("darkmagenta")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "darkmagenta", color: "white" }}>
  DarkMagenta
</button>

<button
  onClick={() => setColor("darkslategray")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "darkslategray", color: "white" }}>
  DarkSlate
</button>

<button
  onClick={() => setColor("aqua")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "aqua" }}>
  Aqua
</button>

<button
  onClick={() => setColor("fuchsia")}
  className="outline-none px-4 py-1 rounded-full shadow-2xl"
  style={{ backgroundColor: "fuchsia", color: "white" }}>
  Fuchsia
</button>

          
      </div>
    </div>

   </div>
  )
}

export default App
