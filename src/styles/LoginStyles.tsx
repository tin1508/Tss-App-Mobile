import { StyleSheet } from "react-native";

export const loginStyles = StyleSheet.create({
  heroContainer: {
    height: 240,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  heroBadgeText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1B5E20',
    marginTop: 8,
    letterSpacing: 1.5,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#388E3C',
    marginTop: 4,
  },
  sheetContainer: {
    flex: 1,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -28, // Overlaps hero section to create bottom-sheet card effect
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 36,
  },
  handleBar: {
    width: 44,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    textAlign: 'center',
    fontSize: 22,
    lineHeight: 30,
    marginBottom: 16,
  },
  errorText: {
    textAlign: 'center',
    marginBottom: 12,
  },
  form: {
    gap: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    borderRadius: 999, // Pill style from theme
    borderWidth: 1,
    paddingHorizontal: 18,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#9E9E9E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
  },
  socialButton: {
    flex: 1,
    height: 48,
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  socialButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    rowGap: 4,
  },
});