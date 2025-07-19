import Box from "@mui/material/Box";
import ProfileSection from "./components/ProfileSection";
import Terminal from "./components/Terminal";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 6fr" },
          gridTemplateRows: { xs: "auto auto", md: "1fr" },
          gap: 4,
          height: "100vh",
          p: { xs: 2, md: 6 },
        }}
      >
        <ProfileSection />
        <Terminal />
      </Box>
      <ThemeToggle />
    </>
  );
}

export default App;
