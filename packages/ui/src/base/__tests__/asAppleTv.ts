import { Platform } from 'react-native';

// Import it before the parts, which look at the platform while they load.
jest.spyOn(Platform, 'isTV', 'get').mockReturnValue(true);
