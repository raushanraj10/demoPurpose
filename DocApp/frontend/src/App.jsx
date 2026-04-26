import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Body from "./components/Body";
import About from "./components/About";
import Treatments from "./components/Treatments";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import BookAppointment from "./components/BookAppointment";
import { Element } from "react-scroll";
import AskQuery from "./components/AskQuery";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Body />}>
          <Route
            path="/"
            element={
              <>
                <Element name="home"><Home /></Element>
                <Element name="about"><About /></Element>
                <Element name="treatments"><Treatments /></Element>
                <Element name="gallery"><Gallery /></Element>
                <Element name="testimonials"><Testimonials /></Element>
                <Element name="contact"><Contact /></Element>
              </>
            }
          />
          <Route path="/bookappointment" element={<BookAppointment />} />
          <Route path="/contact" element={<AskQuery />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;


