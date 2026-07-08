import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    location: { type: String, required: true, trim: true },
    bedrooms: { type: Number, default: 0 },
    bathrooms: { type: Number, default: 0 },
    areaSqft: { type: Number, default: 0 },
    propertyType: { type: String, default: 'HOUSE' },
    status: { type: String, enum: ['AVAILABLE', 'PENDING', 'SOLD', 'RENTED'], default: 'AVAILABLE' },
    featured: { type: Boolean, default: false },
    images: [{ type: String }],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Property = mongoose.model('Property', propertySchema);
export default Property;
