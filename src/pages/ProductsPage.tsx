import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, Filter, Plus, Package, Star, Download } from 'lucide-react';
import { fetchProducts } from '@/lib/slices/productsSlice';
import { AppDispatch, RootState } from '@/lib/store';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import styles from './ProductsPage.module.css';

export default function ProductsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, total } = useSelector((state: RootState) => state.products);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    dispatch(fetchProducts({ search: searchTerm }));
  }, [dispatch, searchTerm]);

  const categories = ['All', 'Software', 'Creative Content', 'Educational', 'Templates', 'Other'];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className={styles.products}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Products</h1>
          <p className={styles.subtitle}>Manage digital products in your marketplace</p>
        </div>
        <Button>
          <Plus size={16} />
          Add Product
        </Button>
      </div>
      
      <div className={styles.filters}>
        <div className={styles.searchWrapper}>
          <Search className={styles.searchIcon} size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleSearch}
            className={styles.searchInput}
          />
        </div>
        
        <div className={styles.categoryFilter}>
          <Filter size={16} />
          <select 
            value={selectedCategory}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCategory(e.target.value)}
            className={styles.select}
          >
            {categories.map(category => (
              <option key={category} value={category === 'All' ? '' : category.toLowerCase()}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <Card>
        <div className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>All Products ({total})</h3>
        </div>
        
        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Loading products...</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Seller</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Downloads</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className={styles.productInfo}>
                      <div className={styles.productImage}>
                        {product.image_url ? (
                          <img 
                            src={product.image_url} 
                            alt={product.title}
                            className={styles.productThumbnail}
                          />
                        ) : (
                          <Package size={16} />
                        )}
                      </div>
                      <div>
                        <p className={styles.productName}>{product.title}</p>
                        <p className={styles.productDescription}>
                          {product.description.length > 60 
                            ? product.description.substring(0, 60) + '...'
                            : product.description
                          }
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={styles.category}>{product.category}</span>
                  </TableCell>
                  <TableCell>
                    <span className={styles.price}>{formatPrice(product.price)}</span>
                  </TableCell>
                  <TableCell>
                    <span className={styles.seller}>{product.seller_name}</span>
                  </TableCell>
                  <TableCell>
                    <div className={styles.rating}>
                      <Star size={14} className={styles.starIcon} />
                      <span>{product.rating}</span>
                      <span className={styles.reviewCount}>({product.reviews_count})</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={styles.downloads}>
                      <Download size={14} />
                      {product.downloads_count.toLocaleString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`${styles.status} ${product.is_active ? styles.statusActive : styles.statusInactive}`}>
                      {product.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={styles.date}>{formatDate(product.created_at)}</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
}