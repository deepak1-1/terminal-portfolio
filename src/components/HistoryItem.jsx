import { Box, Typography, Grid } from "@mui/material";

import Prompt from "./Prompt";
import TypewriterText from "./TypewriterText";

const HistoryItem = ({
  index,
  history,
  currentlyTypingIndex,
  handleLineTypingComplete,
}) => {
  if (history.type === "input") {
    return (
      <Box sx={{ mb: 0.5 }}>
        <Grid container alignItems="center">
          <Prompt path="~" />
          <Typography
            component="span"
            sx={{ ml: 1, fontSize: { xs: "0.95rem", md: "1rem" } }}
          >
            {history.content}
          </Typography>
        </Grid>
      </Box>
    );
  }

  if (index === currentlyTypingIndex) {
    return (
      <Box sx={{ mb: 0.5 }}>
        <TypewriterText
          key={`typewriter-${index}`}
          text={history.content}
          onTypingComplete={handleLineTypingComplete}
          style={history.style}
        />
      </Box>
    );
  }
  if (history.type === "output" && history.typed) {
    return (
      <Box sx={{ mb: 0.5 }}>
        <Typography
          sx={{
            whiteSpace: "pre-wrap",
            fontSize: { xs: "0.95rem", md: "1rem" },
            lineHeight: 1.5,
            display: "inline-block",
            verticalAlign: "top",
            ...history.style,
          }}
        >
          {history.content}
        </Typography>
      </Box>
    );
  }
  return null;
};

export default HistoryItem;
