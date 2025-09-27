import mongoose from "mongoose";

const medicalRecordsSchema = new mongoose.Schema({
    patientName: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Patient"
    },
    doctorName: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor"
    }
}, {timestamps: true})

export const MedicalRecord = mongoose.model('MedicalRecord', medicalRecordsSchema)