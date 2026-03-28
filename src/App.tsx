import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./App.css";

function App() {
  const [value, setValue] = React.useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div className="app">
      <Header>
        <Tabs
          value={value}
          onChange={handleChange}
          centered
          sx={{
            "& .MuiTabs-flexContainer": {
              gap: "30px",
            },
            "& .MuiTab-root": {
              textTransform: "none",
              fontSize: "14px",
              fontWeight: 500,
              color: "rgba(255,255,255,0.6)",
              minHeight: "40px",
              padding: "0",
              position: "relative",
            },
            "& .MuiTab-root.Mui-selected": {
              color: "#fff !important",
            },
            "& .MuiTab-root.Mui-selected::after": {
              content: '""',
              position: "absolute",
              bottom: "0",
              left: "50%",
              transform: "translateX(-50%)",
              width: "60%",
              height: "1px",
              backgroundColor: "#fff",
            },
            "& .MuiTabs-indicator": {
              display: "none",
            },
          }}
        >
          <Tab label="OIL" />
          <Tab label="COSMETICS" />
          <Tab label="DISHES" />
          <Tab label="COMPETITION" />
          <Tab label="NEWS" />
        </Tabs>
      </Header>

      <main className="main">
        {value === 0 && <Home />}
        {value === 1 && <div className="page">COSMETICS PAGE</div>}
        {value === 2 && <div className="page">DISHES PAGE</div>}
        {value === 3 && <div className="page">COMPETITION PAGE</div>}
        {value === 4 && <div className="page">NEWS PAGE</div>}
      </main>

      <Footer setTab={setValue} value={value} />
    </div>
  );
}

export default App;
