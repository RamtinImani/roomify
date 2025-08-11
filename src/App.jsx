import { Toaster } from "react-hot-toast";
import "./App.css";
import Header from "./components/Header";
import LocationsList from "./components/LocationsList";

function App() {
  return (
    <>
      <Toaster />
      <Header />
      <LocationsList />
    </>
  );
}

export default App;
