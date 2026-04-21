import React, { useState, useEffect, useMemo, useRef } from "react";
import { View, Text, SafeAreaView, StyleSheet, TouchableOpacity, ScrollView, Alert, TextInput } from "react-native";
import { MaterialIcons } from '@expo/vector-icons';

const HomeScreen = () => {
    const [isCheckedIn, setIsCheckedIn] = useState(false);
    const [currentTime, setCurrentTime] = useState('Memuat jam...');
    const [note, setNote] = useState('');
    const noteInputRef = useRef(null);

    const attendanceStats = useMemo(() => {
        return { totalPresent: 12, totalAbsent: 2 };
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString('id-ID'));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleCheckIn = () => {
        if (isCheckedIn) return Alert.alert("Perhatian", "Anda sudah Check In.");
        if (note.trim() === '') {
            Alert.alert("Peringatan", "Catatan kehadiran wajib diisi!");
            noteInputRef.current.focus();
            return;
        }
        setIsCheckedIn(true);
        Alert.alert("Sukses", `Berhasil Check In pada pukul ${currentTime}`);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.headerRow}>
                    <Text style={styles.title}>Attendance App</Text>
                    <Text style={styles.clockText}>{currentTime}</Text>
                </View>

                {/* Student Card */}
                <View style={styles.card}>
                    <View style={styles.icon}>
                        <MaterialIcons name="person" size={40} color="#555" />
                    </View>
                    <View>
                        <Text style={styles.name}>Zaky Auliya Nugroho</Text>
                        <Text>NIM : 0920240029</Text>
                        <Text>Class : TRPL-2B</Text>
                    </View>
                </View>

                {/* Today's Class */}
                <View style={styles.classCard}>
                    <Text style={styles.subtitle}>Today's Class</Text>
                    <Text style={{ fontWeight: 'bold' }}>Mobile Programming</Text>
                    <Text>08:00 - 10:00</Text>
                    <Text>Lab 3</Text>

                    {!isCheckedIn && (
                        <TextInput
                            ref={noteInputRef}
                            style={styles.inputCatatan}
                            placeholder="Tulis catatan (cth: Hadir lab)"
                            value={note}
                            onChangeText={setNote}
                        />
                    )}

                    <TouchableOpacity
                        style={[styles.button, isCheckedIn ? styles.buttonDisabled : styles.buttonActive]}
                        onPress={handleCheckIn}
                        disabled={isCheckedIn}
                    >
                        <Text style={styles.buttonText}>
                            {isCheckedIn ? "CHECKED IN" : "CHECK IN"}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Statistics */}
                <View style={styles.statsCard}>
                    <View style={styles.statBox}>
                        <Text style={[styles.statNumber, { color: 'green' }]}>{attendanceStats.totalPresent}</Text>
                        <Text style={styles.statLabel}>Total Present</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={[styles.statNumber, { color: 'red' }]}>{attendanceStats.totalAbsent}</Text>
                        <Text style={styles.statLabel}>Total Absent</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    content: { padding: 20 },
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    title: { fontSize: 20, fontWeight: 'bold', color: '#0056A0' },
    clockText: { fontSize: 14, color: '#0056A0' },
    card: { flexDirection: 'row', backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 20, alignItems: 'center', elevation: 2 },
    icon: { marginRight: 15 },
    name: { fontSize: 16, fontWeight: 'bold' },
    classCard: { backgroundColor: 'white', padding: 15, borderRadius: 10, elevation: 2, marginBottom: 20 },
    subtitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
    inputCatatan: { borderWidth: 1, borderColor: '#ddd', borderRadius: 5, padding: 10, marginTop: 15, marginBottom: 10 },
    button: { padding: 12, borderRadius: 5, alignItems: 'center', marginTop: 10 },
    buttonActive: { backgroundColor: '#3b82f6' },
    buttonDisabled: { backgroundColor: '#ccc' },
    buttonText: { color: 'white', fontWeight: 'bold' },
    statsCard: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: 'white', padding: 15, borderRadius: 10, elevation: 2 },
    statBox: { alignItems: 'center' },
    statNumber: { fontSize: 24, fontWeight: 'bold' },
    statLabel: { fontSize: 12, color: 'gray' }
});

export default HomeScreen;