import { Box, Button, Paper, Typography } from "@mui/material";
import { Chat } from "./components/Chat";
import { useAppTheme } from "./styles/MUIStyle";

function App() {
  const { mode, toggleTheme } = useAppTheme();

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw", 
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "background.default", 
        p: { xs: 0, sm: 2, md: 4 }, 
      }}
    >
      <Paper
        elevation={6} 
        sx={{
          width: { xs: "100%", sm: "90%", md: "85%", lg: "1200px" },
          height: { xs: "100%", sm: "90vh" },
          display: "flex",
          flexDirection: "column",
          borderRadius: { xs: 0, sm: 4 }, 
          overflow: "hidden", 
        }}
      >

        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          p={3} 
          sx={{ 
            borderBottom: "1px solid", 
            borderColor: "divider", 
            bgcolor: "background.paper"
          }}
        >
          <Typography variant="h5" fontWeight="bold" color="primary">
            Milena AI 👩
          </Typography>

          <Button variant="outlined" onClick={toggleTheme}>
            {mode === "light" ? "🌙 Dark" : "☀️ Light"}
          </Button>
        </Box>
        <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <Chat />
        </Box>
        
      </Paper>
    </Box>
  );
}

export default App;