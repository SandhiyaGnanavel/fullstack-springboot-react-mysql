
import DemoApp from "./DemoApp";
import Home from "./Home";
import LoginApp from "./LoginApp";
import Navbar from "./Navbar";
import OrderApp from "./OrderApp";
import TodoApp from "./TodoApp";
import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {
  return (
      
          <BrowserRouter>
          <Navbar  />
          <Routes>
            <Route path="/Login"element={<LoginApp/>}/>
            <Route path="/" element={<Home />} />
            <Route path="/todo" element={<TodoApp />} />
            <Route path="/order" element={ <OrderApp />} />
          </Routes>
              </ BrowserRouter>


  );
}

export default App;
