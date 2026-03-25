import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import PageNotFound from "./components/partials/PageNotFound";
import "./index.css";
import { routesAccess } from "./routes/RoutesAccess";
import { routesAdmin } from "./routes/RoutesAdmin";
import { routesDeveloper } from "./routes/RoutesDeveloper";
import { StoreProvider } from "./store/StoreContext";

function App() {
  const queryClient = new QueryClient();

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <StoreProvider>
          <Router>
            <Routes>
              <Route path={`*`} element={<PageNotFound />} />

              {/* ACCESS USER ROUTE */}
              {routesAccess.map(({ ...routeProps }, key) => {
                return <Route key={key} {...routeProps} />;
              })}

              {/* DEVELOPERS USER ROUTE */}
              {routesDeveloper.map(({ ...routeProps }, key) => {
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
