// src/components/SocietyCard.js
import React from 'react';
import { Card, CardContent, CardMedia, Typography } from '@mui/material';

const SocietyCard = ({ society }) => (
    <Card sx={{ maxWidth: 345, margin: 2 }}>
        {society.image && (
            <CardMedia
                component="img"
                height="140"
                image={society.image}
                alt={society.name}
            />
        )}
        <CardContent>
            <Typography gutterBottom variant="h5" component="div">
                {society.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
                Owner: {society.owner}
            </Typography>
            <Typography variant="body2" color="text.secondary">
                Location: {society.location}
            </Typography>
            <Typography variant="body2" color="text.secondary">
                Contact: {society.contact}
            </Typography>
            <Typography variant="body2" color="text.secondary">
                Mobile: {society.mobile}
            </Typography>
        </CardContent>
    </Card>
);

export default SocietyCard;
