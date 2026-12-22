import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router";
import {
  FavoritesPage,
  HomePage,
  LoginPage,
  MoviePage,
  ResultPage,
  ShowPage,
} from "./pages";
import { LoadingSpinner, Navbar, ProtectedRoute } from "./components";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Redirects already authenticated users away from the login page.
const LoginRoute = () => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const destination =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname || "/favorites";

  if (loading) {
    return (
      <section className="bg-slate-800 flex-1 min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner />
      </section>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={destination} replace />;
  }

  return <LoginPage />;
};

// Configures application routing wrapped in authentication context.
const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <div className="w-full min-h-screen flex flex-col bg-slate-800">
          <Navbar />
          <main className="w-full flex flex-col flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/popular"
                element={<ResultPage requestType="popular" />}
              />
              <Route
                path="/shows"
                element={<ResultPage requestType="show" />}
              />
              <Route
                path="/movies"
                element={<ResultPage requestType="movie" />}
              />
              <Route
                path="/query/:query"
                element={<ResultPage requestType="query" />}
              />
              <Route path="/overview/show/:id" element={<ShowPage />} />
              <Route path="/overview/movie/:id" element={<MoviePage />} />
              <Route path="/login" element={<LoginRoute />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/favorites" element={<FavoritesPage />} />
              </Route>
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
