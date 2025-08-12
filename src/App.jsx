import { Toaster } from "react-hot-toast";
import "./App.css";
import Header from "./components/Header";
import LocationsList from "./components/LocationsList";
import { Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout";
import Hotels from "./components/Hotels";
import SingleHotel from "./components/SingleHotel";
import HotelsProvider from "./contexts/HotelsProvider";

function App() {
  return (
    <>
      <HotelsProvider>
        <Toaster />
        <Header />
        <Routes>
          <Route path="/" element={<LocationsList />} />
          <Route path="/hotels" element={<AppLayout />}>
            <Route index element={<Hotels />} />
            <Route path=":id" element={<SingleHotel />} />
          </Route>
        </Routes>
      </HotelsProvider>
    </>
  );
}

export default App;
