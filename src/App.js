import React, { useEffect, useState } from "react";

function App() {
  const [itemList, setItemList] = useState([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const getData = () => {
      return fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => {
         if (!response.ok) {
          setIsError(true);
          throw new Error("Failed to load the data");
         } 
          return response.json();
      });
    }

    getData().then((result) => setItemList(result))
    .catch((error) => setMessage(error.message))
  }, []);

  return (
    <div className="App">
      <header>
      <h1>Task Tracker</h1>
      <hr/>
      </header>
      <main>
        <h3>{isError ? message : ""}</h3>
        <p>{!isError && itemList.length === 0 ? "Please wait..." : ""}</p>
        <ul>
          {
            itemList.map(item => {
              return <li key={item.id}>
                {item.title} <input type="checkbox" checked={item.completed}/>
              </li>
            })
          }
      </ul>
      </main>
    </div>
  );
}

export default App;
