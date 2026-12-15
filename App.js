import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Daftar konversi. Mirip list of dict di Python.
// Untuk menambah konversi baru, cukup tambah satu baris di sini.
const KONVERSI = [
  { id: 'km-mil', label: 'Km ke Mil', satuanAsal: 'km', satuanHasil: 'mil', hitung: (x) => x * 0.621371, hitungTerbalik: (x) => x / 0.621371 },
  { id: 'kg-lb', label: 'Kg ke Pon', satuanAsal: 'kg', satuanHasil: 'lb', hitung: (x) => x * 2.20462, hitungTerbalik: (x) => x / 2.20462 },
  { id: 'c-f', label: '°C ke °F', satuanAsal: '°C', satuanHasil: '°F', hitung: (x) => (x * 9) / 5 + 32, hitungTerbalik: (x) => ((x - 32) * 5) / 9 },
  { id: 'm-ft', label: 'Meter ke Kaki', satuanAsal: 'm', satuanHasil: 'ft', hitung: (x) => x * 3.28084, hitungTerbalik: (x) => x / 3.28084 },
  { id: 'l-gal', label: 'Liter ke Galon', satuanAsal: 'L', satuanHasil: 'gal', hitung: (x) => x * 0.264172, hitungTerbalik: (x) => x / 0.264172 },
];

// Komponen = fungsi yang mengembalikan tampilan (JSX).
export default function App() {
  // useState: variabel yang kalau berubah, layar otomatis digambar ulang.
  // [nilai, fungsiUbahNilai] = useState(nilaiAwal)
  const [angka, setAngka] = useState('');
  const [pilihan, setPilihan] = useState(KONVERSI[0]);
  const [arahTerbalik, setArahTerbalik] = useState(false);

  // Ubah teks input menjadi angka. Koma (format Indonesia) diganti titik.
  const teksAngka = angka.trim().replace(',', '.');
  const angkaValid = /^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(teksAngka);
  const nilai = angkaValid ? parseFloat(teksAngka) : NaN;
  const tampilkanPeringatan = angka.trim() !== '' && !angkaValid;
  const satuanAsal = arahTerbalik ? pilihan.satuanHasil : pilihan.satuanAsal;
  const satuanHasil = arahTerbalik ? pilihan.satuanAsal : pilihan.satuanHasil;
  const hitung = arahTerbalik ? pilihan.hitungTerbalik : pilihan.hitung;
  const hasil = isNaN(nilai) ? '' : hitung(nilai).toFixed(2);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.judul}>Konverter Satuan</Text>

      {/* Tombol pilihan konversi */}
      <View style={styles.baris}>
        {KONVERSI.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.tombol, pilihan.id === item.id && styles.tombolAktif]}
            onPress={() => {
              setPilihan(item);
              setArahTerbalik(false);
            }}
          >
            <Text style={[styles.teksTombol, pilihan.id === item.id && styles.teksTombolAktif]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.tombolTukar}
        onPress={() => setArahTerbalik((sebelumnya) => !sebelumnya)}
      >
        <Text style={styles.teksTombolTukar}>⇄ Tukar arah</Text>
      </TouchableOpacity>

      {/* Input angka */}
      <Text style={styles.label}>Masukkan angka ({satuanAsal})</Text>
      <TextInput
        style={styles.input}
        value={angka}
        onChangeText={setAngka}
        keyboardType="numeric"
        placeholder="Contoh: 10"
      />
      {tampilkanPeringatan && (
        <Text style={styles.peringatan}>⚠️ Masukkan angka yang valid</Text>
      )}

      {/* Hasil */}
      <View style={styles.kotakHasil}>
        <Text style={styles.label}>Hasil</Text>
        <Text style={styles.hasil}>
          {hasil === '' ? '-' : `${hasil} ${satuanHasil}`}
        </Text>
      </View>

      <TouchableOpacity style={styles.tombolReset} onPress={() => setAngka('')}>
        <Text style={styles.teksReset}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );
}

// StyleSheet = pengganti CSS. Penataan memakai flexbox.
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EAF4FF', padding: 24, paddingTop: 72 },
  judul: { fontSize: 28, fontWeight: '700', marginBottom: 24, color: '#0D47A1' },
  baris: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  tombol: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, backgroundColor: '#BBDEFB' },
  tombolAktif: { backgroundColor: '#1976D2' },
  teksTombol: { color: '#0D47A1', fontWeight: '600' },
  teksTombolAktif: { color: '#FFFFFF' },
  tombolTukar: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#90CAF9',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 18,
  },
  teksTombolTukar: { color: '#1565C0', fontWeight: '700' },
  label: { fontSize: 14, color: '#52606D', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#90CAF9',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    padding: 14,
    fontSize: 20,
    marginBottom: 24,
  },
  peringatan: { color: '#B42318', fontWeight: '600', marginTop: -16, marginBottom: 16 },
  kotakHasil: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 18, marginBottom: 24 },
  hasil: { fontSize: 32, fontWeight: '700', color: '#0D47A1' },
  tombolReset: { alignSelf: 'flex-start', padding: 10 },
  teksReset: { color: '#1565C0', fontWeight: '600' },
});
