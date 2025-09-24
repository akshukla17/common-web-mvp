import React from "react";
import { Card, CardMedia, CardContent, Typography, Button } from "@mui/material";

function CarouselCard({ image, title, description, actionText }) {
    return (
        <Card sx={{ borderRadius: 3, boxShadow: 4, overflow: "hidden" }}>
            <CardMedia
                component="img"
                height="220"
                image={image}
                alt={title}
                sx={{ objectFit: "cover" }}
            />
            <CardContent>
                <Typography variant="h6" component="div" gutterBottom>
                    {title}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                    {description}
                </Typography>
                {actionText && (
                    <Button variant="contained" size="small" color="primary">
                        {actionText}
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}

export default CarouselCard;
