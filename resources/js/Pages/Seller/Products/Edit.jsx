import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import SellerLayout from '@/Layouts/SellerLayout';
import CategorySelect from '@/Components/CategorySelect';
import Alert from '@/Components/Alert';

export default function EditProduct({ auth, product, categories }) {
    const { data, setData, post, processing, errors } = useForm({
        category_id: product.category_id || '',
        name: product.name || '',
        description: product.description || '',
        price: product.price || '',
        stock: product.stock || '',
        status: product.status || 'draft',
        images: [],
        deleted_images: [],
        _method: 'PUT',
    });

    const [previewImages, setPreviewImages] = useState(
        product.images?.map(img => `/storage/${img.image_path}`) || []
    );
    const [alert, setAlert] = useState(null);
    const [existingImages, setExistingImages] = useState(product.images || []);

    const handleImageChange = (e) => {
        const newFiles = Array.from(e.target.files);
        const maxSize = 2 * 1024 * 1024;
        const oversizedFiles = newFiles.filter(file => file.size > maxSize);

        if (oversizedFiles.length > 0) {
            setAlert({
                type: 'error',
                message: `${oversizedFiles.length} image(s) exceed 2MB limit. Please use smaller images.`
            });
            e.target.value = '';
            return;
        }

        const currentImages = data.images || [];
        const totalImages = existingImages.length + currentImages.length + newFiles.length;

        if (totalImages > 5) {
            setAlert({
                type: 'error',
                message: `You can only have 5 images total. You currently have ${existingImages.length + currentImages.length}.`
            });
            e.target.value = '';
            return;
        }

        const combinedImages = [...currentImages, ...newFiles];
        setData('images', combinedImages);

        const newPreviews = newFiles.map(file => URL.createObjectURL(file));
        const combinedPreviews = [...previewImages, ...newPreviews];
        setPreviewImages(combinedPreviews);

        e.target.value = '';
    };

    const removeNewImage = (index) => {
        const adjustedIndex = index - existingImages.length;
        const newImages = data.images.filter((_, i) => i !== adjustedIndex);
        const newPreviews = previewImages.filter((_, i) => i !== index);
        setData('images', newImages);
        setPreviewImages(newPreviews);
    };

    const removeExistingImage = (imageId) => {
        const imageIndex = existingImages.findIndex(img => img.id === imageId);
        
        setExistingImages(existingImages.filter(img => img.id !== imageId));
        setPreviewImages(previewImages.filter((_, i) => i !== imageIndex));
        
        const currentDeleted = data.deleted_images || [];
        setData('deleted_images', [...currentDeleted, imageId]);
    };

    const submit = (e) => {
        e.preventDefault();
        
        post(route('seller.products.update', product.id), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setAlert({
                    type: 'success',
                    message: 'Product updated successfully! ✅'
                });
            },
            onError: () => {
                setAlert({
                    type: 'error',
                    message: 'Failed to update product. Please check the form.'
                });
            },
        });
    };

    const totalImages = existingImages.length + (data.images?.length || 0);

    return (
        <SellerLayout user={auth.user}>
            <Head title="Edit Product" />

            {alert && (
                <Alert
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                />
            )}

            <div className="min-h-screen bg-white">
                <div className="mx-auto max-w-3xl px-6 py-12">
                    <div className="border-b border-gray-100 pb-8">
                        <h1 className="text-3xl font-medium text-gray-900">Edit Product</h1>
                        <p className="mt-2 text-sm text-gray-600">Update your product information</p>
                    </div>

                    <form onSubmit={submit} className="mt-8 space-y-8">
                        <div className="space-y-6">
                            <CategorySelect
                                categories={categories}
                                value={data.category_id}
                                onChange={(e) => setData('category_id', e.target.value)}
                                error={errors.category_id}
                                required
                            />

                            <div>
                                <label className="block text-sm font-medium text-gray-900">
                                    Product Name <span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="mt-2 block w-full border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-gray-400 focus:outline-none"
                                    required
                                />
                                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-900">
                                    Description <span className="text-red-600">*</span>
                                </label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={4}
                                    className="mt-2 block w-full border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-gray-400 focus:outline-none"
                                    required
                                />
                                {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-900">
                                        Price (₱) <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        className="mt-2 block w-full border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-gray-400 focus:outline-none"
                                        required
                                    />
                                    {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-900">
                                        Stock <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        value={data.stock}
                                        onChange={(e) => setData('stock', e.target.value)}
                                        className="mt-2 block w-full border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-gray-400 focus:outline-none"
                                        required
                                    />
                                    {errors.stock && <p className="mt-1 text-sm text-red-600">{errors.stock}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-900">
                                    Status <span className="text-red-600">*</span>
                                </label>
                                <select
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    className="mt-2 block w-full border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-gray-400 focus:outline-none"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                                {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-900">
                                    Product Images ({totalImages}/5)
                                </label>
                                <p className="mt-1 text-xs text-gray-500">
                                    Max 2MB per image. Supported formats: JPEG, PNG, JPG, WEBP
                                </p>

                                {previewImages.length > 0 && (
                                    <div className="mt-4 grid grid-cols-5 gap-4">
                                        {previewImages.map((preview, index) => (
                                            <div key={index} className="relative">
                                                <img
                                                    src={preview}
                                                    alt={`Preview ${index + 1}`}
                                                    className="h-24 w-full border border-gray-200 object-cover"
                                                />
                                                {index === 0 && (
                                                    <span className="absolute left-0 top-0 bg-gray-900 px-2 py-1 text-xs text-white">
                                                        Primary
                                                    </span>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        if (index < existingImages.length) {
                                                            removeExistingImage(existingImages[index].id);
                                                        } else {
                                                            removeNewImage(index);
                                                        }
                                                    }}
                                                    className="absolute right-0 top-0 bg-red-600 p-1 text-xs text-white hover:bg-red-700"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {totalImages < 5 && (
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="mt-4 block w-full text-sm text-gray-600 file:mr-4 file:border-0 file:bg-gray-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-gray-800"
                                    />
                                )}
                                {totalImages >= 5 && (
                                    <p className="mt-2 text-sm text-gray-500">
                                        Maximum of 5 images reached. Remove an image to add more.
                                    </p>
                                )}

                                {Object.keys(errors).filter(key => key.startsWith('images.')).map((key) => (
                                    <p key={key} className="mt-1 text-sm text-red-600">
                                        Image {parseInt(key.split('.')[1]) + 1}: {errors[key]}
                                    </p>
                                ))}
                                {errors.images && !Object.keys(errors).some(key => key.startsWith('images.')) && (
                                    <p className="mt-1 text-sm text-red-600">{errors.images}</p>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-100 pt-8">
                            <a
                                href={route('seller.products.index')}
                                className="text-sm text-gray-600 hover:text-gray-900"
                            >
                                Cancel
                            </a>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 disabled:opacity-50 transition-colors"
                            >
                                {processing ? 'Updating...' : 'Update Product'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </SellerLayout>
    );
}
