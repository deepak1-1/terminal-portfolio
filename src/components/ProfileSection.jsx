import { Avatar, Typography, Stack } from "@mui/material";

const ProfileSection = () => (
  <Stack
    sx={{
      height: "100%",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Avatar
      alt="Profile"
      src="https://placehold.co/300x300/1a202c/9ca3af?text=DT"
      // src="/profile.jpeg"
      sx={{
        width: 200,
        height: 200,
        border: "4px solid",
        borderColor: "primary.main",
        boxShadow: (theme) => `0 0 20px ${theme.palette.primary.main}`,
      }}
    />
    <Typography
      variant="h4"
      component="h1"
      sx={{
        mt: 3,
        color: "text.primary",
        fontSize: { xs: "1.5rem", md: "2.125rem" },
      }}
    >
      Deepak Tewatia
    </Typography>
    <Typography
      variant="h6"
      component="p"
      sx={{
        color: "primary.main",
        mt: 1,
        fontSize: { xs: "1rem", md: "1.25rem" },
      }}
    >
      Full-Stack Developer
    </Typography>
  </Stack>
);

export default ProfileSection;
