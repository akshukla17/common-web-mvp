// src/pages/AddSociety.js
import React, { useState } from 'react';
import {
    TextField,
    Button,
    Typography,
    Container,
    Box
} from '@mui/material';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useNavigate } from 'react-router-dom';

import '../styles/AddSociety.css';

/**
 * AddSociety component provides a form for the app_owner to add a new society.
 * On submit, the society details are saved to Firebase Firestore.
 * Supports image file upload with preview.
 */
const AddSociety = () => {
    const [formData, setFormData] = useState({
        name: '',
        owner: '',
        location: '',
        email: '',
        mobile: '',
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Handle input changes for text fields
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle image file selection and preview generation
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            setImageFile(null);
            setImagePreview('');
        }
    };

    // Basic validation for required fields
    const validateForm = () => {
        if (
            !formData.name ||
            !formData.owner ||
            !formData.location ||
            !formData.email ||
            !formData.mobile
        ) {
            setError('Please fill in all required fields.');
            return false;
        }
        setError('');
        return true;
    };

    // On form submit, upload image if any, then save society data to Firestore
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setSubmitting(true);

        try {
            let imageUrl = '';
            // Upload image to Firebase Storage if file selected (optional)
            if (imageFile) {
                console.log('Uploading image to Firebase Storage...');
                // Implement actual upload logic here and get URL
                // Placeholder: imageUrl = await uploadImageToFirebase(imageFile);
                imageUrl = imagePreview; // temporary preview as URL
            }

            const societyData = { ...formData, image: imageUrl };

            console.log('Adding society to Firebase...', societyData);
            const societyRef = collection(db, 'societies');
            await addDoc(societyRef, societyData);
            console.log('Society added successfully:', formData.name);
            navigate('/society-list'); // Redirect after success
        } catch (err) {
            console.error('Error adding society:', err);
            setError('Failed to add society. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Container className="addSociety-container">
            <Typography variant="h5" gutterBottom>
                Add New Society
            </Typography>
            <form className="addSociety-form" onSubmit={handleSubmit}>
                <TextField
                    label="Society Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    fullWidth
                />
                <TextField
                    label="Society Owner"
                    name="owner"
                    value={formData.owner}
                    onChange={handleChange}
                    required
                    fullWidth
                />
                <TextField
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    fullWidth
                />
                <TextField
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    fullWidth
                />
                <TextField
                    label="Mobile"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    fullWidth
                />
                <Button variant="outlined" component="label">
                    Upload Image (optional)
                    <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={handleImageChange}
                    />
                </Button>
                {imagePreview && (
                    <Box mt={2} mb={2}>
                        <img
                            src={imagePreview}
                            alt="Society Preview"
                            style={{ maxWidth: '100%', height: 'auto', borderRadius: 8 }}
                        />
                    </Box>
                )}
                {error && (
                    <Typography color="error" variant="body2" gutterBottom>
                        {error}
                    </Typography>
                )}
                <Button
                    type="submit"
                    variant="contained"
                    disabled={submitting}
                    className="addSociety-submitButton"
                >
                    {submitting ? 'Adding...' : 'Add Society'}
                </Button>
            </form>
        </Container>
    );
};

export default AddSociety;
