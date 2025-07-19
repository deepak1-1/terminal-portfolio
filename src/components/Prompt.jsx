import { Typography } from "@mui/material";

const Prompt = ({ path }) => (
  <Typography component="span" sx={{ color: "primary.main" }}>
    deepak@portfolio
    <Typography component="span" sx={{ color: "text.secondary" }}>
      :
    </Typography>
    <Typography component="span" sx={{ color: "info.main" }}>
      {path}
    </Typography>
    <Typography component="span" sx={{ color: "text.secondary" }}>
      $
    </Typography>
  </Typography>
);

export default Prompt;
