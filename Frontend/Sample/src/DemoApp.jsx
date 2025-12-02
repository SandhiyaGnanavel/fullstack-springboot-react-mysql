import React, { useEffect, useState } from "react";

export default function DemoApp() {
  const [name, setName] = useState([]);

  const api = "http://localhost:8080/todos";

  const fetchapi = async () => {
    try {
      const response = await fetch(api);
      const data = await response.json();
      console.log(data[0]?.title);
      setName(data);
    } catch (error) {
      console.log("error");
    }
  };

  useEffect(() => {
    fetchapi();
  }, []);

  return (
    <div>
      <h1>Todos List</h1>

      {name.map((item, index) => (
        <p key={index}>{item.title}</p>
      ))}
    </div>
  );
}
