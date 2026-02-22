import { createTheme, ThemeProvider as MuiThemeProvider, type Theme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

declare module "@mui/material/styles" {
  interface Palette {
    chatBubble: {
      user: string;
      buddy: string;
      textUser: string;
      textBuddy: string;
    };
  }
  interface PaletteOptions {
    chatBubble?: {
      user: string;
      buddy: string;
      textUser: string;
      textBuddy: string;
    };
  }
}


interface ThemeContextData {
  toggleTheme: () => void;
  mode: "light" | "dark";
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextData | undefined>(undefined);

export const AppThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<"light" | "dark">("dark");

  const toggleTheme = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: mode === "light" ? "#00A884" : "#00A884",
            contrastText: "#ffffff",
          },
          secondary: {
            main: mode === "light" ? "#128C7E" : "#128C7E",
          },
          success: { main: "#4caf50" },
          error: { main: "#ef5350" },
          warning: { main: "#ff9800" },
          info: { main: "#03a9f4" },
          background: {
            default: mode === "light" ? "#EFEAE2" : "#0B141A",
            paper: mode === "light" ? "#ffffff" : "#111B21",
          },
          text: {
            primary: mode === "light" ? "#111B21" : "#E9EDEF",
            secondary: mode === "light" ? "#667781" : "#8696A0",
          },
          chatBubble: {
            user: mode === "light" ? "#D9FDD3" : "#005C4B",
            buddy: mode === "light" ? "#FFFFFF" : "#202C33",
            textUser: mode === "light" ? "#111B21" : "#E9EDEF",
            textBuddy: mode === "light" ? "#111B21" : "#E9EDEF",
          },
        },
      }),
    [mode]
  );

  const values: ThemeContextData = {
    theme,
    mode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={values}>
      
      <MuiThemeProvider theme={theme}>
        <CssBaseline /> 
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useAppTheme hook can only be used inside AppThemeProvider");
  }
  return context;
};