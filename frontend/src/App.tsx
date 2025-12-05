import {Route, Routes} from "react-router";
import {Home} from "./pages/Home.tsx";
import {Dashboard} from "./pages/Dashboard.tsx";
import {ProtectedRoute} from "./pages/auth/ProtectedRoute.tsx";
import {UserDashboardLayout} from "./layouts/UserDashboardLayout.tsx";
import {PostRecipe} from "./pages/recipes/PostRecipe.tsx";

function App() {
  return (
      <>
        <Routes>
          <Route index element={<Home/>} />
          <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
              <Route element={<UserDashboardLayout/>}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/recipes/post" element={<PostRecipe />} />
              </Route>
          </Route>
        </Routes>
      </>
  )
}

export default App
