import mongoose, { Schema, Document } from 'mongoose';

export interface ItineraryItem {
  day: number;
  title: string;
  description: string;
}

export interface IPackage extends Document {
  title: string;
  slug: string;
  destination: string;
  category: 'domestic' | 'international';
  description: string;
  itinerary: ItineraryItem[];
  inclusions: string[];
  exclusions: string[];
  price: number;
  discountPrice?: number;
  duration: {
    days: number;
    nights: number;
  };
  images: string[];
  featured: boolean;
  rating: number;
  createdAt: Date;
}

const PackageSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    destination: { type: String, required: true },
    category: { type: String, enum: ['domestic', 'international'], required: true },
    description: { type: String, required: true },
    itinerary: [
      {
        day: { type: Number, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
      },
    ],
    inclusions: [{ type: String }],
    exclusions: [{ type: String }],
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    duration: {
      days: { type: Number, required: true },
      nights: { type: Number, required: true },
    },
    images: [{ type: String }],
    featured: { type: Boolean, default: false },
    rating: { type: Number, default: 4.8 },
  },
  { timestamps: true }
);

export const Package = mongoose.model<IPackage>('Package', PackageSchema);
