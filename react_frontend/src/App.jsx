import { BrowserRouter, Routes, Route } from "react-router-dom";

import 'bootstrap/dist/css/bootstrap.min.css'

import Header from "./fragments/header.jsx";
import Banner from "./fragments/banner.jsx";
import NavBar from "./fragments/navbar.jsx";
import Footer from "./fragments/footer.jsx";

import Home from './components/home.jsx';
import About from './components/about.jsx';
import Services from './components/services.jsx';

import Login from "./module/auth/Login.jsx";
import Register from "./module/auth/Register.jsx";
import ContactForm from "./module/contact/ContactForm.jsx";
import ContactList from "./module/contact/ContactList.jsx";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header></Header>
        <Banner></Banner>
        <NavBar></NavBar>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact/" element={<ContactForm />} />
          <Route path="/contact/:id" element={<ContactForm />} />
          <Route path="/contact/all" element={<ContactList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
        <Footer></Footer>
      </BrowserRouter>
    </>
  );
}

export default App;
