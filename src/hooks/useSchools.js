/**
 * useSchools
 *
 * Manages the user's Buddhist school preferences and home region, both
 * persisted to AsyncStorage. Also drives the onboarding gate.
 *
 * Schools: array — a user can follow multiple traditions simultaneously.
 * Region: string — a user has one primary home region (tibet, bhutan, nepal, ladakh, other).
 */
import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY    = 'mani.selectedSchools';
const REGION_KEY     = 'mani.selectedRegion';
const ONBOARDED_KEY  = 'mani.hasOnboarded';
const BIRTH_YEAR_KEY = 'mani.birthYear';
const BIRTH_GENDER_KEY = 'mani.birthGender';

export function useSchools() {
  const [schools, setSchoolsState] = useState(['all']);
  const [region, setRegionState] = useState('all');
  const [birthYear, setBirthYearState] = useState(null);
  const [birthGender, setBirthGenderState] = useState('male');
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [savedSchools, savedRegion, onboarded, savedBirthYear, savedBirthGender] =
          await Promise.all([
            AsyncStorage.getItem(STORAGE_KEY),
            AsyncStorage.getItem(REGION_KEY),
            AsyncStorage.getItem(ONBOARDED_KEY),
            AsyncStorage.getItem(BIRTH_YEAR_KEY),
            AsyncStorage.getItem(BIRTH_GENDER_KEY),
          ]);
        if (savedSchools) setSchoolsState(JSON.parse(savedSchools));
        if (savedRegion)  setRegionState(savedRegion);
        if (savedBirthYear) setBirthYearState(parseInt(savedBirthYear, 10));
        if (savedBirthGender) setBirthGenderState(savedBirthGender);
        setHasOnboarded(onboarded === 'true');
      } catch (e) {
        // fall back to defaults on storage error
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const saveSchools = useCallback(async (newSchools) => {
    setSchoolsState(newSchools);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSchools));
  }, []);

  const saveRegion = useCallback(async (newRegion) => {
    setRegionState(newRegion);
    await AsyncStorage.setItem(REGION_KEY, newRegion);
  }, []);

  const saveBirthYear = useCallback(async (year, gender = 'male') => {
    setBirthYearState(year);
    setBirthGenderState(gender);
    if (year) {
      await AsyncStorage.setItem(BIRTH_YEAR_KEY, String(year));
    } else {
      await AsyncStorage.removeItem(BIRTH_YEAR_KEY);
    }
    await AsyncStorage.setItem(BIRTH_GENDER_KEY, gender);
  }, []);

  // Called at the end of onboarding — saves both preferences and marks
  // onboarding complete, which causes AppNavigator to switch to the main app.
  const completeOnboarding = useCallback(async (selectedSchools, selectedRegion = 'all') => {
    await saveSchools(selectedSchools);
    await saveRegion(selectedRegion);
    await AsyncStorage.setItem(ONBOARDED_KEY, 'true');
    setHasOnboarded(true);
  }, [saveSchools, saveRegion]);

  return {
    schools,
    setSchools: saveSchools,
    region,
    setRegion: saveRegion,
    birthYear,
    birthGender,
    setBirthYear: saveBirthYear,
    hasOnboarded,
    completeOnboarding,
    loading,
  };
}
