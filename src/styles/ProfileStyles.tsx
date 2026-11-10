import { StyleSheet } from 'react-native';

export const profileStyles = StyleSheet.create({
  // page: padding around everything and the space between the boxes
  content: { paddingHorizontal: 20, paddingTop: 64, paddingBottom: 120, gap: 16 },

  // ----- information card (avatar left, info right) -----
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    borderColor: '#ffff'
  },
  avatar: { width: 76, height: 76, borderRadius: 38, borderWidth: 2 },
  infoText: { flex: 1, gap: 4 },
  userName: { fontSize: 20, fontWeight: '800' },
  userEmail: { fontSize: 13 },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    marginTop: 2,
  },
  badgeText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
  editButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 8,
  },
  editButtonText: { fontSize: 13, fontWeight: '600' },

  // ----- cards -----
  card: { borderRadius: 24, borderWidth: 1, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 4 },
  cardTitle: { fontSize: 16, fontWeight: '800', marginBottom: 4 },

  // ----- rows -----
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flexShrink: 1 },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rowTitle: { fontSize: 15, fontWeight: '600' },
  rowValue: { fontSize: 13 },
  iconCircle: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },

  // ----- log out -----
  logoutButton: {
    alignSelf: 'center',
    width: '70%',
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },
  logoutText: { fontSize: 16, fontWeight: '700' },
});