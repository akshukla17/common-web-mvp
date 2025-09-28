import React from "react";
import { Avatar, Card, CardActions, CardContent, Typography, Stack } from "@mui/material";
import Button from '@mui/material/Button';

export default function BusinessCard({ data }) {
    const colors = ["#f3f8ff", "#ffe9f3", "#fff6e5", "#e9ffee", "#ececff"];
    const randomBg = colors[Math.floor(Math.random() * colors.length)];

    return (
        <Card sx={{ background: randomBg, borderRadius: 2 }}>
            <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                    {data.img && (
                        <Avatar src={data.img} alt={data.title} sx={{ width: 50, height: 50 }} />
                    )}

                    <Typography variant="h6" sx={{ flex: 1, textAlign: "center" }}>
                        {data.title}
                    </Typography>
                </Stack>

                {data.owner && (
                    <Typography variant="body2" color="text.secondary" mt={1}>
                        <strong>Owner:</strong> {data.owner.name} ({data.owner.flat})
                    </Typography>
                )}

                <Typography variant="body2" color="text.secondary" mt={1}>
                    <strong>Start Date:</strong> {data.startDate}
                </Typography>

                <Typography variant="body2" mt={1}>
                    {JSON.stringify(data.description)}
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small">Details</Button>
            </CardActions>
        </Card>
    );
}
