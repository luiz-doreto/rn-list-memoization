import { memo, useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { ListItemProps } from './types';

const ListItem = ({ item, onPress }: ListItemProps) => {
  console.log('rendering', item.name);

  const itemStyle = useMemo(() => {
    return item.read ? styles.selectedItemContainer : styles.itemContainer;
  }, [item.read]);

  return (
    <TouchableOpacity
      style={itemStyle}
      key={item.id}
      onPress={() => onPress(item)}
    >
      <Text>
        {item.name}
        {item.read ? ' (read)' : ''}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    padding: 10,
    height: 80,
    backgroundColor: '#ccc',
    marginBottom: 12,
    borderRadius: 8,
  },
  selectedItemContainer: {
    padding: 10,
    height: 80,
    backgroundColor: '#ccc',
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'green',
  },
});

export default memo(ListItem);
