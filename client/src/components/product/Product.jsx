import React, { useEffect, useState } from 'react';
import { GetProduct } from '../function/Product';
import { useNavigate } from 'react-router-dom';

export const Product = () => {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await GetProduct();
                setProducts(res);
            } catch (error) {
                console.error('Failed to fetch products:', error);
            }
        };
        fetchProducts();
    }, []);

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleProductClick = (productId) => {
        navigate(`/product/${productId}`);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    return (
        <div className='pt-20 px-4 md:px-8 lg:px-12 xl:px-16 pb-12 #f5f5f5'>
            <div className='max-w-6xl mx-auto'>
                {/* Search bar */}
                <div className='mb-8'>
                    <input 
                        type="text" 
                        placeholder="Search products..." 
                        value={searchTerm} 
                        onChange={handleSearchChange} 
                        className="px-6 py-3 border border-gray-300 rounded-lg w-full max-w-2xl mx-auto block shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all"
                    />
                </div>

                {/* Results count */}
                {searchTerm && (
                    <p className="mb-6 text-gray-600 text-center md:text-left">
                        {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found for "{searchTerm}"
                    </p>
                )}

                {/* Products grid */}
                {filteredProducts.length > 0 ? (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {filteredProducts.map((product) => {
                            const imagePath = `/${product.image}`;

                            return (
                                <div 
                                    key={product._id} 
                                    className='bg-white rounded-sm overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col h-full'
                                >
                                    <div className='h-48 overflow-hidden'>
                                        <img 
                                            src={imagePath} 
                                            alt={product.title} 
                                            className='w-full h-full object-cover transition-transform duration-500 hover:scale-105' 
                                        />
                                    </div>
                                    <div className='p-5 flex flex-col flex-grow'>
                                        <div className='flex justify-between items-start mb-2'>
                                            <h2 className='text-lg font-semibold text-gray-800 line-clamp-1'>
                                                {product.title}
                                            </h2>
                                            <span className='text-lg font-medium text-purple-700 whitespace-nowrap ml-2'>
                                                $ {product.price}
                                            </span>
                                        </div>
                                        <p className='text-sm text-gray-500 mb-4'>Category: {product.category}</p>
                                        <div className='mt-auto text-end'>
                                            <span 
                                                className='text-purple-600 hover:text-purple-800 cursor-pointer font-medium transition-colors duration-200'
                                                onClick={() => handleProductClick(product._id)}
                                            >
                                                Read more →
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className='text-center py-12'>
                        <p className='text-gray-500 text-xl'>
                            {searchTerm ? 'No products match your search' : 'No products available'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};