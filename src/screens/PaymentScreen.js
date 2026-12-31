import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';
import { useApp } from '../context/AppContext';

export default function PaymentScreen({ navigation }) {
  const { state, dispatch } = useApp();
  const [selectedPlan, setSelectedPlan] = useState('monthly'); // monthly, yearly1
  const [loading, setLoading] = useState(false);

  const plans = [
    { id: 'monthly', name: 'Standart Paket', price: '₺299 / Ay', desc: '10 Personel, Sınırsız Stok' },
    { id: 'yearly1', name: 'Pro Yıllık', price: '₺2.499 / Yıl', desc: 'Sınırsız Personel, PDF Raporlama, %30 İndirim' },
  ];

  const today = new Date().toISOString().split('T')[0];
  const company = state.companies.find(c => c.id === state.currentUser?.companyId);
  const isLocked = company && company.planExpiry < today;

  const handlePayment = () => {
    setLoading(true);
    const companyId = company?.id || state.currentUser?.companyId;

    dispatch({ type: 'CREATE_PAYMENT_REQUEST', payload: { companyId, plan: selectedPlan, method: 'bank' } });
    setLoading(false);
    Alert.alert(
      'Bildirim Alındı',
      'Havale/EFT bildiriminiz yöneticiye iletildi. Ödeme kontrol edildikten sonra aboneliğiniz onaylanacaktır.',
      [{ text: 'Tamam', onPress: () => { if (!isLocked && navigation?.canGoBack()) navigation.goBack(); } }]
    );
  };

  if (Platform.OS === 'ios') {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }}>
        <View style={styles.header}>
          {!isLocked ? (
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color={COLORS.textMain} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => dispatch({ type: 'LOGOUT' })}>
              <Ionicons name="log-out-outline" size={24} color={COLORS.rose} />
            </TouchableOpacity>
          )}
          <Text style={styles.title}>{isLocked ? 'Abonelik Süresi Doldu' : 'Abonelik Durumu'}</Text>
        </View>

        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Mevcut Planınız</Text>
          <View style={styles.bankInfo}>
            <Text style={styles.bankTitle}>
              {company?.plan === 'yearly1' ? 'Pro Yıllık' : 'Standart Plan'}
            </Text>
            <Text style={styles.bankLabel}>
              Şirket: <Text style={styles.bankVal}>{company?.name || '-'}</Text>
            </Text>
            <Text style={styles.bankLabel}>
              Bitiş Tarihi: <Text style={styles.bankVal}>{company?.planExpiry || '-'}</Text>
            </Text>
            <Text style={styles.bankNote}>
              Bu iOS sürümünde uygulama içi satın alma (In-App Purchase) aktif değildir. Hesap veya abonelik desteği için uygulama içindeki Destek ekranından bize ulaşabilirsiniz.
            </Text>
          </View>

          {!isLocked && (
            <TouchableOpacity
              style={[styles.payBtn, { marginTop: 20 }]}
              onPress={() => navigation.navigate('Support')}
            >
              <Text style={styles.payBtnText}>Destek Ekibine Ulaş</Text>
            </TouchableOpacity>
          )}
          <View style={{ height: 50 }} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={styles.header}>
        {!isLocked ? (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={COLORS.textMain} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => dispatch({ type: 'LOGOUT' })}>
            <Ionicons name="log-out-outline" size={24} color={COLORS.rose} />
          </TouchableOpacity>
        )}
        <Text style={styles.title}>{isLocked ? 'Abonelik Süresi Doldu' : 'Abonelik Yenileme'}</Text>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Paket Seçimi</Text>
        {plans.map(p => (
          <TouchableOpacity key={p.id} style={[styles.planCard, selectedPlan === p.id && styles.planCardActive]} onPress={() => setSelectedPlan(p.id)}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.planName, selectedPlan === p.id && { color: '#fff' }]}>{p.name}</Text>
              <Text style={[styles.planDesc, selectedPlan === p.id && { color: 'rgba(255,255,255,0.7)' }]}>{p.desc}</Text>
            </View>
            <Text style={[styles.planPrice, selectedPlan === p.id && { color: '#fff' }]}>{p.price}</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.sectionTitle}>Ödeme Yöntemi: Havale / EFT</Text>
        <View style={styles.bankInfo}>
          <Text style={styles.bankTitle}>Banka Hesap Bilgileri</Text>
          <Text style={styles.bankLabel}>Banka: <Text style={styles.bankVal}>{state.systemSettings.bankName}</Text></Text>
          <Text style={styles.bankLabel}>Alıcı: <Text style={styles.bankVal}>{state.systemSettings.bankAccountHolder}</Text></Text>
          <Text style={styles.bankLabel}>IBAN: <Text style={styles.bankVal}>{state.systemSettings.bankIban}</Text></Text>
          <Text style={styles.bankNote}>* Lütfen açıklama kısmına şirket adınızı yazınız. Ödemenizi yaptıktan sonra aşağıdaki bildirim butonuna basınız.</Text>
        </View>

        <TouchableOpacity style={[styles.payBtn, loading && { opacity: 0.7 }]} onPress={handlePayment} disabled={loading}>
          <Text style={styles.payBtnText}>
            {loading ? 'Gönderiliyor...' : 'Havale / EFT Bildirimi Yap'}
          </Text>
        </TouchableOpacity>
        <View style={{ height: 50 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { padding: 20, flexDirection: 'row', alignItems: 'center', gap: 15 },
  title: { fontSize: 20, fontWeight: '800', color: COLORS.textMain },
  container: { paddingHorizontal: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textMain, marginTop: 20, marginBottom: 15 },
  planCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, padding: 20, borderRadius: 18, marginBottom: 12, borderWidth: 1, borderColor: COLORS.border },
  planCardActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  planName: { fontSize: 16, fontWeight: '700', color: COLORS.textMain },
  planDesc: { fontSize: 12, color: COLORS.textMuted, marginTop: 4 },
  planPrice: { fontSize: 16, fontWeight: '800', color: COLORS.primary },
  methodRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  methodBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: 12, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border },
  methodBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  methodText: { fontSize: 14, fontWeight: '600', color: COLORS.textMuted },
  ccForm: { gap: 12 },
  input: { backgroundColor: COLORS.surface, borderRadius: 12, padding: 14, color: COLORS.textMain, borderWidth: 1, borderColor: COLORS.border },
  bankInfo: { backgroundColor: COLORS.surface, padding: 20, borderRadius: 18, borderWidth: 1, borderColor: COLORS.primary },
  bankTitle: { fontSize: 15, fontWeight: '700', color: COLORS.textMain, marginBottom: 12 },
  bankLabel: { fontSize: 13, color: COLORS.textMuted, marginBottom: 6 },
  bankVal: { color: COLORS.textMain, fontWeight: '600' },
  bankNote: { fontSize: 12, color: COLORS.amber, marginTop: 15, fontStyle: 'italic' },
  payBtn: { backgroundColor: COLORS.primary, borderRadius: 16, padding: 18, alignItems: 'center', marginTop: 30, elevation: 4 },
  payBtnText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});
