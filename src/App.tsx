import { Route, Routes } from "react-router-dom";
import { Header } from "./components/Home-page";
import "./index.css";
import { Artiste } from "./components/pages/Artiste";
import { Passeport } from "./components/pages/passeport";

import { Programmes } from "./components/pages/Programmes";
import { Planning } from "./components/pages/Planning";
import { Layout } from "./components/components2/layout";


function App() {
  return (
    <div className=" bg-black min-h-screen">
     
      <Routes >
        
        <Route path="/"  element = { <Layout />}>
        <Route index element={<Header />} />
         <Route path="/home" element = {<Header /> }/>
        <Route path="/artiste" element={<Artiste />} />
        <Route path="/passeport" element={<Passeport />} />
        <Route path="/planning" element={<Planning />} />
        <Route path="/programmes" element={<Programmes />} />
        </Route>
      </Routes>
      
    </div>
  );
}

export default App;
