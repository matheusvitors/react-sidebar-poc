import React from "react";
import styled from "styled-components";
import {
  Menu,
  X,
  LayoutDashboard,
  Settings,
  User,
  LogOut,
} from "lucide-react";


type SidebarProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleLinkClick = () => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      <GlobalHeader>
        <Logo>{isOpen ? "My App" : "M"}</Logo>
        <MenuButton onClick={toggleSidebar}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </MenuButton>
      </GlobalHeader>

      <SidebarContainer isOpen={isOpen}>
        <Nav>
          <NavLink href="#" onClick={handleLinkClick}>
            <LayoutDashboard size={20} />
            <Label isOpen={isOpen}>Dashboard</Label>
          </NavLink>
          <NavLink href="#" onClick={handleLinkClick}>
            <Settings size={20} />
            <Label isOpen={isOpen}>Settings</Label>
          </NavLink>
          <NavLink href="#" onClick={handleLinkClick}>
            <User size={20} />
            <Label isOpen={isOpen}>Profile</Label>
          </NavLink>
          <NavLink href="#" onClick={handleLinkClick}>
            <LogOut size={20} />
            <Label isOpen={isOpen}>Logout</Label>
          </NavLink>
        </Nav>
      </SidebarContainer>
    </>
  );
};

export default Sidebar;

const GlobalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #2d2d2d;
  color: white;
  padding: 15px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  height: 60px;

  /* border: 1px solid red; */
`;

const Logo = styled.h1`
  font-size: 1.2rem;
  font-weight: bold;
  white-space: nowrap;
  overflow: hidden;
  transition: all 0.3s ease;
`;

const MenuButton = styled.button`
  font-size: 1.5rem;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
`;

const SidebarContainer = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 60px;
  left: 0;
  height: calc(100% - 60px);
  background-color: #2d2d2d;
  color: white;
  padding: 20px 10px;
  overflow: hidden;
  transition: width 0.3s ease;
  z-index: 998;
  display: flex;
  flex-direction: column;
  width: ${({ isOpen }) => (isOpen ? "250px" : "60px")};
`;

const SidebarTitle = styled.h2<{ isOpen: boolean }>`
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 2rem;
  transition: opacity 0.3s ease;
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  height: ${({ isOpen }) => (isOpen ? "auto" : "0")};
  overflow: hidden;
  margin: ${({ isOpen }) => (isOpen ? "0 0 2rem 0" : "0")};
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
`;

const NavLink = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  margin-bottom: 10px;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #444;
  }
`;

const Label = styled.span<{ isOpen: boolean }>`
  transition: opacity 0.2s ease;
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  display: ${({ isOpen }) => (isOpen ? "inline" : "none")};
`;
