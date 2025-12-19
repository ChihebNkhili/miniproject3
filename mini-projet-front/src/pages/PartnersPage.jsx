import { useEffect, useState } from "react";
import { Grid, Typography } from "@mui/material";
import api from "../services/api";
import PartnerCard from "../components/PartnerCard";

const PartnersPage = () => {
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    const fetchPartners = async () => {
      const { data } = await api.get("/partners");
      setPartners(data);
    };
    fetchPartners();
  }, []);

  return (
    <>
      <Typography variant="h3" sx={{ mb: 2 }}>
        Strategic Partners
      </Typography>
      <Grid container spacing={3}>
        {partners.map((partner) => (
          <Grid item xs={12} md={4} key={partner._id}>
            <PartnerCard partner={partner} />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default PartnersPage;

