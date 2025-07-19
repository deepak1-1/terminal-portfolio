import { Typography } from "@mui/material";
import Typewriter from "typewriter-effect";

const TypewriterText = ({ text, delay = 8, onTypingComplete, style = {} }) => {
  return (
    <Typography
      component="span"
      sx={{
        whiteSpace: "pre-wrap",
        fontSize: { xs: "0.95rem", md: "1rem" },
        lineHeight: 1.5,
        display: "inline-block",
        verticalAlign: "top",
        ...style,
      }}
    >
      <Typewriter
        options={{
          delay,
          cursor: "|",
        }}
        onInit={(typewriter) => {
          typewriter
            .typeString(text)
            .callFunction(() => {
              if (onTypingComplete) onTypingComplete();
            })
            .start();
        }}
      />
    </Typography>
  );
};

export default TypewriterText;
