import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainContainer from "./components/MainContainer";
import { LoadingProvider } from "./context/LoadingProvider";

const MyWorks = lazy(() => import("./pages/MyWorks"));

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <LoadingProvider>
              <MainContainer />
            </LoadingProvider>
          }
        />
        <Route
          path="/experience"
          element={
            <Suspense fallback={null}>
              <MyWorks />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
