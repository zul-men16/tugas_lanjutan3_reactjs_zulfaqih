import { useCallback, useEffect, useMemo, useState } from 'react';
import { extractApiError } from '../api/services';

/**
 * Custom hook untuk mengelola Read, Search, Pagination, Loading, dan Error
 * secara seragam pada halaman data Admin (Genre, Author, dll).
 */
export default function useAdminResource({ fetcher, filterFn, pageSize = 6 }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetcher();
      const list = Array.isArray(response?.data) ? response.data : [];
      setItems(list);
    } catch (err) {
      const parsed = extractApiError(err, 'Gagal mengambil data dari server.');
      setError(parsed.message);
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return items;
    return items.filter((item) => filterFn(item, query));
  }, [items, searchQuery, filterFn]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredItems.slice(start, start + pageSize);
  }, [filteredItems, safePage, pageSize]);

  const prependItem = useCallback((newItem) => {
    if (!newItem) return;
    setItems((prev) => [newItem, ...prev]);
    setCurrentPage(1);
  }, []);

  const updateItem = useCallback((updatedItem) => {
    if (!updatedItem?.id) return;
    setItems((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)),
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    items,
    filteredItems,
    paginatedItems,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    currentPage: safePage,
    setCurrentPage,
    pageSize,
    reload: loadItems,
    prependItem,
    updateItem,
    removeItem,
  };
}
