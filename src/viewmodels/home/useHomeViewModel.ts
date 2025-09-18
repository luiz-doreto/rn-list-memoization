import { useMemo, useCallback, useState } from 'react';
import { useReadStore } from '@/store/useReadStore';
import { ItemType } from './types';

const ITEMS_PER_PAGE = 20;

const useHomeViewModel = () => {
  const { readList } = useReadStore();
  const [data, setData] = useState<ItemType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [onlyRead, setOnlyRead] = useState<boolean>(false);

  const filteredData = useMemo(() => {
    return onlyRead ? data.filter(item => item.read) : data;
  }, [data, onlyRead]);

  const fetchData = async () => {
    if (loading || data.length >= 99 || onlyRead) return;

    setLoading(true);

    try {
      const next = data.length;
      const newData = Array.from({ length: ITEMS_PER_PAGE }, (_, i) => {
        const nextItem = next + i + 1;
        return {
          id: nextItem,
          name: `Item ${nextItem}`,
          read: readList.includes(`Item ${nextItem}`),
        };
      });

      await new Promise<void>((resolve, reject) => {
        const timeout = setTimeout(() => {
          // Simulate error randomly
          if (Math.random() < 0.2) {
            reject(new Error('Random simulated error, please try again.'));
          } else {
            setData(prev => [...prev, ...newData]);
            resolve();
          }
        }, 1000);

        // optional cleanup
        return () => clearTimeout(timeout);
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  const refresh = () => {
    setError('');
    setData([]);
  };

  const handleItemPress = useCallback((item: ItemType) => {
    // Non-reactive access to the store
    const { removeReadItem, addReadItem } = useReadStore.getState();

    const updatedItem = { ...item };

    if (updatedItem.read) {
      removeReadItem(updatedItem.name);
    } else {
      addReadItem(updatedItem.name);
    }

    updatedItem.read = !updatedItem.read;

    setData(prev => prev.map(i => (i.id === updatedItem.id ? updatedItem : i)));
  }, []);

  return {
    data: filteredData,
    loading,
    error,
    onlyRead,
    setOnlyRead,
    fetchData,
    refresh,
    handleItemPress,
  };
};

export default useHomeViewModel;
