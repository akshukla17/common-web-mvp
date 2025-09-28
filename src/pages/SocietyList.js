// src/pages/SocietyList.js
import React, { useEffect, useState } from 'react';
import { Grid, CircularProgress, Container, Typography, Button, Box } from '@mui/material';
import SocietyCard from '../components/society/SocietyCard';
import { getDocs, collection } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useNavigate } from 'react-router-dom';

import '../styles/SocietyList.css';

const SocietyList = () => {
    const [societies, setSocieties] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchSocieties() {
            try {
                console.log('Fetching societies from Firebase...');
                const societyRef = collection(db, 'societies');
                const snapshot = await getDocs(societyRef);
                const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setSocieties(list);
                console.log(`Fetched ${list.length} societies.`);
            } catch (error) {
                console.error('Error fetching societies:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchSocieties();
    }, []);

    if (loading) {
        return (
            <Container className="loadingContainer">
                <CircularProgress />
            </Container>
        );
    }

    const handleAddSociety = () => {
        console.log('Navigating to Add Society page...');
        navigate('/add-society');
    };

    return (
        <Container className="societyList-container">
            <Box className="addSocietyButton-container">
                <Button variant="contained" onClick={handleAddSociety}>
                    Add Society
                </Button>
            </Box>

            {societies.length === 0 ? (
                <Box className="messageBox">
                    <Typography variant="h6" color="textSecondary">
                        Society enrollment is in progress
                    </Typography>
                </Box>
            ) : (
                <Grid container spacing={2} justifyContent="center">
                    {societies.map((society) => (
                        <Grid key={society.id} item className="grid-item">
                            <SocietyCard society={society} />
                        </Grid>
                    ))}
                </Grid>
            )}
        </Container>
    )
};

export default SocietyList;
