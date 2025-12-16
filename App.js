import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import VoiceNotesList from './src/components/VoiceNotesList';
import RecordingScreen from './src/components/RecordingScreen';
import SettingsScreen from './src/components/SettingsScreen';
import FeedbackScreen from './src/components/FeedbackScreen';
import { loadVoiceNotes, saveVoiceNotes } from './src/utils/storage';
import { requestPermissions } from './src/utils/permissions';

export default function App() {
  const [voiceNotes, setVoiceNotes] = useState([]);
  const [currentScreen, setCurrentScreen] = useState('list'); // 'list', 'recording', 'settings', 'feedback'
  const [settings, setSettings] = useState({
    recordingQuality: 'high',
    playbackSpeed: 1.0,
  });

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    // Request permissions on app start
    await requestPermissions();
    // Load existing voice notes
    const notes = await loadVoiceNotes();
    setVoiceNotes(notes);
  };

  const handleSaveRecording = async (recording) => {
    const newNotes = [...voiceNotes, recording];
    setVoiceNotes(newNotes);
    await saveVoiceNotes(newNotes);
    setCurrentScreen('list');
  };

  const handleDeleteNote = async (id) => {
    const newNotes = voiceNotes.filter(note => note.id !== id);
    setVoiceNotes(newNotes);
    await saveVoiceNotes(newNotes);
  };

  const handleUpdateSettings = async (newSettings) => {
    setSettings(newSettings);
    // Save settings to storage if needed
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'recording':
        return (
          <RecordingScreen
            onSave={handleSaveRecording}
            onCancel={() => setCurrentScreen('list')}
            settings={settings}
          />
        );
      case 'settings':
        return (
          <SettingsScreen
            settings={settings}
            onUpdate={handleUpdateSettings}
            onBack={() => setCurrentScreen('list')}
          />
        );
      case 'feedback':
        return (
          <FeedbackScreen
            onBack={() => setCurrentScreen('list')}
          />
        );
      default:
        return (
          <VoiceNotesList
            voiceNotes={voiceNotes}
            onDelete={handleDeleteNote}
            onNewRecording={() => setCurrentScreen('recording')}
            onSettings={() => setCurrentScreen('settings')}
            onFeedback={() => setCurrentScreen('feedback')}
            playbackSpeed={settings.playbackSpeed}
          />
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {renderScreen()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

