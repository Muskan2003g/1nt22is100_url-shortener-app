
import { useState } from "react";
import axios from "axios";
import { Button, TextField, Container, Typography } from "@mui/material";

function Home() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async () => {
    const res = await axios.post("http://localhost:5000/api/shorten", { longUrl });
    setShortUrl(res.data.shortUrl);
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>
      <TextField fullWidth label="Enter long URL" onChange={(e) => setLongUrl(e.target.value)} />
      <Button onClick={handleSubmit} variant="contained" sx={{ mt: 2 }}>Shorten</Button>
      {shortUrl && <Typography sx={{ mt: 2 }}>Short URL: <a href={shortUrl}>{shortUrl}</a></Typography>}
    </Container>
  );
}

export default Home;
