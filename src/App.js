import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./routes/Navbar";
import Home from "./routes/Home";
import About from "./routes/About";
import Courses from "./routes/Course";

import Placement from "./routes/Placement";
import WebDev from "./routes/WebDev";
import DataAnalytics from "./routes/DataAnalytics";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset, twice } from "./redux/counterSlice";



// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />

//         <Route path="/courses" element={<Courses />} />
//         <Route path="/courses/webdev" element={<WebDev />} />
//         <Route path="/courses/data-analytics" element={<DataAnalytics />} />

//         <Route path="/placement" element={<Placement />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }


    function App(){
      const count=useSelector((state)=>state.counter.value)
      const dispatch=useDispatch();
      return(
        <div>
          <h1>Counter:{count}</h1>
          <button onClick={()=>dispatch(increment())}>Increment</button>
          <button onClick={()=>dispatch(decrement())}>Decrement</button>
          <button onClick={()=>dispatch(reset())}>Reset</button>
          <button onClick={()=>dispatch(twice())}>Twice</button>
        </div>
      )
    }


export default App;
