import { useEffect, useRef, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  useTheme,
  IconButton,
  Divider,
  Grow,
} from "@mui/material";
import { keyframes } from "@mui/system";
import {
  SenderKey,
  TypeMessageKey,
  type ISendMessageParams,
} from "../../interfaces/chat";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import GraphicEqIcon from "@mui/icons-material/GraphicEq";
import MicIcon from "@mui/icons-material/Mic";
import { UserAvatar } from "../UserAvatar";

const bounce = keyframes`
  0%, 80%, 100% { transform: translateY(0); opacity: 0.6; }
  40% { transform: translateY(-5px); opacity: 1; }
`;

interface Props {
  messages: ISendMessageParams[];
  isLoading: boolean;
}

export const BallonMessage = ({ messages, isLoading }: Props) => {
  const theme = useTheme();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [playingId, setPlayingId] = useState<number | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handlePlayAudio = (id: number, text: string) => {
    if (playingId === id) {
      window.speechSynthesis.cancel();
      setPlayingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const englishVoices = voices.filter((v) => v.lang.startsWith("en-"));

    const bestVoice =
      englishVoices.find((v) => v.name.includes("Google US English")) ||
      englishVoices.find((v) => v.name.includes("Samantha")) ||
      englishVoices.find((v) => v.name.includes("Zira")) ||
      englishVoices[0];

    if (bestVoice) {
      utterance.voice = bestVoice;
    }
    utterance.lang = "en-US";
    utterance.rate = 0.8;
    utterance.pitch = 1.0;

    utterance.onend = () => setPlayingId(null);
    utterance.onerror = () => setPlayingId(null);

    setPlayingId(id);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        p: 2,
        gap: 2,
      }}
    >
      {messages.map((msg) => {
        const isUser = msg.sender === SenderKey.USER;
        const isVoice = msg.type_message === TypeMessageKey.VOICE;
        const isPlaying = playingId === msg.id;

        return (
          <Box
            key={msg.id}
            sx={{
              display: "flex",
              justifyContent: isUser ? "flex-end" : "flex-start",
            }}
          >
            <Grow
              in={true} 
              style={{
                transformOrigin: isUser ? "bottom right" : "bottom left",
              }} 
              timeout={400} 
              children={
                <Paper
                  elevation={1}
                  sx={{
                    maxWidth: "75%",
                    minWidth: isVoice ? "200px" : "auto",
                    p: 1.5,
                    borderRadius: 3,
                    borderTopRightRadius: isUser ? 0 : 12,
                    borderTopLeftRadius: !isUser ? 0 : 12,
                    bgcolor: isUser
                      ? theme.palette.chatBubble.user
                      : theme.palette.chatBubble.buddy,
                    color: isUser
                      ? theme.palette.chatBubble.textUser
                      : theme.palette.chatBubble.textBuddy,
                  }}
                >
                  <UserAvatar
                    isUser={isUser}
                    name={isUser ? "Você" : "Milena AI"}
                  />
                  <Divider sx={{ my: 1, opacity: 0.4 }} />
                  {isVoice ? (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <MicIcon
                        sx={{
                          color: isUser ? "primary.main" : "text.secondary",
                          fontSize: 20,
                        }}
                      />
                      <IconButton
                        size="small"
                        onClick={() => handlePlayAudio(msg.id, msg.text)}
                        sx={{
                          bgcolor: "background.paper",
                          "&:hover": { bgcolor: "background.default" },
                        }}
                      >
                        {isPlaying ? (
                          <PauseIcon fontSize="small" />
                        ) : (
                          <PlayArrowIcon fontSize="small" />
                        )}
                      </IconButton>
                      <GraphicEqIcon
                        sx={{
                          flexGrow: 1,
                          color: isPlaying ? "primary.main" : "text.disabled",
                          animation: isPlaying ? "pulse 1s infinite" : "none",
                        }}
                      />
                    </Box>
                  ) : (
                    <Typography
                      variant="body1"
                      sx={{ wordBreak: "break-word", textAlign: "left" }}
                    >
                      {msg.text}
                    </Typography>
                  )}

                  {isVoice && (
                    <Typography
                      variant="caption"
                      sx={{
                        display: "block",
                        mt: 1,
                        opacity: 0.8,
                        fontStyle: "italic",
                      }}
                    >
                      "{msg.text}"
                    </Typography>
                  )}

                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      textAlign: "right",
                      mt: 0.5,
                      opacity: 0.7,
                    }}
                  >
                    {new Date(msg.time).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </Typography>
                </Paper>
              }
            ></Grow>
          </Box>
        );
      })}

      {isLoading && (
        <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
          <Paper
            elevation={1}
            sx={{
              p: 2,
              borderRadius: 3,
              borderTopLeftRadius: 0,
              bgcolor: theme.palette.chatBubble.buddy,
              display: "flex",
              gap: 0.6,
            }}
          >
            {[0, 1, 2].map((dot) => (
              <Box
                key={dot}
                sx={{
                  width: 8,
                  height: 8,
                  bgcolor: theme.palette.text.secondary,
                  borderRadius: "50%",
                  animation: `${bounce} 1.4s infinite ease-in-out both`,
                  animationDelay: `${dot * 0.16}s`,
                }}
              />
            ))}
          </Paper>
        </Box>
      )}

      <div ref={messagesEndRef} />
    </Box>
  );
};
