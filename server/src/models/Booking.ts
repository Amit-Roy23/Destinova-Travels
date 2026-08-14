import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
  packageId: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  numberOfTravelers: number;
  travelDate: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: Date;
}

const BookingSchema: Schema = new Schema(
  {
    packageId: { type: Schema.Types.ObjectId, ref: 'Package', required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    numberOfTravelers: { type: Number, required: true, default: 1 },
    travelDate: { type: String, required: true },
    message: { type: String },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

export const Booking = mongoose.model<IBooking>('Booking', BookingSchema);
