import "./App.css";
import SideBar from "../SideBar/SideBar";
import Header from "../Header/Header";
import Main from "../Main/Main";
import Project from "../Project/Project";
import Footer from "../Footer/Footer";
import ProjectModal from "../ProjectModal/ProjectModal";
import { Routes, Route } from "react-router-dom";
import React, { useEffect, useState } from "react";

function App() {
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({});

  const handleSelectedCard = (card) => {
    setActiveModal("preview");
    setSelectedCard(card);
  };
  const handleCloseModal = () => {
    setActiveModal("");
  };

  useEffect(() => {
    if (!activeModal) return;
    const handleEscClose = (evt) => {
      if (evt.key === "Escape") {
        handleCloseModal();
      }
    };
    document.addEventListener("keydown", handleEscClose);
    return () => {
      document.removeEventListener("keydown", handleEscClose);
    };
  }, [activeModal]);

  useEffect(() => {
    if (!activeModal) return;
    const { body, documentElement } = document;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = "hidden";
    body.style.paddingRight = `${scrollbarWidth}px`;
    return () => {
      body.style.overflow = "";
      body.style.paddingRight = "";
    };
  }, [activeModal]);

  return (
    <div className="App">
      <SideBar />
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route
          path="/projects"
          element={<Project onSelectedCard={handleSelectedCard} />}
        />
      </Routes>
      <Footer />
      {activeModal === "preview" && (
        <ProjectModal
          isOpen={activeModal === "preview"}
          onClose={handleCloseModal}
          selectedCard={selectedCard}
        />
      )}
    </div>
  );
}

export default App;