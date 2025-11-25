import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f7f7f7',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  itemText: {
    fontSize: 16,
    marginBottom: 4,
  },
  button: {
    backgroundColor: '#4a90e2',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  clearButton: {
    backgroundColor: '#d9534f',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  clearButtonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
 
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
},
  modalBox: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 5,
},
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
},
  modalSubtitle: {
    fontSize: 15,
    color: '#555',
    marginBottom: 20,
},
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
},
  modalCancel: {
    paddingHorizontal: 15,
    paddingVertical: 10,
},
  modalCancelText: {
    color: '#555',
    fontSize: 16,
    fontWeight: '600',
},
  modalConfirm: {
    backgroundColor: '#d9534f',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 6,
},
  modalConfirmText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
},
});
