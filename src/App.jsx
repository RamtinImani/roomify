import { Toaster } from "react-hot-toast";
import "./App.css";
import Header from "./components/Header";
import LocationsList from "./components/LocationsList";
import { Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout";
import Hotels from "./components/Hotels";
import SingleHotel from "./components/SingleHotel";
import HotelsProvider from "./contexts/HotelsProvider";
import BookmarksLayout from "./components/BookmarksLayout";
import Bookmarks from "./components/Bookmarks";
import SingleBookmark from "./components/SingleBookmark";
import AddNewBookmark from "./components/AddNewBookmark";
import BookmarksProvider from "./contexts/BookmarksProvider";

function App() {
  return (
    <>
      <BookmarksProvider>
        <HotelsProvider>
          <Toaster />
          <Header />
          <Routes>
            <Route path="/" element={<LocationsList />} />
            <Route path="/hotels" element={<AppLayout />}>
              <Route index element={<Hotels />} />
              <Route path=":id" element={<SingleHotel />} />
            </Route>
            <Route path="/bookmarks" element={<BookmarksLayout />}>
              <Route index element={<Bookmarks />} />
              <Route path=":id" element={<SingleBookmark />} />
              <Route path="add" element={<AddNewBookmark />} />
            </Route>
          </Routes>
        </HotelsProvider>
      </BookmarksProvider>
    </>
  );
}

export default App;
