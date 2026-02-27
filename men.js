import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Rating,
  IconButton,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

// Local T-shirt images
const tshirtImages = [
  "new.jpeg",
  "new1.jpeg",
  "new2.jpeg",
  "new3.jpeg",
  "new4.jpeg",
  "new5.jpeg",
  "new6.jpeg",
  "new7.jpeg",
  "new8.jpeg",
  "one.jpeg",
  "one1.jpeg",
  "one2.jpeg",
  "one3.jpeg",
  "one4.jpeg",
  "one5.jpeg",
  "page1.jpeg",
  "page2.jpeg",
  "page3.jpeg",
  "page4.jpeg",
  "page5.jpeg",
  "im.jpeg",
  "im1.jpeg",
  "im2.jpeg",
  "im3.jpeg",
  "sm.jpeg",
  "sm1.jpeg",
  "sm2.jpeg",
  "sm3.jpeg",
  "sm4.jpeg",
  "tata.jpeg",
  "tata1.jpeg",
  "tata2.jpeg",
  "tata3.jpeg",
  "tata4.jpeg",

];

export default function Men() {


  
    // fetchData();
  

  const renderCard = (item, index, isStatic = false) => (
    <Grid item xs={12} sm={6} md={3} key={index}>
      <Card
        sx={{
          maxWidth: 345,
          borderRadius: 3,
          boxShadow: 3,
          transition: "0.3s",
          "&:hover": { transform: "scale(1.05)", boxShadow: 6 },
        }}
      >
        <CardMedia
          component="img"
          height="200"
          image={isStatic ? item : item.image}
          alt={isStatic ? "T-shirt" : item.title}
        />
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {isStatic ? "T-shirt" : item.title.slice(0, 20)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            ₹{isStatic ? (500 + index * 50) : item.price} &nbsp;
            <span style={{ textDecoration: "line-through", color: "red" }}>
              ₹{isStatic ? (700 + index * 50) : (item.price * 1.2).toFixed(0)}
            </span>
          </Typography>
          <Rating value={Math.floor(Math.random() * 5) + 1} readOnly />
        </CardContent>
        <CardActions>
          <Button size="small" variant="contained" color="primary">
            Buy Now
          </Button>
          <IconButton color="primary">
            <ShoppingCartIcon />
          </IconButton>
          <IconButton color="error">
            <FavoriteBorderIcon />
          </IconButton>
        </CardActions>
      </Card>
    </Grid>
  );

  return (
    <Box sx={{ p: 3 }}>
    

      {/* T-Shirts Section */}
      <Typography variant="h4" sx={{ my: 3 }}>
        T-Shirts
      </Typography>
      <Grid container spacing={3}>
        {tshirtImages.map((img, i) => renderCard(img, i, true))}
      </Grid>

      
    </Box>
  );
}
