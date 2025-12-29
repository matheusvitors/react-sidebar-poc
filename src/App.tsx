import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import styled from "styled-components";


const App: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <>
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />
      <LayoutWrapper>
        <MainContent isOpen={isSidebarOpen}>
          <h1>Bem-vindo ao painel</h1>
          <p>Este é o conteúdo principal.</p>
        </MainContent>
      </LayoutWrapper>
    </>
  );
};

export default App;


const LayoutWrapper = styled.div`
  display: flex;
`;

const MainContent = styled.main<{ isOpen: boolean }>`
  flex: 1;
  padding: 80px 20px 20px 20px;
  transition: margin-left 0.3s ease-in-out;
  margin-left: ${({ isOpen }) => (isOpen ? "250px" : "60px")};

  @media (max-width: 768px) {
    margin-left: 0;
  }
`;
