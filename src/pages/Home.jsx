import { Box, Typography, Button, Container, IconButton } from "@mui/material";

import { motion } from "framer-motion";

import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import PinterestIcon from "@mui/icons-material/Pinterest";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
const Home = () => {
  return (
    <Box
      sx={{
        backgroundColor: "#EEE4DA",
        minHeight: "100vh",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          width: 450,
          height: 450,
          background: "rgba(200,164,159,.18)",
          borderRadius: "50%",
          filter: "blur(100px)",

          top: -120,
          right: -120,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 350,
          height: 350,
          background: "rgba(77,14,19,.05)",
          borderRadius: "50%",
          filter: "blur(80px)",

          bottom: -120,
          left: -100,
        }}
      />
      <Container
        maxWidth="xl"
        sx={{
          pt: "170px",
          pb: "120px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            flexWrap: {
              xs: "wrap",
              md: "nowrap",
            },
          }}
        >
          {/* LEFT */}

          <Box
            sx={{
              flex: 1,
              minWidth: "420px",
            }}
          >
            <Typography
              sx={{
                color: "#C8A49F",
                fontSize: "14px",
                letterSpacing: "4px",
                fontWeight: 600,
                mb: 3,
                textTransform: "uppercase",
              }}
            >
              Luxury Wedding Studio
            </Typography>

            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                color: "#4D0E13",
                fontWeight: 700,
                lineHeight: 1,
                fontSize: {
                  xs: "3.5rem",
                  md: "5.6rem",
                },
                mb: 4,
                maxWidth: "650px",
              }}
            >
              Crafting
              <br />
              Weddings
              <br />
              That Feel
              <br />
              Like Art.
            </Typography>

            <Box
              sx={{
                width: "90px",
                height: "3px",
                bgcolor: "#C8A49F",
                borderRadius: "50px",
                mb: 4,
              }}
            />

            <Typography
              sx={{
                color: "#5E4B46",
                fontSize: "18px",
                lineHeight: 1.9,
                maxWidth: "520px",
                mb: 6,
              }}
            >
              We design elegant weddings that blend timeless traditions with
              modern luxury. Every celebration is thoughtfully crafted to
              reflect your story, your style, and your unforgettable moments.
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 3,
                flexWrap: "wrap",
              }}
            >
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#4D0E13",
                  color: "#fff",
                  px: 5,
                  py: 2,
                  borderRadius: "40px",
                  textTransform: "none",
                  fontSize: "16px",
                  fontWeight: 600,

                  "&:hover": {
                    bgcolor: "#66151B",
                    transform: "translateY(-3px)",
                  },
                }}
              >
                → Start Planning{" "}
              </Button>

              <Button
                variant="outlined"
                sx={{
                  borderColor: "#4D0E13",
                  color: "#4D0E13",
                  px: 5,
                  py: 2,
                  borderRadius: "40px",
                  textTransform: "none",
                  fontSize: "16px",

                  "&:hover": {
                    bgcolor: "#4D0E13",
                    color: "#fff",
                    borderColor: "#4D0E13",
                  },
                }}
              >
                View Gallery ↗
              </Button>
            </Box>
          </Box>

          {/* RIGHT */}

          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              minWidth: "420px",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                maxWidth: "560px",
                mx: "auto",
              }}
            >
              {/* Background Card */}

              <Box
                sx={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  bgcolor: "#D8C4AC",
                  borderRadius: "40px",
                  top: 20,
                  left: 20,
                  zIndex: 0,
                  opacity: 0.35,
                }}
              />

              {/* Image */}
              <Box
                sx={{
                  position: "absolute",

                  width: 240,

                  height: 240,

                  border: "3px dotted #D8C4AC",

                  borderRadius: "50%",

                  top: -35,

                  right: -35,

                  opacity: 0.7,

                  zIndex: 0,
                }}
              />
              <Box
                component="img"
                src="https://i.pinimg.com/1200x/2d/db/d8/2ddbd8ae44f3b46d48b0612723016a40.jpg"
                alt="Wedding"
                sx={{
                  width: "100%",
                  maxWidth: "520px",
                  height: "650px",
                  objectFit: "cover",

                  borderRadius: "280px 280px 0 0",

                  border: "8px solid rgba(255,255,255,.55)",

                  boxShadow: "0 35px 70px rgba(0,0,0,.18)",

                  position: "relative",

                  zIndex: 2,
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  right: -80,
                  bottom: 50,

                  fontSize: "220px",

                  color: "#C8A49F",

                  opacity: 0.18,

                  zIndex: 0,
                }}
              >
                🌿
              </Box>

              {/* Since Badge */}

              <Box
                sx={{
                  position: "absolute",
                  top: 35,
                  left: -35,

                  bgcolor: "#fff",

                  px: 3,
                  py: 2,

                  borderRadius: "18px",

                  boxShadow: "0 20px 45px rgba(0,0,0,.12)",

                  zIndex: 5,
                }}
              >
                <Typography
                  sx={{
                    color: "#4D0E13",
                    fontWeight: 700,
                    fontSize: "16px",
                  }}
                >
                  The Royal Knot
                </Typography>

                <Typography
                  sx={{
                    color: "#777",
                    fontSize: "13px",
                    mt: 0.5,
                  }}
                >
                  Curated Experiences
                </Typography>
              </Box>

              {/* Floating Card */}

              <Box
                sx={{
                  position: "absolute",

                  right: -35,
                  bottom: 45,

                  bgcolor: "#fff",

                  borderRadius: "22px",

                  px: 4,
                  py: 3,

                  boxShadow: "0 20px 45px rgba(0,0,0,.12)",

                  zIndex: 5,
                }}
              >
                <Typography
                  sx={{
                    color: "#4D0E13",
                    fontSize: "24px",
                    fontWeight: 700,
                  }}
                >
                  AI Vision
                </Typography>

                <Typography
                  sx={{
                    color: "#777",
                    fontSize: "13px",
                  }}
                >
                  Coming Soon
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
      {/* ================= OUR PHILOSOPHY ================= */}

      <Box
        sx={{
          py: 14,
          background: "#FFF9F5",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              flexWrap: {
                xs: "wrap",
                md: "nowrap",
              },
            }}
          >
            {/* LEFT IMAGE */}

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200"
                alt="Wedding"
                sx={{
                  width: {
                    xs: "100%",
                    md: "470px",
                  },
                  height: "620px",
                  objectFit: "cover",

                  borderRadius: "30px",

                  boxShadow: "0 30px 70px rgba(0,0,0,.12)",
                }}
              />
            </motion.div>

            {/* RIGHT TEXT */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Typography
                sx={{
                  color: "#C8A49F",
                  letterSpacing: "4px",
                  fontSize: "13px",
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                OUR PHILOSOPHY
              </Typography>

              <Typography
                sx={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#4D0E13",
                  fontSize: {
                    xs: "3rem",
                    md: "4.5rem",
                  },
                  lineHeight: 1.1,
                  fontWeight: 700,
                  mb: 4,
                }}
              >
                Every Love Story
                <br />
                Deserves A
                <br />
                Beautiful Beginning.
              </Typography>

              <Typography
                sx={{
                  color: "#6A5752",
                  fontSize: "18px",
                  lineHeight: 2,
                  maxWidth: "520px",
                  mb: 5,
                }}
              >
                We don't simply organize weddings—we create experiences that
                become lifelong memories. Every flower, every light, every
                celebration is thoughtfully designed to reflect your unique love
                story.
              </Typography>

              <Button
                variant="outlined"
                sx={{
                  borderColor: "#4D0E13",
                  color: "#4D0E13",
                  px: 4,
                  py: 1.6,
                  borderRadius: "40px",
                  textTransform: "none",
                  fontWeight: 600,

                  "&:hover": {
                    bgcolor: "#4D0E13",
                    color: "#fff",
                    borderColor: "#4D0E13",
                  },
                }}
              >
                Learn More →
              </Button>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* ================= DREAM PREVIEW ================= */}

      <Box
        sx={{
          py: 16,
          background: "#EEE4DA",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
              flexWrap: {
                xs: "wrap",
                md: "nowrap",
              },
            }}
          >
            {/* LEFT */}

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Box sx={{ maxWidth: 560 }}>
                <Typography
                  sx={{
                    color: "#C8A49F",
                    letterSpacing: "4px",
                    fontWeight: 600,
                    mb: 2,
                  }}
                >
                  DREAM PREVIEW
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "'Playfair Display', serif",
                    color: "#4D0E13",
                    fontWeight: 700,
                    lineHeight: 1.08,
                    fontSize: {
                      xs: "2.8rem",
                      md: "4.2rem",
                    },
                    mb: 4,
                  }}
                >
                  See Your Dream
                  <br />
                  Celebration
                  <br />
                  Before It Exists.
                </Typography>

                <Typography
                  sx={{
                    color: "#5E4B46",
                    fontSize: "18px",
                    lineHeight: 2,
                    mb: 5,
                  }}
                >
                  Upload a photo of your room, terrace, banquet hall or venue.
                  Instantly visualize elegant decoration ideas created specially
                  for your celebration before spending on décor.
                </Typography>

                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#4D0E13",
                    color: "#fff",
                    px: 5,
                    py: 2,
                    borderRadius: "50px",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "16px",

                    "&:hover": {
                      bgcolor: "#66151B",
                    },
                  }}
                >
                  Visualize My Celebration →
                </Button>
              </Box>
            </motion.div>

            {/* RIGHT */}

            {/* RIGHT */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: {
                    xs: "100%",
                    md: "560px",
                  },
                  height: "560px",
                  mx: "auto",
                }}
              >
                {/* Original Space */}

                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "82%",
                    bgcolor: "#fff",
                    borderRadius: "28px",
                    p: 2,
                    boxShadow: "0 20px 50px rgba(0,0,0,.08)",
                    zIndex: 1,
                  }}
                >
                  <Typography
                    sx={{
                      mb: 2,
                      color: "#4D0E13",
                      fontWeight: 600,
                    }}
                  >
                    Original Space
                  </Typography>

                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200"
                    sx={{
                      width: "100%",
                      height: "250px",
                      objectFit: "cover",
                      borderRadius: "18px",
                    }}
                  />
                </Box>

                {/* Dream Preview */}

                <Box
                  sx={{
                    position: "absolute",
                    top: 170,
                    left: 170,
                    width: "72%",
                    bgcolor: "#fff",
                    borderRadius: "28px",
                    p: 2,
                    boxShadow: "0 30px 60px rgba(0,0,0,.12)",
                    zIndex: 2,
                  }}
                >
                  <Typography
                    sx={{
                      mb: 2,
                      color: "#4D0E13",
                      fontWeight: 600,
                    }}
                  >
                    Dream Preview
                  </Typography>

                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200"
                    sx={{
                      width: "100%",
                      height: "220px",
                      objectFit: "cover",
                      borderRadius: "18px",
                    }}
                  />
                </Box>

                {/* Floating Badge */}

                <Box
                  sx={{
                    position: "absolute",
                    bottom: 20,
                    left: 30,
                    bgcolor: "#4D0E13",
                    color: "#fff",
                    px: 3,
                    py: 1.3,
                    borderRadius: "40px",
                    fontSize: "14px",
                    fontWeight: 600,
                    boxShadow: "0 10px 25px rgba(77,14,19,.25)",
                    zIndex: 3,
                  }}
                >
                  AI Generated Preview
                </Box>
              </Box>
            </motion.div>
          </Box>

          {/* STEPS */}

          <Box
            sx={{
              mt: 18,
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(4,1fr)",
              },
              gap: 4,
            }}
          >
            {[
              {
                number: "01",
                title: "Upload Space",
              },
              {
                number: "02",
                title: "Choose Style",
              },
              {
                number: "03",
                title: "Generate Preview",
              },
              {
                number: "04",
                title: "Book Decoration",
              },
            ].map((item) => (
              <motion.div
                whileHover={{
                  y: -8,
                }}
                key={item.number}
              >
                <Box
                  sx={{
                    bgcolor: "#FFF9F5",
                    borderRadius: "24px",
                    p: 4,
                    height: "100%",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#C8A49F",
                      fontSize: "40px",
                      fontWeight: 700,
                      mb: 2,
                    }}
                  >
                    {item.number}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "'Playfair Display', serif",
                      color: "#4D0E13",
                      fontSize: "28px",
                      mb: 2,
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#666",
                      lineHeight: 1.8,
                    }}
                  >
                    Simple, elegant and completely personalized for your event.
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>
      {/* ================= SIGNATURE EXPERIENCES ================= */}

      <Box
        sx={{
          py: 15,
          background: "#EEE4DA",
        }}
      >
        <Container maxWidth="xl">
          <Typography
            sx={{
              textAlign: "center",
              color: "#C8A49F",
              letterSpacing: "4px",
              fontWeight: 600,
              mb: 2,
            }}
          >
            SIGNATURE EXPERIENCES
          </Typography>

          <Typography
            sx={{
              textAlign: "center",
              fontFamily: "'Playfair Display', serif",
              color: "#4D0E13",
              fontWeight: 700,
              fontSize: {
                xs: "2.8rem",
                md: "4rem",
              },
              mb: 8,
            }}
          >
            Crafted For Every
            <br />
            Celebration.
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "1fr 1fr",
              },
              gap: 5,
            }}
          >
            {[
              {
                title: "Luxury Weddings",
                image:
                  "https://i.pinimg.com/1200x/d7/fc/f8/d7fcf8ff3414e71bc31b0eaa993afcbe.jpg",
              },
              {
                title: "Haldi & Mehndi",
                image:
                  "https://i.pinimg.com/736x/9b/88/77/9b887739d166f59e46830f55fdb1bb67.jpg",
              },
              {
                title: "Destination Weddings",
                image:
                  "https://i.pinimg.com/1200x/d4/ed/1d/d4ed1d3ca4a91d1f9fbba8cdc8542659.jpg",
              },
              {
                title: "Luxury Reception",
                image:
                  "https://i.pinimg.com/736x/f7/34/38/f7343862ecab2ad1bcb2b47caa4a7de2.jpg",
              },
            ].map((item) => (
              <motion.div
                whileHover={{
                  y: -10,
                }}
                transition={{
                  duration: 0.35,
                }}
                key={item.title}
              >
                <Box
                  sx={{
                    borderRadius: "30px",
                    overflow: "hidden",
                    background: "#fff",
                    boxShadow: "0 25px 50px rgba(0,0,0,.08)",
                  }}
                >
                  <Box
                    component="img"
                    src={item.image}
                    sx={{
                      width: "100%",
                      height: "330px",
                      objectFit: "cover",
                      transition: ".5s",

                      "&:hover": {
                        transform: "scale(1.06)",
                      },
                    }}
                  />

                  <Box
                    sx={{
                      p: 4,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "30px",
                        color: "#4D0E13",
                        fontWeight: 600,
                        mb: 2,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#6A5752",
                        lineHeight: 1.9,
                        mb: 3,
                      }}
                    >
                      Elegant celebrations designed with timeless details,
                      luxury styling and unforgettable experiences.
                    </Typography>

                    <Button
                      sx={{
                        color: "#4D0E13",
                        p: 0,
                        fontWeight: 600,

                        "&:hover": {
                          background: "transparent",
                        },
                      }}
                    >
                      Explore →
                    </Button>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>
      {/* ================= FEATURED STORY ================= */}

      <Box
        sx={{
          py: 16,
          background: "#FFF9F5",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              flexWrap: {
                xs: "wrap-reverse",
                md: "nowrap",
              },
            }}
          >
            {/* LEFT CONTENT */}

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Box sx={{ maxWidth: "540px" }}>
                <Typography
                  sx={{
                    color: "#C8A49F",
                    letterSpacing: "4px",
                    fontSize: "13px",
                    fontWeight: 600,
                    mb: 2,
                  }}
                >
                  FEATURED STORY
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "'Playfair Display', serif",
                    color: "#4D0E13",
                    fontWeight: 700,
                    lineHeight: 1.1,
                    fontSize: {
                      xs: "2.8rem",
                      md: "4.2rem",
                    },
                    mb: 4,
                  }}
                >
                  A Palace Wedding
                  <br />
                  To Remember
                  <br />
                  Forever.
                </Typography>

                <Typography
                  sx={{
                    color: "#6A5752",
                    fontSize: "18px",
                    lineHeight: 2,
                    mb: 5,
                  }}
                >
                  Every celebration tells a story. From the first floral arch to
                  the final dance beneath the stars, we transform dreams into
                  unforgettable experiences with timeless elegance and
                  thoughtful details.
                </Typography>

                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#4D0E13",
                    px: 5,
                    py: 1.8,
                    borderRadius: "40px",
                    textTransform: "none",
                    fontWeight: 600,

                    "&:hover": {
                      bgcolor: "#66151B",
                    },
                  }}
                >
                  Read Story →
                </Button>
              </Box>
            </motion.div>

            {/* RIGHT IMAGE */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Box
                sx={{
                  position: "relative",
                }}
              >
                {/* Decorative Background */}

                <Box
                  sx={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    bgcolor: "#D8C4AC",
                    borderRadius: "35px",
                    top: 20,
                    left: 20,
                    opacity: 0.25,
                  }}
                />

                {/* Image */}

                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1200"
                  alt="Featured Wedding"
                  sx={{
                    position: "relative",
                    width: {
                      xs: "100%",
                      md: "560px",
                    },
                    height: "680px",
                    objectFit: "cover",
                    borderRadius: "35px",
                    boxShadow: "0 30px 70px rgba(0,0,0,.15)",
                    zIndex: 2,
                  }}
                />

                {/* Floating Quote */}

                <Box
                  sx={{
                    position: "absolute",
                    bottom: 35,
                    left: -40,
                    bgcolor: "#fff",
                    p: 3,
                    borderRadius: "20px",
                    boxShadow: "0 20px 50px rgba(0,0,0,.12)",
                    maxWidth: "250px",
                    zIndex: 5,
                  }}
                >
                  <Typography
                    sx={{
                      color: "#4D0E13",
                      fontWeight: 600,
                      fontStyle: "italic",
                    }}
                  >
                    "Every wedding deserves its own masterpiece."
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          </Box>
        </Container>
      </Box>

      {/* ================= LOVE STORIES ================= */}

      <Box
        sx={{
          py: 16,
          background: "#EEE4DA",
        }}
      >
        <Container maxWidth="xl">
          {/* Heading */}

          <Typography
            sx={{
              textAlign: "center",
              color: "#C8A49F",
              letterSpacing: "4px",
              fontWeight: 600,
              mb: 2,
            }}
          >
            LOVE STORIES
          </Typography>

          <Typography
            sx={{
              textAlign: "center",
              fontFamily: "'Playfair Display', serif",
              color: "#4D0E13",
              fontWeight: 700,
              fontSize: {
                xs: "2.8rem",
                md: "4rem",
              },
              mb: 2,
            }}
          >
            Words From
            <br />
            Our Couples
          </Typography>

          <Typography
            sx={{
              textAlign: "center",
              color: "#6A5752",
              maxWidth: "650px",
              mx: "auto",
              lineHeight: 2,
              mb: 8,
            }}
          >
            Every celebration leaves behind beautiful memories. Here's what our
            couples have to say about their unforgettable journey with us.
          </Typography>

          {/* Cards */}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(3,1fr)",
              },
              gap: 5,
            }}
          >
            {[
              {
                name: "Priya & Aarav",
                city: "Ahmedabad",
                image:
                  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900",
                review:
                  "Everything felt magical. Every little detail reflected our love story perfectly.",
              },

              {
                name: "Riya & Karan",
                city: "Jaipur",
                image:
                  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900",
                review:
                  "From our first meeting to the final celebration, the experience was absolutely unforgettable.",
              },

              {
                name: "Meera & Vivaan",
                city: "Udaipur",
                image:
                  "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=900",
                review:
                  "We never imagined our dream wedding could become this beautiful. Truly beyond expectations.",
              },
            ].map((item) => (
              <motion.div
                key={item.name}
                whileHover={{
                  y: -10,
                }}
                transition={{
                  duration: 0.35,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    bgcolor: "#FFF9F5",
                    borderRadius: "32px",
                    overflow: "hidden",
                    boxShadow: "0 25px 60px rgba(0,0,0,.08)",
                    transition: ".4s",

                    "&:hover": {
                      boxShadow: "0 35px 80px rgba(0,0,0,.12)",
                    },
                  }}
                >
                  {/* Image */}

                  <Box
                    component="img"
                    src={item.image}
                    sx={{
                      width: "100%",
                      height: "280px",
                      objectFit: "cover",
                    }}
                  />

                  {/* Content */}

                  <Box
                    sx={{
                      p: 4,
                      position: "relative",
                    }}
                  >
                    {/* Quote */}

                    <Typography
                      sx={{
                        position: "absolute",
                        top: -10,
                        right: 25,
                        fontSize: "90px",
                        color: "#C8A49F",
                        opacity: 0.12,
                        fontFamily: "'Playfair Display', serif",
                      }}
                    >
                      "
                    </Typography>

                    {/* Stars */}

                    <Typography
                      sx={{
                        color: "#D4AF37",
                        fontSize: "20px",
                        mb: 2,
                      }}
                    >
                      ★★★★★
                    </Typography>

                    {/* Review */}

                    <Typography
                      sx={{
                        color: "#5E4B46",
                        lineHeight: 2,
                        mb: 4,
                      }}
                    >
                      {item.review}
                    </Typography>

                    {/* Name */}

                    <Typography
                      sx={{
                        fontFamily: "'Playfair Display', serif",
                        color: "#4D0E13",
                        fontSize: "28px",
                        fontWeight: 600,
                      }}
                    >
                      {item.name}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#A08B84",
                        mt: 1,
                      }}
                    >
                      {item.city}
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>
      {/* ================= FOOTER ================= */}

      <Box
        sx={{
          bgcolor: "#4D0E13",
          color: "#fff",
          pt: 10,
          pb: 5,
          mt: 0,
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            {/* Brand */}

            <Box sx={{ maxWidth: 350 }}>
              <Typography
                sx={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "42px",
                  fontWeight: 700,
                  mb: 3,
                }}
              >
                The Royal Knot
              </Typography>

              <Typography
                sx={{
                  color: "#D8C4AC",
                  lineHeight: 2,
                }}
              >
                Creating timeless celebrations where every detail becomes part
                of your forever story.
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  mt: 4,
                }}
              >
                {[
                  {
                    icon: <InstagramIcon />,
                    link: "https://instagram.com",
                  },
                  {
                    icon: <PinterestIcon />,
                    link: "https://pinterest.com",
                  },
                  {
                    icon: <FacebookRoundedIcon />,
                    link: "https://facebook.com",
                  },
                  {
                    icon: <YouTubeIcon />,
                    link: "https://youtube.com",
                  },
                  {
                    icon: <LinkedInIcon />,
                    link: "https://linkedin.com",
                  },
                ].map((item, index) => (
                  <IconButton
                    key={index}
                    component="a"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      width: 46,
                      height: 46,
                      backgroundColor: "rgba(255,255,255,0.08)",
                      color: "#EEE4DA",
                      transition: "all .35s ease",

                      "&:hover": {
                        backgroundColor: "#EEE4DA",
                        color: "#4D0E13",
                        transform: "translateY(-5px) scale(1.05)",
                        boxShadow: "0 10px 25px rgba(0,0,0,.2)",
                      },
                    }}
                  >
                    {item.icon}
                  </IconButton>
                ))}
              </Box>
            </Box>

            {/* Quick Links */}

            <Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  mb: 3,
                  fontSize: "20px",
                }}
              >
                Quick Links
              </Typography>

              {["Home", "Weddings", "Gallery", "About", "Contact"].map(
                (item) => (
                  <Typography
                    key={item}
                    sx={{
                      mb: 1.5,
                      color: "#D8C4AC",
                      cursor: "pointer",

                      "&:hover": {
                        color: "#fff",
                      },
                    }}
                  >
                    {item}
                  </Typography>
                ),
              )}
            </Box>

            {/* Contact */}

            <Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  mb: 3,
                  fontSize: "20px",
                }}
              >
                Contact
              </Typography>

              <Typography sx={{ color: "#D8C4AC", mb: 2 }}>
                Ahmedabad, Gujarat
              </Typography>

              <Typography sx={{ color: "#D8C4AC", mb: 2 }}>
                hello@yourbrand.com
              </Typography>

              <Typography sx={{ color: "#D8C4AC" }}>+91 98765 43210</Typography>
            </Box>

            {/* Newsletter */}

            <Box sx={{ maxWidth: 320 }}>
              <Typography
                sx={{
                  fontWeight: 600,
                  mb: 3,
                  fontSize: "20px",
                }}
              >
                Stay Inspired
              </Typography>

              <Typography
                sx={{
                  color: "#D8C4AC",
                  mb: 3,
                  lineHeight: 1.8,
                }}
              >
                Wedding inspiration, trends and exclusive ideas delivered to
                your inbox.
              </Typography>

              <Button
                variant="contained"
                sx={{
                  bgcolor: "#EEE4DA",
                  color: "#4D0E13",
                  px: 4,
                  py: 1.4,
                  borderRadius: "40px",
                  textTransform: "none",
                  fontWeight: 600,

                  "&:hover": {
                    bgcolor: "#D8C4AC",
                  },
                }}
              >
                Subscribe
              </Button>
            </Box>
          </Box>

          <Box
            sx={{
              mt: 8,
              borderTop: "1px solid rgba(255,255,255,.15)",
              pt: 3,
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                color: "#D8C4AC",
              }}
            >
              © 2026 The Royal Knot. Crafted with elegance.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
