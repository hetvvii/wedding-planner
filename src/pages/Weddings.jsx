import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
} from "@mui/material";

const services = [
  {
    title: "Full Wedding Planning",
    desc: "From venue selection to guest management and flawless execution.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
  },
  {
    title: "Haldi Ceremony",
    desc: "Beautifully curated traditional haldi celebrations.",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486",
  },
  {
    title: "Mehndi Night",
    desc: "Elegant mehndi setups with decor and entertainment.",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
  },
  {
    title: "Reception & Decor",
    desc: "Luxury decor concepts and memorable receptions.",
    image: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74",
  },
];

const themes = [
  {
    title: "Royal Palace",
    image:
      "https://images.pexels.com/photos/33485965/pexels-photo-33485965.jpeg",
  },
  {
    title: "Floral Garden",
    image:
      "https://images.pexels.com/photos/32994494/pexels-photo-32994494.jpeg",
  },
  {
    title: "Traditional Heritage",
    image:
      "https://cdn-ildoefe.nitrocdn.com/AMnPxFpmeTcTSsBFUnfiKPpvaTmifVfC/assets/images/optimized/rev-27d50dd/jeyamevents.in/wp-content/uploads/2025/06/traditional-decoration.jpg",
  },
  {
    title: "Modern Luxury",
    image:
      "https://images.pexels.com/photos/17023103/pexels-photo-17023103.jpeg",
  },
];

const Weddings = () => {
  return (
    <Box sx={{ backgroundColor: "#FFFDF8" }}>
      {/* HERO */}
      <Box
        sx={{
          py: 14,
          textAlign: "center",
          backgroundColor: "#F8F3EC",
        }}
      >
        <Container>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              mb: 2,
            }}
          >
            Royal Wedding Planning
          </Typography>

          <Typography
            sx={{
              maxWidth: "700px",
              mx: "auto",
              color: "#666",
              fontSize: "1.1rem",
            }}
          >
            Creating unforgettable wedding experiences where every detail
            reflects your love story.
          </Typography>
        </Container>
      </Box>

      {/* SERVICES */}
      <Container sx={{ py: 10 }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            fontFamily: "'Playfair Display', serif",
            mb: 6,
          }}
        >
          Our Wedding Services
        </Typography>

        <Grid container spacing={4}>
          {services.map((service) => (
            <Grid item xs={12} md={6} key={service.title}>
              <Card
                sx={{
                  borderRadius: "30px",
                  overflow: "hidden",
                  height: "100%",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                  transition: "0.3s",

                  "&:hover": {
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="250"
                  image={service.image}
                  alt={service.title}
                />

                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      mb: 2,
                      fontFamily: "'Playfair Display', serif",
                    }}
                  >
                    {service.title}
                  </Typography>

                  <Typography color="text.secondary">{service.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* WEDDING THEMES */}
      <Container sx={{ py: 10 }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            fontFamily: "'Playfair Display', serif",
            mb: 6,
          }}
        >
          Wedding Themes
        </Typography>

        <Grid container spacing={4}>
          {themes.map((theme) => (
            <Grid item xs={12} sm={6} md={3} key={theme.title}>
              <Card
                sx={{
                  borderRadius: "30px",
                  overflow: "hidden",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                  transition: "0.3s",

                  "&:hover": {
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="250"
                  image={theme.image}
                  alt={theme.title}
                />

                <CardContent>
                  <Typography
                    variant="h5"
                    sx={{
                      textAlign: "center",
                      fontFamily: "'Playfair Display', serif",
                    }}
                  >
                    {theme.title}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA */}
      <Box
        sx={{
          py: 10,
          textAlign: "center",
          backgroundColor: "#F8F3EC",
          mt: 8,
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontFamily: "'Playfair Display', serif",
            mb: 2,
          }}
        >
          Let's Plan Your Dream Wedding
        </Typography>

        <Typography
          sx={{
            mb: 4,
            color: "#666",
          }}
        >
          Book a consultation and start your wedding journey.
        </Typography>

        <Button
          variant="contained"
          sx={{
            backgroundColor: "#D4AF37",
            px: 5,
            py: 1.8,
            borderRadius: "50px",
            textTransform: "none",
            fontSize: "1rem",

            "&:hover": {
              backgroundColor: "#c39a2c",
            },
          }}
        >
          Book Consultation
        </Button>
      </Box>
    </Box>
  );
};

export default Weddings;
