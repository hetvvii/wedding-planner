import { Box, Typography, Container, Grid, Paper } from "@mui/material";

const About = () => {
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
            About The Royal Knot
          </Typography>

          <Typography
            sx={{
              maxWidth: "700px",
              mx: "auto",
              color: "#666",
              fontSize: "1.1rem",
            }}
          >
            Creating timeless celebrations with elegance, passion,
            and unforgettable memories.
          </Typography>
        </Container>
      </Box>

      {/* STORY */}
      <Container sx={{ py: 10 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography
              variant="h3"
              sx={{
                fontFamily: "'Playfair Display', serif",
                mb: 3,
              }}
            >
              Our Story
            </Typography>

            <Typography
              sx={{
                color: "#666",
                lineHeight: 2,
              }}
            >
              At The Royal Knot, we believe every celebration tells a
              unique story. From intimate gatherings to grand weddings,
              our mission is to transform dreams into unforgettable
              experiences.
              <br />
              <br />
              We focus on creativity, flawless execution, and personalized
              planning to ensure every event feels magical and memorable.
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1519741497674-611481863552"
              alt="About Us"
              sx={{
                width: "100%",
                borderRadius: "30px",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              }}
            />
          </Grid>
        </Grid>
      </Container>

      {/* VALUES */}
      <Container sx={{ py: 10 }}>
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            fontFamily: "'Playfair Display', serif",
            mb: 6,
          }}
        >
          Why Choose Us
        </Typography>

        <Grid container spacing={4}>
          {[
            {
              title: "Personalized Planning",
              desc: "Every event is tailored to reflect your style and vision.",
            },
            {
              title: "Creative Concepts",
              desc: "Unique themes and experiences crafted with attention to detail.",
            },
            {
              title: "Seamless Execution",
              desc: "From planning to completion, we handle everything smoothly.",
            },
          ].map((item) => (
            <Grid item xs={12} md={4} key={item.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: "30px",
                  height: "100%",
                  textAlign: "center",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    mb: 2,
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  {item.title}
                </Typography>

                <Typography color="text.secondary">
                  {item.desc}
                </Typography>
              </Paper>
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
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontFamily: "'Playfair Display', serif",
            mb: 2,
          }}
        >
          Let's Create Something Beautiful
        </Typography>

        <Typography
          sx={{
            color: "#666",
            mb: 4,
          }}
        >
          Your dream celebration begins with a conversation.
        </Typography>
      </Box>
    </Box>
  );
};

export default About;