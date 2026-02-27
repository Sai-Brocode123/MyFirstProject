import React, { useEffect, useState, useRef } from "react";
import {
  Typography, IconButton, Button, Box, Grid, Avatar, Card,
  CardMedia, CardContent, CardActions, Rating, Container,
  Divider, useTheme, useMediaQuery
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";

export default function Home() {
  const CATEGORIES = ["T-Shirts", "Shirts", "Jeans", "Jackets", "Trousers", "Blazers"];
  const IMAGES = {
    hero: ["home1.jpg", "home2.jpg", "home3.jpg"],
    categories: {
      "T-Shirts": "tshirt.jpg",
      "Shirts": "shirts.jpg",
      "Jeans": "jeans.jpg",
      "Jackets": "jackets.jpg",
      "Trousers": "trousers.jpg",
      "Blazers": "blazers.jpg",
    },
  };

  function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function generateProducts(count = 80) {
    return Array.from({ length: count }, (_, i) => {
      const cat = randomFrom(CATEGORIES);
      return {
        id: i + 1,
        name: `${cat} ${1000 + i}`,
        price: (Math.random() * 100).toFixed(2),
        rating: Math.round(Math.random() * 4 + 1),
        reviews: Math.floor(Math.random() * 2000),
        category: cat,
        image: IMAGES.categories[cat],
      };
    });
  }

  const allProducts = useRef(generateProducts(80));
  const [featured] = useState(allProducts.current.slice(0, 12));
  const [grid, setGrid] = useState(allProducts.current.slice(12, 24));
  const [page, setPage] = useState(2);
  const [hasMore, setHasMore] = useState(true);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setHeroIndex(i => (i + 1) % IMAGES.hero.length), 2500);
    return () => clearInterval(t);
  }, []);

  function loadMore() {
    const next = allProducts.current.slice(page * 12, (page + 1) * 12);
    if (next.length === 0) { setHasMore(false); return; }
    setGrid(prev => [...prev, ...next]);
    setPage(p => p + 1);
  }

  function filterByCategory(cat) {
    setGrid(allProducts.current.filter(p => p.category === cat).slice(0, 24));
    setHasMore(false);
    window.scrollTo({ top: 600, behavior: "smooth" });
  }

  return (
    <Box>
      <Container maxWidth="lg">
        {/* Hero Slider */}
        <Box sx={{ position: "relative", height: 450, my: 2, borderRadius: 2, overflow: "hidden" }}>
          {IMAGES.hero.map((src, i) => (
            <Box key={i} component="img" src={src} alt="" sx={{
              width: "100%", height: "100%", objectFit: "cover",
              position: "absolute", top: 0, left: 0, opacity: i === heroIndex ? 1 : 0,
              transition: "opacity .6s"
            }} />
          ))}
        </Box>

       {/* Categories */}
<Grid container spacing={2} sx={{ my: 2 }}>
  {CATEGORIES.map(cat => (
    <Grid item xs={4} sm={2} key={cat}>
      <Box
        sx={{
          textAlign: "center",
          cursor: "pointer",
          "&:hover .avatar": { transform: "scale(1.1)", boxShadow: 3 },
          "&:hover .text": { color: "primary.main", fontWeight: "bold" },
        }}
        onClick={() => filterByCategory(cat)}
      >
        <Avatar
          src={IMAGES.categories[cat]}
          className="avatar"
          sx={{
            width: 150,
            height: 150,
            mx: "auto",
            transition: "all 0.3s ease",
          }}
        />
        <Typography className="text" variant="body2" sx={{ mt: 1, transition: "0.3s" }}>
          {cat}
        </Typography>
      </Box>
    </Grid>
  ))}
</Grid>


        {/* Featured Carousel */}
<Typography variant="h6" sx={{ mt: 3 }}>Featured Products</Typography>
<Box sx={{ display: "flex", overflowX: "auto", gap: 2, py: 2 }}>
  {featured.map(p => (
    <Card
      key={p.id}
      sx={{
        minWidth: 220, // bigger card width
        maxWidth: 240,
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": { transform: "scale(1.05)", boxShadow: 4 },
      }}
    >
      <CardMedia component="img" height="160" image={p.image} />
      <CardContent sx={{ p: 1.5 }}>
        <Typography noWrap variant="subtitle1">{p.name}</Typography>
        <Typography sx={{ fontWeight: "bold" }}>₹{p.price}</Typography>
        <Rating size="small" value={p.rating} readOnly />
      </CardContent>
      <CardActions sx={{ justifyContent: "space-between", px: 1 }}>
        <Button size="small" variant="contained">Add to Cart</Button>
        <IconButton sx={{ "&:hover": { color: "error.main" } }}>
          <FavoriteBorderIcon />
        </IconButton>
      </CardActions>
    </Card>
  ))}
</Box>

<Divider sx={{ my: 3 }} />


       {/* All Products */}
<Typography variant="h6">All Products</Typography>
<Grid container spacing={2} sx={{ my: 2 }}>
  {grid.map(p => (
    <Grid key={p.id} item xs={6} sm={4} md={3}>
      <Card
  sx={{
    height: 320, // fixed card size
    display: "flex",
    flexDirection: "column",
  }}
>
  <CardMedia
    component="img"
    image={p.image}
    alt={p.name}
    sx={{
      height: 160,          // fixed image height
      width: "100%",        // take full width
      objectFit: "cover",   // crop & fill area (keeps same size for all)
      borderBottom: "1px solid #eee",
    }}
  />
  <CardContent sx={{ flexGrow: 1 }}>
    <Typography
      noWrap
      sx={{ fontWeight: "bold", mb: 0.5, fontSize: "0.9rem" }}
    >
      {p.name}
    </Typography>
    <Typography sx={{ mb: 0.5 }}>₹{p.price}</Typography>
    <Rating size="small" value={p.rating} readOnly />
  </CardContent>
  <CardActions sx={{ justifyContent: "space-between", px: 1 }}>
    <Button size="small" variant="contained">Add</Button>
    <IconButton><FavoriteBorderIcon /></IconButton>
  </CardActions>
</Card>

    </Grid>
  ))}
</Grid>

{hasMore && (
  <Box textAlign="center" sx={{ my: 2 }}>
    <Button onClick={loadMore}>Load More</Button>
  </Box>
)}

      </Container>

      {/* Footer */}
      <Box sx={{ mt: 4, py: 3, bgcolor: "grey.200" }}>
        <Container sx={{ textAlign: "center" }}>
          <Typography variant="h6">MyClothShop</Typography>
          <Typography variant="body2">Quality clothing & fast delivery.</Typography>
          <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 1 }}>
            <IconButton><FacebookIcon /></IconButton>
            <IconButton><InstagramIcon /></IconButton>
            <IconButton><TwitterIcon /></IconButton>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
