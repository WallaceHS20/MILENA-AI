import { Avatar, Box, Typography } from "@mui/material";

interface Props {
  isUser: boolean;
  name: string;
}

export const UserAvatar = ({ isUser, name }: Props) => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
      <Avatar
        alt={name}
        src={isUser ? "/user.jpg" : "/ga.jpg"}
        sx={{
          width: 35, 
          height: 35,
        }}
      />
      <Typography 
        variant="subtitle2" 
        sx={{ fontWeight: "bold", opacity: 0.9 }}
      >
        {name}
      </Typography>
    </Box>
  );
};