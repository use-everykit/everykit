import { Platform } from 'react-native';

const isAppleTv: boolean = Platform.isTV && Platform.OS === 'ios';

export { isAppleTv };
