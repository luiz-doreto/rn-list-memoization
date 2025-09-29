# React Native List Memoization Demo

This project demonstrates optimal list rendering performance in React Native by implementing proper memoization techniques. It showcases how to efficiently handle large lists while minimizing unnecessary re-renders.

<p align="center">
  <img width="30%" height="auto" alt="Image" src="https://github.com/user-attachments/assets/84d56c1c-0640-4ced-90ec-b306485f4e0e" />
  <img width="30%" height="auto" alt="Image" src="https://github.com/user-attachments/assets/0d7491fd-9f88-4918-9dab-406b7a142d8e" />
  <img width="30%" height="auto" alt="Image" src="https://github.com/user-attachments/assets/b715e47b-5d23-4a5d-a267-cb253529d0a2" />
</p>



## Project Overview

This application demonstrates:

1. **Efficient List Rendering** - Only re-renders list items that actually change
2. **State Management with Zustand** - Using a lightweight yet powerful state management solution
3. **Persistent Storage** - Saving read status across app restarts
4. **Infinite Scroll** - Loading more items as the user scrolls down
5. **Pull-to-Refresh** - Allowing users to refresh the list with a pull gesture

## List Memoization Implementation

The project implements several key memoization techniques:

- **Component Memoization** - Using React's `memo` to prevent unnecessary re-renders
- **Callback Memoization** - Using `useCallback` for event handlers
- **Derived State Memoization** - Using `useMemo` for filtered data

### Key Implementation Details

```tsx
// ListItem component is memoized
export default memo(ListItem);

// Callbacks are memoized to maintain referential equality
const handleItemPress = useCallback((item: ItemType) => {
  // Implementation
}, []);

// Derived state is memoized to prevent recalculation
const filteredData = useMemo(() => {
  return onlyRead ? data.filter(item => item.read) : data;
}, [data, onlyRead]);

// Concatenate new items to existing ones when "fetching more"
setData(prevData => [...prevData, ...newItems]);
```

## Zustand State Management

This project uses [Zustand](https://github.com/pmndrs/zustand) for state management, which offers several advantages:

- **Lightweight** - Minimal boilerplate compared to Redux
- **Simple API** - Intuitive hooks-based API
- **Persistence** - Built-in persistence middleware


## Installation and Usage

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm start
   ```
4. Use the Expo Go app or an emulator to run the application

## Project Structure

```
rn-list-memoization/
├── src/
│   ├── components/
│   │   └── ListItem/         # Memoized list item component
│   ├── Screens/
│   │   └── HomeScreen.tsx    # Main screen with FlatList
│   ├── store/
│   │   └── useReadStore.ts   # Zustand store with persistence
│   └── viewmodels/
│       └── home/             # ViewModel with business logic
├── App.tsx                   # Root component
└── package.json              # Dependencies
```

## Advanced List Features

### Infinite Scroll

The application implements infinite scroll functionality using React Native's FlatList:

```tsx
<FlatList
  data={data}
  renderItem={renderItem}
  onEndReached={fetchData}
  onEndReachedThreshold={0.1}
  ListFooterComponent={loading ? <ActivityIndicator /> : null}
/>
```

Key implementation details:
- `onEndReached` - Triggers data fetching when user scrolls near the end
- `onEndReachedThreshold` - Controls how far from the end to trigger loading (0.1 = 10% from end)
- `ListFooterComponent` - Shows loading indicator during data fetch

### Pull-to-Refresh

The application supports pull-to-refresh for a better user experience:

```tsx
<FlatList
  onRefresh={refresh}
  refreshing={loading}
  // other props
/>
```

Key implementation details:
- `onRefresh` - Function called when user pulls down to refresh
- `refreshing` - Boolean to control the refresh indicator state
- Resets data and error states when refreshing

## Performance Benefits

- **Reduced Render Operations** - Only changed items re-render
- **Smooth Scrolling** - Even with large lists
- **Optimized Memory Usage** - Prevents unnecessary component instances

## Key Takeaways

1. Always memoize list items with `memo()`
2. Use `useCallback` for event handlers passed to list items
3. Implement proper key extraction with `useCallback`
4. Use `useMemo` for derived data that filters or transforms the list
5. Consider using Zustand for simple yet powerful state management with persistence