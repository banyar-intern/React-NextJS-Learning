import { createContext, useContext, useState } from "react";
import App from "./App";
import {
    CssBaseline,
    ThemeProvider,
    createTheme,
} from "@mui/material";
const theme = createTheme ({
    palette: {
        mode: "dark",
    }
})

export const AppContext = createContext();
export function useApp () {
    return useContext(AppContext);
}
export default function ThemedApp() {
    const [showForm, setShowForm] = useState(false);
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
        <AppContext.Provider value={{ showForm, setShowForm }}>
            <App />
            
        </AppContext.Provider>
        </ThemeProvider>
    )
}