import React, { useState } from "react";
import { Button, TextField, Grid, Typography, Box } from "@mui/material";

const initialFormState = { url: "", validity: "", shortcode: "" };

function UrlShortenerForm({ onShorten }) {
  const [formValues, setFormValues] = useState(initialFormState);
  const [results, setResults] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3001/shorturls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: formValues.url,
          validity: formValues.validity
            ? parseInt(formValues.validity, 10)
            : undefined,
          shortcode: formValues.shortcode || undefined,
        }),
      });

      const data = await response.json();

      if (response.status === 201) {
        setResults([...results, { originalUrl: formValues.url, ...data }]);
        setFormValues(initialFormState);
      } else {
        console.error("Error shortening URL:", data.error);
      }
    } catch (error) {
      console.error("API call failed:", error);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12}>
          <Typography variant="h6">Shorten up to 5 URLs</Typography>
        </Grid>

        <Grid item xs={12}>
          <TextField
            required
            fullWidth
            label="Original URL"
            name="url"
            value={formValues.url}
            onChange={handleChange}
            variant="outlined"
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Validity (in minutes)"
            name="validity"
            type="number"
            value={formValues.validity}
            onChange={handleChange}
            variant="outlined"
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Custom Shortcode (optional)"
            name="shortcode"
            value={formValues.shortcode}
            onChange={handleChange}
            variant="outlined"
          />
        </Grid>
        <Grid item xs={12}>
          <Button type="submit" variant="contained" color="primary">
            Shorten
          </Button>
        </Grid>
      </Grid>

      {results.length > 0 && (
        <Box sx={{ mt: 4 }}>
          <Typography variant="h6">Results:</Typography>
          {results.map((item, index) => (
            <Box
              key={index}
              sx={{
                mb: 2,
                p: 2,
                border: "1px solid #ccc",
                borderRadius: "4px",
              }}
            >
              <Typography>Original: {item.originalUrl}</Typography>
              <Typography>
                Shortened:{" "}
                <a
                  href={item.shortLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.shortLink}
                </a>
              </Typography>
              <Typography>
                Expires: {new Date(item.expiry).toLocaleString()}
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}

export default UrlShortenerForm;
