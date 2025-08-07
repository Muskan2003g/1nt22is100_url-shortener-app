
import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Typography, List, ListItem } from "@mui/material";

function Stats() {
  const [urls, setUrls] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/api/stats").then(res => setUrls(res.data));
  }, []);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>URL Statistics</Typography>
      <List>
        {Object.entries(urls).map(([id, data]) => (
          <ListItem key={id}>
            <Typography>
              <strong>Short:</strong> http://localhost:5000/api/{id} <br />
              <strong>Original:</strong> {data.longUrl} <br />
              <strong>Clicks:</strong> {data.clicks}
            </Typography>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}

export default Stats;
