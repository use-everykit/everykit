import { Platform } from 'react-native';

/** Whether the app runs on a watch with Wear OS. */
const isWatch: boolean = Platform.OS === 'android' && Platform.constants.uiMode === 'watch';

export { isWatch };
