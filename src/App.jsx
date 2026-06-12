import './App.css'
import React from "react";
import Router from "./Router/Router";
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./theme/theme";
import { Provider } from "react-redux";
import { store } from "./app/store";

function App() {
  return (
    <>
    
    {/* <React.StrictMode>
    <Router /> 
    </React.StrictMode> */}
    <Provider store={store}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router/>
    </ThemeProvider>
    </Provider>
    </>
  );
};

export default App;