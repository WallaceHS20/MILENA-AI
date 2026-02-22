import { useState, useEffect } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import {
  PostSendMessageParamsKeys,
  SenderKey,
  TypeMessageKey,
  type ISendMessageParams,
} from "../../interfaces/chat";
import { ChatService } from "../../services/ChatService";

export const useForm = () => {
  const [messages, setMessages] = useState<ISendMessageParams[]>([]);
  const [messageContent, setMessageContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [inputType, setInputType] = useState<TypeMessageKey>(
    TypeMessageKey.TEXT,
  );

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setMessageContent(transcript);
      setInputType(TypeMessageKey.VOICE);
    }
  }, [transcript]);

  useEffect(() => {
    let silenceTimer: ReturnType<typeof setTimeout>;

    if (listening && messageContent) {
      silenceTimer = setTimeout(() => {
        sendMessage();
      }, 3000);
    }

    return () => clearTimeout(silenceTimer);
  }, [messageContent, listening]);

  const handleStartListening = () => {
    resetTranscript();
    setMessageContent("");
    setInputType(TypeMessageKey.VOICE);
    SpeechRecognition.startListening({ continuous: true, language: "en-US" });
  };

  const handleStopListening = () => {
    SpeechRecognition.abortListening();
  };

  const updateNewMessage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (listening) {
      SpeechRecognition.abortListening();
    }
    setInputType(TypeMessageKey.TEXT);
    setMessageContent(event.target.value);
  };

  const sendMessage = async () => {
    const sendedText = messageContent.trim();

    if (!sendedText || isLoading) return;

    const tipoDaMensagem = inputType;

    setIsLoading(true);
    SpeechRecognition.abortListening();
    resetTranscript();
    setMessageContent("");
    setInputType(TypeMessageKey.TEXT);

    const newUserMessage: ISendMessageParams = {
      [PostSendMessageParamsKeys.ID]: Date.now(),
      [PostSendMessageParamsKeys.TEXT]: sendedText,
      [PostSendMessageParamsKeys.TIME]: new Date().toISOString(),
      [PostSendMessageParamsKeys.SENDER]: SenderKey.USER,
      [PostSendMessageParamsKeys.TYPE_MESSAGE]: tipoDaMensagem,
    };

    setMessages((prev) => [...prev, newUserMessage]);

    try {
      const respostaIA = await ChatService.postMessage(newUserMessage);
      setMessages((prev) => [...prev, respostaIA]);
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    messages,
    messageContent,
    isLoading,
    listening,
    browserSupportsSpeechRecognition,
    handleStartListening,
    handleStopListening,
    updateNewMessage,
    sendMessage,
  };
};
