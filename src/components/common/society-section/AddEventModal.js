import React, { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Stack,
    Typography,
} from "@mui/material";
import { uploadBytes, getDownloadURL, ref } from "firebase/storage";
import { addDoc, collection } from "firebase/firestore";
import { db, storage } from "../../../config/firebase"; // ✅ Make sure storage is exported
import "./AddEventModal.css";

export default function AddEventModal({ onClose }) {
    const [formData, setFormData] = useState({
        title: "",
        startDate: "",
        description: "",
        imgFile: null,
    });

    const [previewUrl, setPreviewUrl] = useState("");

    const handleChange = (key, value) => {
        setFormData({ ...formData, [key]: value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0] || null;
        setFormData({ ...formData, imgFile: file });

        if (file) {
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        } else {
            setPreviewUrl("");
        }
    };

    const handleSubmit = async () => {
        try {
            let imgUrl = "";

            // ✅ If there's a file, upload to Firebase Storage
            if (formData.imgFile) {
                const fileRef = ref(
                    storage,
                    `society-events/${Date.now()}_${formData.imgFile.name}`
                );
                await uploadBytes(fileRef, formData.imgFile);
                imgUrl = await getDownloadURL(fileRef);
            }

            // ✅ Store event in Firestore
            await addDoc(collection(db, "events"), {
                title: formData.title,
                startDate: formData.startDate,
                description: formData.description,
                img: imgUrl,
                createdAt: new Date(),
            });

            onClose(); // ✅ Close modal
        } catch (err) {
            console.error("Error adding event:", err);
        }
    };

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth="sm" className="add-event-modal">
            <DialogTitle>Add New Event</DialogTitle>
            <DialogContent>
                <Stack spacing={2} mt={1}>
                    <TextField
                        label="Event Title"
                        value={formData.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                        fullWidth
                    />

                    <TextField
                        label="Start Date"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        value={formData.startDate}
                        onChange={(e) => handleChange("startDate", e.target.value)}
                        fullWidth
                    />

                    <TextField
                        label="Description"
                        multiline
                        rows={3}
                        value={formData.description}
                        onChange={(e) => handleChange("description", e.target.value)}
                        fullWidth
                    />

                    {/* ✅ Image Upload + Preview */}
                    <Button variant="outlined" component="label" className="add-event-upload-btn">
                        Upload Image (optional)
                        <input
                            hidden
                            accept="image/*"
                            type="file"
                            onChange={handleFileChange}
                        />
                    </Button>

                    {previewUrl && (
                        <div className="image-preview-wrapper">
                            <img src={previewUrl} alt="Preview" className="image-preview" />
                            <Typography variant="caption">Preview</Typography>
                        </div>
                    )}
                </Stack>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose} className="add-event-cancel-btn">
                    Cancel
                </Button>
                <Button onClick={handleSubmit} className="add-event-save-btn" variant="contained">
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
}
