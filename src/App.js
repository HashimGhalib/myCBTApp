import { Routes, Route } from "react-router-dom";

import { Home } from './components/Home';
import { Navbar } from './components/Navbar';
import { QuizPage } from "./components/QuizPage";
import { NotFound } from "./components/NotFound";
import { Login } from "./components/Login";
import { Register } from "./components/Register";

function App() {
  return (
    <div className="App">
      <Navbar />

      <Routes>
        <Route path="*" element={ <NotFound /> } ></Route>
        <Route path="/" element={ <Home /> } ></Route>
        <Route path="/login" element={ <Login /> } ></Route>
        <Route path="/register" element={ <Register /> } ></Route>
        <Route path="/quiz/:examType/:year/:subject" element={ <QuizPage /> } ></Route>
      </Routes>
    </div>
  );
}

export default App;
