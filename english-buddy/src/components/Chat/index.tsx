import { TextField, Box, IconButton, Typography } from "@mui/material"; // Importamos o Typography
import SendIcon from "@mui/icons-material/Send";
import MicIcon from "@mui/icons-material/Mic";
import { BallonMessage } from "./BallonMessage";
import { useForm } from "./useForm";

export const Chat = () => {
  const {
    isLoading,
    messageContent,
    messages,
    sendMessage,
    updateNewMessage,
    listening,
    handleStartListening,
    handleStopListening,
    browserSupportsSpeechRecognition,
  } = useForm();

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
      }}
    >
      {messages.length === 0 ? (
        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            p: 3,
            opacity: 0.8,
          }}
        >
          <Typography variant="h1" sx={{ mb: 2 }}>
            👋
          </Typography>
          <Typography variant="h5" color="text.primary" fontWeight="bold" gutterBottom>
            Let's practice English!
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400 }}>
            Diga "Hello" no microfone ou digite uma mensagem abaixo para começar a conversar com a Milena.
          </Typography>
        </Box>
      ) : (
        <BallonMessage messages={messages} isLoading={isLoading} />
      )}

      <Box
        sx={{
          p: 2,
          bgcolor: "background.paper",
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "flex-end", width: "100%" }}>
          <TextField
            fullWidth
            id="fullWidth"
            value={messageContent}
            onChange={updateNewMessage}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            autoFocus
            variant="standard"
            placeholder={listening ? "Listening..." : "Type your message..."}
          />

          {browserSupportsSpeechRecognition && (
            <IconButton
              disabled={isLoading}
              color={listening ? "error" : "default"}
              sx={{
                mb: 0.5,
                ml: 1,
                animation: listening ? "pulse 1.5s infinite" : "none",
              }}
              onClick={listening ? handleStopListening : handleStartListening}
            >
              <MicIcon />
            </IconButton>
          )}

          <IconButton
            color="primary"
            sx={{ mb: 0.5 }}
            onClick={sendMessage}
            disabled={!messageContent.trim() || isLoading}
          >
            <SendIcon />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};