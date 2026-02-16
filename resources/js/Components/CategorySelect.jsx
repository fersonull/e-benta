import { Link } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';

export default function CategorySelect({ categories, value, onChange, error, required = false }) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef(null);

    // Get selected category name
    const getSelectedName = () => {
        for (const category of categories) {
            if (category.id === parseInt(value)) return category.name;
            if (category.children) {
                const child = category.children.find(c => c.id === parseInt(value));
                if (child) return child.name;
            }
        }
        return 'Select a category';
    };

    // Flatten categories for search
    const getAllCategories = () => {
        const result = [];
        categories.forEach(category => {
            result.push({ ...category, isParent: true });
            if (category.children) {
                category.children.forEach(child => {
                    result.push({ ...child, parentName: category.name, isParent: false });
                });
            }
        });
        return result;
    };

    // Filter categories by search
    const filteredCategories = searchTerm
        ? getAllCategories().filter(cat =>
            cat.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
        : getAllCategories();

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (categoryId) => {
        onChange({ target: { value: categoryId.toString() } });
        setIsOpen(false);
        setSearchTerm('');
    };

    return (
        <div ref={dropdownRef}>
            <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-gray-900">
                    Category {required && <span className="text-red-600">*</span>}
                </label>
                <Link
                    href={route('seller.categories.index')}
                    className="text-xs text-gray-600 hover:text-gray-900"
                >
                    Manage Categories
                </Link>
            </div>

            {categories.length === 0 ? (
                <div className="border border-gray-300 bg-gray-50 px-3 py-8 text-center">
                    <p className="text-sm text-gray-600">
                        No categories found. Please create categories first.
                    </p>
                    <Link
                        href={route('seller.categories.index')}
                        className="mt-2 inline-block text-sm text-gray-900 underline hover:no-underline"
                    >
                        Create Category
                    </Link>
                </div>
            ) : (
                <div className="relative">
                    {/* Selected Value Display */}
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="relative w-full border border-gray-300 bg-white px-3 py-2 text-left text-sm focus:border-gray-900 focus:outline-none"
                    >
                        <span className={value ? 'text-gray-900' : 'text-gray-500'}>
                            {getSelectedName()}
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                            <svg
                                className={`h-4 w-4 text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </span>
                    </button>

                    {/* Dropdown Menu */}
                    {isOpen && (
                        <div className="absolute z-10 mt-1 w-full border border-gray-300 bg-white shadow-lg">
                            {/* Search Input */}
                            <div className="border-b border-gray-200 p-2">
                                <input
                                    type="text"
                                    placeholder="Search categories..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full border border-gray-300 px-3 py-1.5 text-sm focus:border-gray-900 focus:outline-none focus:ring-0"
                                    onClick={(e) => e.stopPropagation()}
                                />
                            </div>

                            {/* Categories List */}
                            <div className="max-h-60 overflow-auto">
                                {filteredCategories.length === 0 ? (
                                    <div className="px-3 py-4 text-center text-sm text-gray-600">
                                        No categories found
                                    </div>
                                ) : (
                                    filteredCategories.map((category) => (
                                        <button
                                            key={category.id}
                                            type="button"
                                            onClick={() => handleSelect(category.id)}
                                            className={`w-full border-b border-gray-100 px-3 py-2 text-left text-sm transition-colors hover:bg-gray-50 ${
                                                parseInt(value) === category.id ? 'bg-gray-100' : ''
                                            } ${!category.isParent ? 'pl-6' : ''}`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="text-gray-900">
                                                    {!category.isParent && '→ '}
                                                    {category.name}
                                                </span>
                                                {parseInt(value) === category.id && (
                                                    <svg className="h-4 w-4 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                )}
                                            </div>
                                            {!category.isParent && category.parentName && (
                                                <span className="text-xs text-gray-500">in {category.parentName}</span>
                                            )}
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}
