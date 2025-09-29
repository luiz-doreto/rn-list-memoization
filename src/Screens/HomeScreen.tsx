import { useCallback, memo } from 'react';
import {
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  View,
  Switch,
  Button,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ListItem from '@/components/ListItem';
import useHomeViewModel from '@/viewmodels/home/useHomeViewModel';
import { ItemType } from '@/viewmodels/home/types';

const Home = () => {
  const {
    data,
    loading,
    error,
    onlyRead,
    setOnlyRead,
    fetchData,
    handleItemPress,
    refresh,
  } = useHomeViewModel();

  const renderItem = useCallback(
    ({ item }: { item: ItemType }) => (
      <ListItem item={item} onPress={handleItemPress} />
    ),
    [handleItemPress]
  );

  const keyExtractor = useCallback((item: ItemType) => item.id.toString(), []);

  if (error) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Text>{error}</Text>
        <Button title="Try again" onPress={refresh} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView>
      <View style={styles.header}>
        <Text>Item List</Text>
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Only Read</Text>
          <Switch value={onlyRead} onValueChange={setOnlyRead} />
        </View>
      </View>
      {data && (
        <FlatList
          data={data}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={styles.container}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          onEndReached={fetchData}
          onEndReachedThreshold={0.1}
          ListFooterComponent={loading ? <ActivityIndicator /> : null}
          onRefresh={refresh}
          refreshing={loading}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  container: {
    padding: 12,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchLabel: {
    marginRight: 8,
  },
  errorContainer: {
    padding: 12,
    alignItems: 'center',
  },
});

export default memo(Home);
