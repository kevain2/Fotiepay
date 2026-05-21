import { Text, View, StyleSheet, ScrollView, TouchableOpacity  , Alert} from 'react-native';
export default function Index() {
    const handleAchat = async (montant: number) => {
        try {
            const response = await fetch('http://192.168.178.21:3000/paiement', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ montant: montant })
            });
            const data = await response.json();
            Alert.alert('✅ Paiement sécurisé !', 'Argent bloqué chez Fotiepay');
        } catch (error) {
            Alert.alert('❌ Erreur', 'Problème de connexion');
        }
    };
    return (
        <ScrollView style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.logo}>FOTIE PAY</Text>
                <Text style={styles.tagline}>Buy. Sell. Trust. 🌍</Text>
                <Text style={styles.subtitle}>Afrique ↔️ Europe</Text>
            </View>

            {/* Afrique vers Europe */}
            <Text style={styles.sectionTitle}>🌍 Afrique → Europe</Text>

            <TouchableOpacity style={styles.card}>
                <Text style={styles.emoji}>🌿</Text>
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>Huile de Karité Bio</Text>
                    <Text style={styles.cardPays}>🇸🇳 Sénégal → 🇪🇺 Europe</Text>
                    <Text style={styles.cardPrice}>25€</Text>
                    <Text style={styles.certBadge}>✅ Certifié FOTIE PAY</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
                <Text style={styles.emoji}>👗</Text>
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>Robe Wax Africaine</Text>
                    <Text style={styles.cardPays}>🇨🇮 Côte d'Ivoire → 🇪🇺 Europe</Text>
                    <Text style={styles.cardPrice}>45€</Text>
                    <Text style={styles.certBadge}>✅ Certifié FOTIE PAY</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
                <Text style={styles.emoji}>💍</Text>
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>Bijoux Artisanaux</Text>
                    <Text style={styles.cardPays}>🇬🇭 Ghana → 🇪🇺 Europe</Text>
                    <Text style={styles.cardPrice}>35€</Text>
                    <Text style={styles.certBadge}>✅ Certifié FOTIE PAY</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
                <Text style={styles.emoji}>🎨</Text>
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>Artisanat Local</Text>
                    <Text style={styles.cardPays}>🇨🇲 Cameroun → 🇪🇺 Europe</Text>
                    <Text style={styles.cardPrice}>60€</Text>
                    <Text style={styles.certBadge}>✅ Certifié FOTIE PAY</Text>
                </View>
            </TouchableOpacity>

            {/* Europe vers Afrique */}
            <Text style={styles.sectionTitle}>🇪🇺 Europe → Afrique</Text>

            <TouchableOpacity style={styles.card}>
                <Text style={styles.emoji}>📱</Text>
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>iPhone 13 128Go</Text>
                    <Text style={styles.cardPays}>🇫🇷 France → 🌍 Afrique</Text>
                    <Text style={styles.cardPrice}>380€</Text>
                    <Text style={styles.certBadge}>✅ Certifié FOTIE PAY</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
                <Text style={styles.emoji}>👟</Text>
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>Nike Air Max 95</Text>
                    <Text style={styles.cardPays}>🇩 Allemagne → 🌍 Afrique</Text>
                    <Text style={styles.cardPrice}>45€</Text>
                    <Text style={styles.certBadge}>✅ Certifié FOTIE PAY</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
                <Text style={styles.emoji}>💄</Text>
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>Cosmétiques L'Oréal</Text>
                    <Text style={styles.cardPays}>🇫🇷 France → 🌍 Afrique</Text>
                    <Text style={styles.cardPrice}>30€</Text>
                    <Text style={styles.certBadge}>✅ Certifié FOTIE PAY</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
                <Text style={styles.emoji}>👜</Text>
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>Sac Louis Vuitton</Text>
                    <Text style={styles.cardPays}>🇮🇹 Italie → 🌍 Afrique</Text>
                    <Text style={styles.cardPrice}>320€</Text>
                    <Text style={styles.certBadge}>✅ Certifié FOTIE PAY</Text>
                </View>
            </TouchableOpacity>


            {/* Bouton acheter */}
            <TouchableOpacity
                style={styles.buyBtn}
                onPress={() => handleAchat(380)}
            >
                <Text style={styles.buyBtnText}>
                    🔒 Acheter en sécurité
                </Text>
            </TouchableOpacity>
            <Text style={styles.footer}>Par Kevain Fotie · Berlin 🇩🇪 · 2026</Text>

        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A1628' },
    header: { alignItems: 'center', padding: 40, paddingTop: 60 },
    logo: { fontSize: 36, fontWeight: 'bold', color: '#2E7BFF' },
    tagline: { fontSize: 14, color: '#5B9BFF', marginTop: 6 },
    subtitle: { fontSize: 16, color: '#F0B429', marginTop: 6, fontWeight: 'bold' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: 'white', margin: 20, marginBottom: 10 },
    card: { backgroundColor: '#1A2840', margin: 10, borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center' },
    emoji: { fontSize: 40, marginRight: 14 },
    cardBody: { flex: 1 },
    cardTitle: { fontSize: 16, fontWeight: 'bold', color: 'white' },
    cardPays: { fontSize: 11, color: '#5B9BFF', marginTop: 3 },
    cardPrice: { fontSize: 20, fontWeight: 'bold', color: '#2E7BFF', marginTop: 4 },
    certBadge: { fontSize: 11, color: '#22C55E', marginTop: 4 },
    buyBtn: { backgroundColor: '#2E7BFF', margin: 20, borderRadius: 16, padding: 18, alignItems: 'center' },
    buyBtnText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    footer: { textAlign: 'center', color: '#5B9BFF', padding: 20, fontSize: 12 }
})