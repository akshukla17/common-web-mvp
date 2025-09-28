import React from "react";
import { Avatar, Card, CardContent, Typography, Stack } from "@mui/material";

export default function EventCard({ data }) {
    const colors = ["#f8e8ff", "#e3f9e5", "#e8f0ff", "#fff4e6", "#fce8e6"];
    const randomBg = colors[Math.floor(Math.random() * colors.length)];

    return (
        <Card sx={{ background: randomBg, borderRadius: 2, width: '95%', display: "flex" }}>
            <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                    {data.img && (
                        <Avatar src={data.img} alt={data.title} sx={{ width: 50, height: 50 }} />
                    )}

                    <Typography variant="h6" sx={{ flex: 1, textAlign: "center" }}>
                        {data.title}
                    </Typography>
                </Stack>

                <Typography variant="body2" color="text.secondary" mt={1}>
                    <strong>Start Date:</strong> {data.startDate}
                </Typography>
                <Typography variant="body2" mt={1}>
                    {data.description}
                </Typography>
            </CardContent>
        </Card>
    );
}
