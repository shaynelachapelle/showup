// Author: Grace Yuzwin, Shayne Lachapelle

import './App.css'
import {Routes, Route} from "react-router-dom"
import ProtectedRoute from "./components/ProtectedRoute.jsx"
import NavLayout from "./components/Nav-Layout.jsx"
import LogoLayout from "./components/Logo-Layout.jsx"
import OptionalNavLayout from "./components/Optional-Nav-Layout.jsx"
import ScrollToTop from "./components/ScrollToTop.jsx"

// Pages w/o NavBar and Footer
import Landing from './pages/Landing.jsx';

// Pages with just logo in nav bar
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ContactUs from "./pages/ContactUs";

// Pages with NavBar and Footer
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import CategorizedEvents from './pages/CategorizedEvents.jsx';
import MyOrgs from './pages/MyOrgs.jsx';
import MyEvents from './pages/MyEvents.jsx';
import EventPage from './pages/EventPage.jsx';
import OrganizationPage from './pages/OrganizationPage.jsx';
import SearchResults from './pages/SearchResults.jsx';
import JoinClub from './pages/JoinClub.jsx';
import PostEvent from './pages/PostEvent.jsx';
import EventAttendees from './pages/EventAttendees.jsx';
import EditEvent from './pages/EditEvent.jsx'
import CreateClub from './pages/CreateClub.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  return (
    <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Landing />} />

    {/* Nav bar and footer only when logged in */}
    <Route element={<OptionalNavLayout />}>
      <Route path="/contactus" element={<ContactUs />} />
    </Route>

    <Route element={<LogoLayout />}>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Route>  

    <Route element={<ProtectedRoute />}>
    <Route element={<NavLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/explore/:category" element={<CategorizedEvents />} />
        <Route path="/myorgs" element={<MyOrgs />} />
        <Route path="/myevents" element={<MyEvents />} />
        <Route path="/events/:id" element={<EventPage />} />
        <Route path="/organization/:organizationId" element={<OrganizationPage />} />
        <Route path="/joinclub" element={<JoinClub/>} />
        <Route path="/createclub" element={<CreateClub />} />
        <Route path="/organization/:organizationId/postevent" element={<PostEvent />} />
        <Route path="/events/:id/eventattendees" element={<EventAttendees />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/events/:id/edit" element={<EditEvent />} />
        {/* Any other address */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Route>
    </Routes>
    </>
  )
}

export default App
