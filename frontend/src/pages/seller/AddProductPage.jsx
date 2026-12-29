import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, PlusCircle, X, Video } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BIHAR_DISTRICTS, PRODUCT_CATEGORIES, UNITS } from '../../utils/constants';

const PRESET_IMAGES = [
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1546445317-29f4545e9d53?auto=format&fit=crop&w=900&q=80',
];

export default function AddProductPage() {
  const { currentUser, addProduct, addToast } = useApp();
  const navigate = useNavigate();

  const [category, setCategory] = useState(PRODUCT_CATEGORIES[0].name);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [availableQuantity, setAvailableQuantity] = useState('');
  const [unit, setUnit] = useState('Quintal');
  const [price, setPrice] = useState('');
  const [district, setDistrict] = useState(currentUser?.district || 'Begusarai');
  const [pickupLocation, setPickupLocation] = useState(currentUser?.village || '');
  const [deliveryAvailable, setDeliveryAvailable] = useState('Yes');
  const [availabilityDate, setAvailabilityDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [videoUrl, setVideoUrl] = useState('');
  const [images, setImages] = useState([PRESET_IMAGES[0]]);

  // Livestock fields
  const [animalType, setAnimalType] = useState('Cow');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Female');
  const [healthDetails, setHealthDetails] = useState('');

  const isLivestock = category === 'Livestock';

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev, reader.result]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price || !availableQuantity) {
      addToast('Please fill all required fields.', 'error');
      return;
    }

    addProduct({
      name: name.trim(),
      category,
      type: isLivestock ? 'livestock' : 'fodder',
      description: description.trim(),
      availableQuantity: Number(availableQuantity),
      unit: isLivestock ? 'Head' : unit,
      price: Number(price),
      district,
      pickupLocation: pickupLocation.trim() || `${district} Mandi`,
      deliveryAvailable: deliveryAvailable === 'Yes',
      availabilityDate,
      videoUrl: videoUrl.trim() || undefined,
      images: images.length ? images : [PRESET_IMAGES[0]],
      livestockDetails: isLivestock
        ? { animalType, breed, age, gender, healthDetails }
        : undefined,
    });

    navigate('/seller/listings');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">
          Add New Product Listing
        </h2>
        <p className="text-sm text-[#5C6B5E]">
          Publish fodder, agricultural residue, or verified livestock to GAU Marketplace.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="gau-card p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Product Category *
            </label>
            <select
              value={category}
              onChange={(e) => {
                const val = e.target.value;
                setCategory(val);
                if (val === 'Livestock') setUnit('Head');
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            >
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                isLivestock
                  ? 'e.g. Pure Sahiwal Dairy Cow'
                  : 'e.g. Fresh Golden Wheat Bhusa'
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>
        </div>

        {/* Livestock Conditional Fields */}
        {isLivestock && (
          <div className="p-4 rounded-xl bg-[#FAF8F4] border border-emerald-200 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
              Livestock Breed &amp; Health Details
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#133C24] mb-1">
                  Animal Type *
                </label>
                <select
                  value={animalType}
                  onChange={(e) => setAnimalType(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm bg-white"
                >
                  <option value="Cow">Cow</option>
                  <option value="Buffalo">Buffalo</option>
                  <option value="Goat">Goat</option>
                  <option value="Bull / Calf">Bull / Calf</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#133C24] mb-1">
                  Breed *
                </label>
                <input
                  type="text"
                  required={isLivestock}
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  placeholder="e.g. Sahiwal, Murrah, Gir"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#133C24] mb-1">
                  Age *
                </label>
                <input
                  type="text"
                  required={isLivestock}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 4 Years"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#133C24] mb-1">
                  Gender *
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm bg-white"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#133C24] mb-1">
                Health &amp; Vaccination Details *
              </label>
              <input
                type="text"
                required={isLivestock}
                value={healthDetails}
                onChange={(e) => setHealthDetails(e.target.value)}
                placeholder="e.g. FMD vaccinated, 15L/day milk yield"
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-1">
            Description *
          </label>
          <textarea
            rows={3}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe quality, moisture level, harvesting or feeding suitability..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Available Quantity *
            </label>
            <input
              type="number"
              min={1}
              required
              value={availableQuantity}
              onChange={(e) => setAvailableQuantity(e.target.value)}
              placeholder="e.g. 150"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Unit *
            </label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
            >
              {UNITS.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Price (₹ per {unit}) *
            </label>
            <input
              type="number"
              min={1}
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 800"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              District *
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
            >
              {BIHAR_DISTRICTS.map((d) => (
                <option key={d.name} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Pickup Location / Village *
            </label>
            <input
              type="text"
              required
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              placeholder="e.g. Barauni Dairy Belt, Begusarai"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Delivery Available
            </label>
            <select
              value={deliveryAvailable}
              onChange={(e) => setDeliveryAvailable(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
            >
              <option value="Yes">Yes</option>
              <option value="No">No (Farm Pickup Only)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Availability Date *
            </label>
            <input
              type="date"
              required
              value={availabilityDate}
              onChange={(e) => setAvailabilityDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
            />
          </div>
        </div>

        {/* Images Upload + Preview */}
        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-2">
            Product Photographs (Upload or use sample)
          </label>
          <div className="flex flex-wrap items-center gap-3">
            {images.map((img, idx) => (
              <div key={idx} className="relative w-20 h-20 rounded-xl overflow-hidden border border-stone-200">
                <img src={img} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}

            <label className="w-20 h-20 rounded-xl border-2 border-dashed border-stone-300 hover:border-[#2E7D32] flex flex-col items-center justify-center text-xs text-[#5C6B5E] cursor-pointer">
              <Upload className="w-5 h-5 mb-1 text-[#2E7D32]" />
              <span>Upload</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-1">
            Product Video URL (Optional)
          </label>
          <div className="relative">
            <Video className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://youtube.com/..."
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-stone-300 text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-bold transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          Publish Listing
        </button>
      </form>
    </div>
  );
}
