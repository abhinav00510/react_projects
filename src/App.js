import HelloWorld from "./components/HelloWorld";

import './App.css';
import Sample from "./components/Sample";

function App() {
  const saygoodbye = "See you again on";
  const number = 14;
  const name = "Abhinav";

  return (
    <div className="App">
      <HelloWorld name={name} />
      <div>{saygoodbye} {number + number}</div>
      <div className="sample-css">Hello App CSS</div>

      <Sample></Sample>
    </div>
  );
}

export default App;
