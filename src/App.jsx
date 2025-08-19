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
import Login from "./components/Login";
import AuthProvider from "./contexts/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <AuthProvider>
        <BookmarksProvider>
          <HotelsProvider>
            <Toaster />
            <Header />
            <Routes>
              <Route path="/" element={<LocationsList />} />
              <Route path="/login" element={<Login />} />
              <Route path="/hotels" element={<AppLayout />}>
                <Route index element={<Hotels />} />
                <Route path=":id" element={<SingleHotel />} />
              </Route>
              <Route
                path="/bookmarks"
                element={
                  <ProtectedRoute>
                    <BookmarksLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Bookmarks />} />
                <Route path=":id" element={<SingleBookmark />} />
                <Route path="add" element={<AddNewBookmark />} />
              </Route>
            </Routes>
          </HotelsProvider>
        </BookmarksProvider>
      </AuthProvider>
    </>
  );
}

export default App;
