import HelloWorld from "./components/HelloWorld";

function App() {
  const saygoodbye = "See you again on";
  const number = 14;
  const name = "Abhinav";

  return (
    <div className="App">
      <HelloWorld name={name} />
      <div>{saygoodbye} {number + number}</div>
    </div>
  );
}

export default App;
