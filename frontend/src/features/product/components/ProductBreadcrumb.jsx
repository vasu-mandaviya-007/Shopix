import React from 'react';
import { Link } from 'react-router-dom';
import { FaAngleRight } from 'react-icons/fa';
import { FiHome } from 'react-icons/fi';

const ProductBreadcrumb = ({ product }) => (

    <nav className="hidden sm:flex items-center gap-1.5 text-xs mb-5 sm:mb-7 text-nowrap overflow-x-auto">

        <Link
            to="/"
            className="flex items-center gap-1 text-slate-500 hover:text-primary-600 font-medium transition-colors"
        >
            <FiHome className="mb-0.5" />
            Home
        </Link>

        {product.category_path.map((cat) => (
            <div className="flex items-center gap-1.5" key={cat.uid}>
                <FaAngleRight className="text-slate-300 w-2.5 h-2.5" />
                <Link
                    to={`/products/${cat.slug}`}
                    className="text-slate-500 hover:text-primary-600 font-medium transition-colors"
                >
                    {cat.name}
                </Link>
            </div>
        ))}

        {product.product.brand && (
            <div className="flex items-center gap-1.5 text-slate-500">
                <FaAngleRight className="text-slate-300 w-2.5 h-2.5" />
                <p className="font-medium">{product.product.brand}</p>
            </div>
        )}

        <div className="flex items-center gap-1.5 text-slate-400">
            <FaAngleRight className="text-slate-300 w-2.5 h-2.5" />
            <p className="font-medium truncate max-w-[16rem]">{product.product.title}</p>
        </div>
    </nav>
);

export default ProductBreadcrumb;