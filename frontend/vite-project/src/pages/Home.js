import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import UrlShortenerForm from "../components/UrlShortenerForm";

function HomePage() {
  const [shortenedUrls, setShortenedUrls] = useState([]);

  const handleUrlShortened = (newUrl) => {
    setShortenedUrls((prevUrls) => [...prevUrls, newUrl]);
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        URL Shortener
      </Typography>
      <UrlShortenerForm onUrlShortened={handleUrlShortened} />
    </Box>
  );
}

export default HomePage;
