import { Platform } from 'react-native';
import * as Audio from 'expo-av';
import * as MediaLibrary from 'expo-media-library';

export const requestPermissions = async () => {
  try {
    // Request audio recording permissions
    const { status: audioStatus } = await Audio.requestPermissionsAsync();
    
    if (audioStatus !== 'granted') {
      console.warn('Audio recording permission not granted');
      return false;
    }

    // Request media library permissions (for saving recordings)
    if (Platform.OS !== 'web') {
      const { status: mediaStatus } = await MediaLibrary.requestPermissionsAsync();
      
      if (mediaStatus !== 'granted') {
        console.warn('Media library permission not granted');
        // Continue anyway, we can still save to app directory
      }
    }

    return true;
  } catch (error) {
    console.error('Error requesting permissions:', error);
    return false;
  }
};

export const checkPermissions = async () => {
  try {
    const { status: audioStatus } = await Audio.getPermissionsAsync();
    return audioStatus === 'granted';
  } catch (error) {
    console.error('Error checking permissions:', error);
    return false;
  }
};

