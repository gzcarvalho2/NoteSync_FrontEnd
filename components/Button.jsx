// components/Button.jsx
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/theme';

export const Button = ({ title, onPress, variant = 'primary', style }) => {
  const buttonStyle = variant === 'primary' ? styles.primaryButton : styles.secondaryButton;
  const textStyle = variant === 'primary' ? styles.primaryText : styles.secondaryText;

  return (
    <TouchableOpacity style={[styles.buttonBase, buttonStyle, style]} onPress={onPress}>
      <Text style={[styles.textBase, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonBase: {
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  textBase: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  // ... (resto dos estilos é idêntico)
  primaryButton: {
    backgroundColor: COLORS.accentBlue,
  },
  primaryText: {
    color: COLORS.textWhite,
  },
  secondaryButton: {
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
  },
  secondaryText: {
    color: COLORS.textPrimary,
  },
});