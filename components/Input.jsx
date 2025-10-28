// components/Input.jsx
import { StyleSheet, TextInput } from 'react-native';
import { COLORS } from '../constants/theme';

export const Input = (props) => {
  return (
    <TextInput
      style={[styles.input, props.style]}
      placeholder={props.placeholder}
      placeholderTextColor={COLORS.textSecondary}
      value={props.value}
      onChangeText={props.onChangeText}
      secureTextEntry={props.secureTextEntry}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.bgSecondary,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
    width: '100%',
    color: COLORS.textPrimary,
  },
});