import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { StoreProvider } from "./store/StoreContext";
import { routesAccess } from "./routes/RoutesAccess";
import { routesAdmin } from "./routes/RoutesAdmin";
import "./index.css";

function App() {
  const queryClient = new QueryClient();

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <StoreProvider>
          <Router>
            <Routes>
              {/* <Route path={`*`} element={<PageNotFound />} /> */}

              {/* ACCESS USER ROUTE */}
              {routesAccess.map(({ ...routeProps }, key) => {
                return <Route key={key} {...routeProps} />;
              })}

              {/* ADMIN USER ROUTE */}
              {routesAdmin.map(({ ...routeProps }, key) => {
                return <Route key={key} {...routeProps} />;
              })}
            </Routes>
          </Router>
        </StoreProvider>{" "}
      </QueryClientProvider>{" "}
    </>
  );
}

export default App;
