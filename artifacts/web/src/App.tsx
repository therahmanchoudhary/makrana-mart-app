import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { AuthProvider } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import BottomNav from "./components/BottomNav";
import InstallBanner from "./components/InstallBanner";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import RFQ from "./pages/RFQ";
import Inquiries from "./pages/Inquiries";
import Profile from "./pages/Profile";
import ProductDetail from "./pages/ProductDetail";
import SupplierDetail from "./pages/SupplierDetail";
import Chat from "./pages/Chat";
import ChatDetail from "./pages/ChatDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

const TAB_ROUTES = ["/", "/browse", "/rfq", "/inquiries", "/profile"];

function AppLayout() {
  const [loc] = useLocation();
  const isTab = TAB_ROUTES.includes(loc);
  const isAuth = loc === "/login" || loc === "/register";
  const showNav = isTab && !isAuth;

  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <InstallBanner />
      <div style={{ flex: 1, paddingBottom: showNav ? "64px" : "0" }}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/browse" component={Browse} />
          <Route path="/rfq" component={RFQ} />
          <Route path="/inquiries" component={Inquiries} />
          <Route path="/profile" component={Profile} />
          <Route path="/product/:id" component={ProductDetail} />
          <Route path="/supplier/:id" component={SupplierDetail} />
          <Route path="/chat" component={Chat} />
          <Route path="/chat/:id" component={ChatDetail} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route component={NotFound} />
        </Switch>
      </div>
      {showNav && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppLayout />
        </WouterRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
