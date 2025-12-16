import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen({ settings, onUpdate, onBack }) {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleUpdate = (key, value) => {
    const newSettings = { ...localSettings, [key]: value };
    setLocalSettings(newSettings);
    onUpdate(newSettings);
  };

  const playbackSpeedOptions = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Recording Quality */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recording Quality</Text>
          <View style={styles.options}>
            {['Low', 'Medium', 'High'].map((quality) => (
              <TouchableOpacity
                key={quality}
                style={[
                  styles.option,
                  localSettings.recordingQuality.toLowerCase() === quality.toLowerCase() &&
                    styles.optionSelected,
                ]}
                onPress={() => handleUpdate('recordingQuality', quality.toLowerCase())}
              >
                <Text
                  style={[
                    styles.optionText,
                    localSettings.recordingQuality.toLowerCase() === quality.toLowerCase() &&
                      styles.optionTextSelected,
                  ]}
                >
                  {quality}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Playback Speed */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Default Playback Speed</Text>
          <View style={styles.options}>
            {playbackSpeedOptions.map((speed) => (
              <TouchableOpacity
                key={speed}
                style={[
                  styles.option,
                  localSettings.playbackSpeed === speed && styles.optionSelected,
                ]}
                onPress={() => handleUpdate('playbackSpeed', speed)}
              >
                <Text
                  style={[
                    styles.optionText,
                    localSettings.playbackSpeed === speed && styles.optionTextSelected,
                  ]}
                >
                  {speed}x
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Info Section */}
        <View style={styles.section}>
          <View style={styles.infoItem}>
            <Ionicons name="information-circle-outline" size={20} color="#666" />
            <Text style={styles.infoText}>
              Changes to settings will apply to new recordings and playback.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  placeholder: {
    width: 34,
  },
  content: {
    flex: 1,
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  option: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    backgroundColor: '#E3F2FD',
    borderColor: '#007AFF',
  },
  optionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  optionTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
});

