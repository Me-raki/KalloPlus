
import { StatusBar } from 'expo-status-bar';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';

const movies = [
  {
    id: '1',
    title: 'The Last Kingdom',
    category: 'Action • Drama',
    year: '2026',
    color: '#25483D',
    symbol: '⚔️',
  },
  {
    id: '2',
    title: 'Hidden Truth',
    category: 'Thriller • Mystery',
    year: '2026',
    color: '#49302C',
    symbol: '🎭',
  },
  {
    id: '3',
    title: 'Royal Promise',
    category: 'Romance • Drama',
    year: '2025',
    color: '#56402B',
    symbol: '👑',
  },
  {
    id: '4',
    title: 'Final Mission',
    category: 'Action • Adventure',
    year: '2025',
    color: '#263A50',
    symbol: '🔥',
  },
];

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>
              KALLO<Text style={styles.logoGold}>PLUS</Text>
            </Text>
            <Text style={styles.tagline}>
              YOUR MOVIE EXPERIENCE
            </Text>
          </View>

          <TouchableOpacity style={styles.profile}>
            <Text style={styles.profileText}>M</Text>
          </TouchableOpacity>
        </View>

        {/* FEATURED MOVIE */}
        <View style={styles.featured}>
          <ImageBackground
            source={{
              uri: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200',
            }}
            style={styles.featuredImage}
            imageStyle={{ borderRadius: 18 }}
          >
            <View style={styles.imageOverlay}>
              <View style={styles.featuredLabel}>
                <Text style={styles.featuredLabelText}>
                  FEATURED MOVIE
                </Text>
              </View>

              <View>
                <Text style={styles.featuredTitle}>
                  THE FINAL{'\n'}KINGDOM
                </Text>

                <Text style={styles.featuredInfo}>
                  Action  •  Drama  •  2026
                </Text>

                <Text style={styles.featuredDescription}>
                  Discover a world of courage, betrayal
                  and unforgettable stories.
                </Text>

                <TouchableOpacity style={styles.exploreButton}>
                  <Text style={styles.exploreButtonText}>
                    EXPLORE MOVIES  →
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* MEMBERSHIP MESSAGE */}
        <View style={styles.membership}>
          <Text style={styles.membershipIcon}>✦</Text>
          <View style={styles.membershipContent}>
            <Text style={styles.membershipTitle}>
              Entertainment without limits
            </Text>
            <Text style={styles.membershipDescription}>
              Subscribe to unlock your favourite movies.
            </Text>
          </View>
          <Text style={styles.membershipArrow}>›</Text>
        </View>

        {/* RECENTLY ADDED */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Recently Added
            </Text>
            <Text style={styles.seeAll}>See all →</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {movies.map((movie) => (
              <TouchableOpacity
                key={movie.id}
                style={styles.movieCard}
              >
                <View
                  style={[
                    styles.poster,
                    { backgroundColor: movie.color },
                  ]}
                >
                  <Text style={styles.posterSymbol}>
                    {movie.symbol}
                  </Text>
                  <Text style={styles.posterTitle}>
                    {movie.title.toUpperCase()}
                  </Text>
                  <Text style={styles.posterYear}>
                    {movie.year}
                  </Text>
                  <View style={styles.posterTag}>
                    <Text style={styles.posterTagText}>
                      KALLOPLUS
                    </Text>
                  </View>
                </View>

                <Text style={styles.movieTitle}>
                  {movie.title}
                </Text>
                <Text style={styles.movieCategory}>
                  {movie.category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* POPULAR MOVIES */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Popular Movies
            </Text>
            <Text style={styles.seeAll}>See all →</Text>
          </View>

          <Text style={styles.comingSoon}>
            Your next favourite movie is waiting.
          </Text>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.navigation}>
        <View style={styles.navItem}>
          <Text style={styles.navIconActive}>⌂</Text>
          <Text style={styles.navTextActive}>Home</Text>
        </View>

        <View style={styles.navItem}>
          <Text style={styles.navIcon}>▦</Text>
          <Text style={styles.navText}>Browse</Text>
        </View>

        <View style={styles.navItem}>
          <Text style={styles.navIcon}>♛</Text>
          <Text style={styles.navText}>Subscribe</Text>
        </View>

        <View style={styles.navItem}>
          <Text style={styles.navIcon}>◉</Text>
          <Text style={styles.navText}>Profile</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101713',
  },
  header: {
    paddingTop: 58,
    paddingHorizontal: 22,
    paddingBottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  logoGold: {
    color: '#D5A64A',
  },
  tagline: {
    color: '#849187',
    fontSize: 8,
    letterSpacing: 3,
    marginTop: 4,
  },
  profile: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#26372D',
    borderWidth: 1,
    borderColor: '#C99A45',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    color: '#E3B75E',
    fontSize: 17,
    fontWeight: 'bold',
  },
  featured: {
    marginHorizontal: 18,
    height: 340,
  },
  featuredImage: {
    flex: 1,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    borderRadius: 18,
    backgroundColor: '#26372D',
  },
  imageOverlay: {
    flex: 1,
    padding: 22,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(5, 12, 8, 0.58)',
    borderRadius: 18,
  },
  featuredLabel: {
    alignSelf: 'flex-start',
    backgroundColor: '#C99A45',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 4,
  },
  featuredLabelText: {
    color: '#111711',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  featuredTitle: {
    color: '#FFFFFF',
    fontSize: 35,
    fontWeight: '900',
    lineHeight: 39,
    letterSpacing: 1,
  },
  featuredInfo: {
    color: '#E4C17D',
    fontSize: 12,
    marginTop: 9,
  },
  featuredDescription: {
    color: '#E2E8E3',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
    maxWidth: 260,
  },
  exploreButton: {
    backgroundColor: '#D0A34E',
    alignSelf: 'flex-start',
    paddingHorizontal: 17,
    paddingVertical: 12,
    borderRadius: 6,
    marginTop: 17,
  },
  exploreButtonText: {
    color: '#101713',
    fontWeight: '900',
    fontSize: 10,
    letterSpacing: 1,
  },
  membership: {
    marginHorizontal: 18,
    marginTop: 22,
    backgroundColor: '#1C2B22',
    borderWidth: 1,
    borderColor: '#354B39',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  membershipIcon: {
    color: '#D4AA5A',
    fontSize: 25,
    marginRight: 13,
  },
  membershipContent: {
    flex: 1,
  },
  membershipTitle: {
    color: '#F2E6CB',
    fontSize: 13,
    fontWeight: 'bold',
  },
  membershipDescription: {
    color: '#A6B2A9',
    fontSize: 10,
    marginTop: 5,
  },
  membershipArrow: {
    color: '#D4AA5A',
    fontSize: 25,
  },
  section: {
    marginTop: 29,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },
  seeAll: {
    color: '#D4AA5A',
    fontSize: 11,
  },
  movieCard: {
    width: 132,
    marginLeft: 18,
  },
  poster: {
    height: 178,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    overflow: 'hidden',
  },
  posterSymbol: {
    fontSize: 38,
    marginBottom: 12,
  },
  posterTitle: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 13,
    textAlign: 'center',
    letterSpacing: 1,
  },
  posterYear: {
    color: '#E4C17D',
    fontSize: 10,
    marginTop: 8,
  },
  posterTag: {
    position: 'absolute',
    bottom: 9,
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 3,
  },
  posterTagText: {
    color: '#E4C17D',
    fontSize: 7,
    letterSpacing: 1,
  },
  movieTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 9,
  },
  movieCategory: {
    color: '#87948B',
    fontSize: 10,
    marginTop: 4,
  },
  comingSoon: {
    color: '#89968C',
    fontSize: 12,
    paddingHorizontal: 20,
  },
  bottomSpace: {
    height: 30,
  },
  navigation: {
    height: 72,
    backgroundColor: '#151E18',
    borderTopWidth: 1,
    borderTopColor: '#2C392F',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIconActive: {
    color: '#D4AA5A',
    fontSize: 23,
  },
  navIcon: {
    color: '#849187',
    fontSize: 21,
  },
  navTextActive: {
    color: '#D4AA5A',
    fontSize: 10,
    marginTop: 4,
  },
  navText: {
    color: '#849187',
    fontSize: 10,
    marginTop: 4,
  },
});
