import { ItemType } from '@/viewmodels/home/types';

export interface ListItemProps {
  item: ItemType;
  onPress: (item: ItemType) => void;
}
