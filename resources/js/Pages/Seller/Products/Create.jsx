import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import SellerLayout from '@/Layouts/SellerLayout';
import CategorySelect from '@/Components/CategorySelect';
import Alert from '@/Components/Alert';

export default function CreateProduct({ auth, categories }) {
    const { data, setData, post, processing, errors } = useForm({
        category_id: '',
        name: '',
        description: '',
        price: '',
        stock: '',
        status: 'draft',
        images: [],
    });

    const [previewImages, setPreviewImages] = useState([]);
    const [alert, setAlert] = useState(null);

    const handleImageChange = (e) => {
        const newFiles = Array.from(e.target.files);
        const currentImages = data.images || [];
        
        // Validate file sizes (max 2MB per image)
        const maxSize = 2 * 1024 * 1024; // 2MB in bytes
        const oversizedFiles = newFiles.filter(file => file.size > maxSize);
        
        if (oversizedFiles.length > 0) {
            setAlert({
                type: 'error',
                message: `${oversizedFiles.length} image(s) exceed 2MB limit. Please use smaller images.`
            });
            e.target.value = '';
            return;
        }
        
        // Combine existing and new images, limit to 5 total
        const combinedImages = [...currentImages, ...newFiles].slice(0, 5);
        setData('images', combinedImages);

        // Generate previews for new files only
        const newPreviews = newFiles.map(file => URL.createObjectURL(file));
        const combinedPreviews = [...previewImages, ...newPreviews].slice(0, 5);
        setPreviewImages(combinedPreviews);
        
        // Reset file input
        e.target.value = '';
    };

    const removeImage = (index) => {
        const newImages = data.images.filter((_, i) => i !== index);
        const newPreviews = previewImages.filter((_, i) => i !== index);
        setData('images', newImages);
        setPreviewImages(newPreviews);
    };

    const submit = (e) => {
        e.preventDefault();
        
        post(route('seller.products.store'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setAlert({
                    type: 'success',
                    message: 'Product created successfully! 🎉'
                });
            },
            onError: () => {
                setAlert({
                    type: 'error',
                    message: 'Failed to create product. Please check the form.'
                });
            },
        });
    };

    return (
        <SellerLayout user={auth.user}>
            <Head title="Create Product" />

            {/* Alert Component */}
            {alert && (
                <Alert
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                />
            )}

            <div className="min-h-screen bg-white">
                <div className="mx-auto max-w-4xl px-4 py-12">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-medium text-gray-900">Create New Product</h1>
                        <p className="mt-1 text-sm text-gray-600">
                            Add a new product to your store inventory
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-8">
                        {/* Basic Information */}
                        <div className="border border-gray-200 p-6">
                            <h2 className="mb-4 text-base font-medium text-gray-900">Basic Information</h2>
                            
                            <div className="space-y-4">
                                {/* Product Name */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-900">
                                        Product Name
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none focus:ring-0"
                                        required
                                    />
                                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                                </div>

                                {/* Category */}
                                <CategorySelect
                                    categories={categories}
                                    value={data.category_id}
                                    onChange={(e) => setData('category_id', e.target.value)}
                                    error={errors.category_id}
                                    required
                                />

                                {/* Description */}
                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-900">
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        rows={4}
                                        className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none focus:ring-0"
                                        required
                                    />
                                    {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Pricing & Inventory */}
                        <div className="border border-gray-200 p-6">
                            <h2 className="mb-4 text-base font-medium text-gray-900">Pricing & Inventory</h2>
                            
                            <div className="grid gap-4 md:grid-cols-2">
                                {/* Price */}
                                <div>
                                    <label htmlFor="price" className="block text-sm font-medium text-gray-900">
                                        Price (₱)
                                    </label>
                                    <input
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none focus:ring-0"
                                        required
                                    />
                                    {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
                                </div>

                                {/* Stock */}
                                <div>
                                    <label htmlFor="stock" className="block text-sm font-medium text-gray-900">
                                        Stock Quantity
                                    </label>
                                    <input
                                        id="stock"
                                        type="number"
                                        min="0"
                                        value={data.stock}
                                        onChange={(e) => setData('stock', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none focus:ring-0"
                                        required
                                    />
                                    {errors.stock && <p className="mt-1 text-sm text-red-600">{errors.stock}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Product Images */}
                        <div className="border border-gray-200 p-6">
                            <h2 className="mb-4 text-base font-medium text-gray-900">Product Images</h2>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-900">
                                    Upload Images ({previewImages.length}/5)
                                </label>
                                <p className="mt-1 text-xs text-gray-500">
                                    Max 2MB per image. Supported formats: JPEG, PNG, JPG, WEBP
                                </p>
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    disabled={previewImages.length >= 5}
                                    className="mt-2 block w-full text-sm text-gray-600 file:mr-4 file:border-0 file:bg-gray-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                                />
                                {previewImages.length >= 5 && (
                                    <p className="mt-1 text-sm text-gray-600">
                                        Maximum of 5 images reached. Remove an image to add more.
                                    </p>
                                )}
                                
                                {/* General image errors */}
                                {errors.images && <p className="mt-1 text-sm text-red-600">{errors.images}</p>}
                                
                                {/* Individual image errors */}
                                {Object.keys(errors).filter(key => key.startsWith('images.')).map((key) => (
                                    <p key={key} className="mt-1 text-sm text-red-600">
                                        Image {parseInt(key.split('.')[1]) + 1}: {errors[key]}
                                    </p>
                                ))}
                                
                                {/* Image Previews */}
                                {previewImages.length > 0 && (
                                    <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
                                        {previewImages.map((preview, index) => (
                                            <div key={index} className="relative">
                                                <img
                                                    src={preview}
                                                    alt={`Preview ${index + 1}`}
                                                    className="h-32 w-full border border-gray-200 object-cover"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(index)}
                                                    className="absolute right-1 top-1 bg-red-600 px-2 py-1 text-xs text-white hover:bg-red-700"
                                                >
                                                    Remove
                                                </button>
                                                {index === 0 && (
                                                    <span className="absolute left-1 top-1 bg-gray-900 px-2 py-1 text-xs text-white">
                                                        Primary
                                                    </span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Status */}
                        <div className="border border-gray-200 p-6">
                            <h2 className="mb-4 text-base font-medium text-gray-900">Publication Status</h2>
                            
                            <div className="space-y-2">
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        value="draft"
                                        checked={data.status === 'draft'}
                                        onChange={(e) => setData('status', e.target.value)}
                                        className="h-4 w-4 border-gray-300 text-gray-900 focus:ring-0"
                                    />
                                    <span className="ml-2 text-sm text-gray-900">Draft - Save without publishing</span>
                                </label>
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        value="active"
                                        checked={data.status === 'active'}
                                        onChange={(e) => setData('status', e.target.value)}
                                        className="h-4 w-4 border-gray-300 text-gray-900 focus:ring-0"
                                    />
                                    <span className="ml-2 text-sm text-gray-900">Active - Publish immediately</span>
                                </label>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                            <a
                                href={route('seller.products.index')}
                                className="text-sm text-gray-600 hover:text-gray-900"
                            >
                                Cancel
                            </a>
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-gray-900 px-6 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                            >
                                {processing ? 'Creating...' : 'Create Product'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </SellerLayout>
    );
}
