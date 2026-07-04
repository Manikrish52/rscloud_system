import React, { useState } from "react";


import Header from "./Component/Header/Header";
import Toolbar from "./Component/Toolbar/Toolbar";
import TableDetails from "./Table/Table";
import Footer from "./Component/Footer/Footer";
import { Box } from "@mui/material";

const LEADS_DATA = [
  {
    id: 1,
    name: "Rajesh R",
    title: "CEO",
    company: "ABC",
    phone: "(234) 561-4561",
    email: "salesappinc@gmail.com",
    leadStatus: "New",
    ownerAlias: "rr"
  },
  {
    id: 2,
    name: "Ram R",
    title: "Test",
    company: "Abc",
    phone: "123",
    email: "",
    leadStatus: "New",
    ownerAlias: "rr"
  }
];



export default function App() {
  const [openRowId, setOpenRowId] = useState(null);




  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Top Accent */}
      <Box sx={{ height: 6, background: "linear-gradient(to right, #3b82f6, #6366f1)" }} />

      {/* HEADER */}
      <Header />

      {/* TOOLBAR */}
      <Toolbar LEADS_DATA={LEADS_DATA} />

      {/* TABLE */}
     <TableDetails LEADS_DATA={LEADS_DATA} />

      {/* FOOTER */}
      <Footer />
    </Box>
  );
}