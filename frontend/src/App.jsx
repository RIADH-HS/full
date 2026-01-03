import "./App.css";
import FramerMotion from "./components/FramerMotion";
import Routing from "./Routing";

function App() {
  return (
    <div
      className=" min-h-screen relative bg-gradient-to-br from-gray-800
     via-green-800 to-emerald-800  overflow-hidden"
    >
      <FramerMotion
        background="bg-lime-500"
        left="0%"
        top="30%"
        size={100}
        delay={0}
      />
      <FramerMotion
        background="bg-green-600"
        left="50%"
        top="10%"
        size={120}
        delay={5}
      />
      <FramerMotion
        background="bg-emerald-600"
        left="60%"
        top="80%"
        size={120}
        delay={2}
      />
      {<Routing />}
    </div>
  );
}

export default App;
