
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from 'react-native';

type TabName = 'Home' | 'Browse' | 'Subscribe' | 'Profile';

const movies = [
  { id: '1', title: 'The Last Kingdom', category: 'Action', year: '2025', icon: '⚔️' },
  { id: '2', title: 'Hidden Truth', category: 'Thriller', year: '2025', icon: '🔍' },
  { id: '3', title: 'Royal Promise', category: 'Romance', year: '2024', icon: '👑' },
  { id: '4', title: 'Final Mission', category: 'Action', year: '2025', icon: '🎬' },
  { id: '5', title: 'The Secret', category: 'Drama', year: '2024', icon: '🎭' },
  { id: '6', title: 'Broken Vows', category: 'Romance', year: '2025', icon: '💔' },
];

type Movie = (typeof movies)[number];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabName>('Home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Individual movie card
  const renderMovie = (movie: Movie) => (
    <TouchableOpacity
      key={movie.id}
      style={styles.movieCard}
      activeOpacity={0.8}
      onPress={() => setSelectedMovie(movie)}
    >
      <View style={styles.poster}>
        <Text style={styles.posterIcon}>{movie.icon}</Text>
        <Text style={styles.posterLabel}>KALLOPLUS</Text>
      </View>

      <Text style={styles.movieTitle}>{movie.title}</Text>
      <Text style={styles.movieInfo}>{movie.category}</Text>
      <Text style={styles.movieInfo}>
        {movie.year} • Hausa Dubbed
      </Text>
      <Text style={styles.detailsOnly}>VIEW DETAILS →</Text>
    </TouchableOpacity>
  );

  // Home screen
  const renderHome = () => (
    <>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>FEATURED MOVIE</Text>
        <Text style={styles.heroIcon}>🎬</Text>
        <Text style={styles.heroTitle}>THE FINAL KINGDOM</Text>
        <Text style={styles.heroMeta}>2025 • Action • Hausa Dubbed</Text>
        <Text style={styles.heroDescription}>
          A powerful story of courage, loyalty and the fight for a kingdom.
          Discover this movie and more on KalloPlus.
        </Text>

        <TouchableOpacity
          style={styles.goldButton}
          onPress={() => setActiveTab('Browse')}
        >
          <Text style={styles.goldButtonText}>EXPLORE MOVIES</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.membershipBanner}>
        <Text style={styles.membershipTitle}>
          Your next movie night starts here.
        </Text>
        <Text style={styles.membershipText}>
          Subscribe to unlock full movie streaming.
        </Text>
        <TouchableOpacity onPress={() => setActiveTab('Subscribe')}>
          <Text style={styles.goldLink}>VIEW MEMBERSHIP PLANS →</Text>
        </TouchableOpacity>
      </View>

      <SectionTitle title="Recently Added" />
      <View style={styles.movieGrid}>
        {movies.slice(0, 4).map(renderMovie)}
      </View>

      <SectionTitle title="Popular Movies" />
      <View style={styles.movieGrid}>
        {movies.slice(2, 6).map(renderMovie)}
      </View>
    </>
  );

  // Browse screen
 
const categories = ['All', 'Action', 'Romance', 'Thriller', 'Drama', 'Comedy'];

const renderBrowse = () => (
  <>
    <Text style={styles.pageTitle}>Explore Movies</Text>
    <Text style={styles.pageSubtitle}>
      Discover Indian movies dubbed in Hausa.
    </Text>

    <TextInput
      style={styles.searchInput}
      placeholder="Search movies..."
      placeholderTextColor="#849087"
      value={searchQuery}
      onChangeText={setSearchQuery}
    />

    <View style={styles.notice}>
      <Text style={styles.noticeText}>
        Browse movie posters and details freely. An active subscription is
        required to stream full movies.
      </Text>
    </View>

    <SectionTitle title="Categories" />

    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.categoryScroll}
    >
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          style={[
            styles.categoryButton,
            selectedCategory === category && styles.activeCategoryButton,
          ]}
          onPress={() => setSelectedCategory(category)}
        >
          <Text
            style={[
              styles.categoryText,
              selectedCategory === category && styles.activeCategoryText,
            ]}
          >
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>

    <SectionTitle title="Movie Catalogue" />

    <View style={styles.movieGrid}>
      {filteredMovies.length > 0 ? (
        filteredMovies
          .filter(
            (movie) =>
              selectedCategory === 'All' ||
              movie.category === selectedCategory
          )
          .map(renderMovie)
      ) : (
        <Text style={styles.noResults}>
          No movies found. Try another title.
        </Text>
      )}
    </View>
  </>
);


  // Movie details screen
  const renderMovieDetails = () => {
    if (!selectedMovie) return null;

    return (
      <>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setSelectedMovie(null)}
        >
          <Text style={styles.backButtonText}>← BACK TO MOVIES</Text>
        </TouchableOpacity>

        <View style={styles.detailPoster}>
          <Text style={styles.detailPosterIcon}>
            {selectedMovie.icon}
          </Text>
          <Text style={styles.posterLabel}>KALLOPLUS</Text>
        </View>

        <Text style={styles.detailTitle}>
          {selectedMovie.title}
        </Text>

        <Text style={styles.detailMeta}>
          {selectedMovie.year} • {selectedMovie.category} • Hausa Dubbed
        </Text>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Discover this Indian {selectedMovie.category.toLowerCase()} movie
            dubbed in Hausa. Full movie access is available to active
            subscribers only.
          </Text>
        </View>

        <View style={styles.planCard}>
          <Text style={styles.planLabel}>KALLOPLUS MEMBERSHIP</Text>
          <Text style={styles.planName}>Ready to watch?</Text>
          <Text style={styles.planDescription}>
            Subscribe to unlock full movie streaming on KalloPlus.
          </Text>

          <TouchableOpacity
            style={styles.goldButton}
            onPress={() => {
              setSelectedMovie(null);
              setActiveTab('Subscribe');
            }}
          >
            <Text style={styles.goldButtonText}>
              VIEW SUBSCRIPTION PLANS
            </Text>
          </TouchableOpacity>

          <Text style={styles.planNote}>
            Movie streaming will be connected in a later development stage.
          </Text>
        </View>
      </>
    );
  };

  // Subscription screen
  const renderSubscribe = () => (
    <>
      <Text style={styles.pageTitle}>Become a Member</Text>
      <Text style={styles.pageSubtitle}>
        Unlock the full KalloPlus movie experience.
      </Text>

      <View style={styles.planCard}>
        <Text style={styles.planLabel}>KALLOPLUS MEMBERSHIP</Text>
        <Text style={styles.planName}>Premium Access</Text>
        <Text style={styles.planDescription}>
          Enjoy access to our collection of Indian movies dubbed in Hausa.
        </Text>

        <Text style={styles.benefitText}>✓ Full movie streaming</Text>
        <Text style={styles.benefitText}>✓ Access to the movie catalogue</Text>
        <Text style={styles.benefitText}>✓ New movies as they are added</Text>

        <Text style={styles.comingSoon}>
          SUBSCRIPTION PAYMENT COMING SOON
        </Text>
        <Text style={styles.planNote}>
          Membership pricing and secure payment will be connected later.
        </Text>
      </View>
    </>
  );

  // Profile screen
  const renderProfile = () => (
    <>
      <Text style={styles.pageTitle}>My Profile</Text>
      <Text style={styles.pageSubtitle}>
        Manage your KalloPlus account.
      </Text>

      <View style={styles.profileCard}>
        <Text style={styles.profileIcon}>◉</Text>
        <Text style={styles.profileName}>Welcome to KalloPlus</Text>
        <Text style={styles.profileStatus}>Guest Account</Text>
      </View>

      <View style={styles.menuCard}>
        {[
          'Account Information',
          'My Subscription',
          'Help & Support',
          'About KalloPlus',
        ].map((item) => (
          <View key={item} style={styles.menuItem}>
            <Text style={styles.menuText}>{item}</Text>
            <Text style={styles.menuArrow}>›</Text>
          </View>
        ))}
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>
            KALLO<Text style={styles.logoGold}>PLUS</Text>
          </Text>
          <Text style={styles.tagline}>YOUR MOVIE WORLD</Text>
        </View>

        <TouchableOpacity
          style={styles.headerProfile}
          onPress={() => {
            setSelectedMovie(null);
            setActiveTab('Profile');
          }}
        >
          <Text style={styles.headerProfileText}>◉</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {selectedMovie ? (
          renderMovieDetails()
        ) : (
          <>
            {activeTab === 'Home' && renderHome()}
            {activeTab === 'Browse' && renderBrowse()}
            {activeTab === 'Subscribe' && renderSubscribe()}
            {activeTab === 'Profile' && renderProfile()}
          </>
        )}

        <Text style={styles.footer}>KALLOPLUS © 2026</Text>
      </ScrollView>

      <View style={styles.navigation}>
        {([
          { name: 'Home', icon: '⌂' },
          { name: 'Browse', icon: '▦' },
          { name: 'Subscribe', icon: '♛' },
          { name: 'Profile', icon: '◉' },
        ] as const).map((tab) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.navItem}
            onPress={() => {
              setSelectedMovie(null);
              setActiveTab(tab.name);
            }}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.navIcon,
                activeTab === tab.name && styles.navIconActive,
              ]}
            >
              {tab.icon}
            </Text>

            <Text
              style={[
                styles.navText,
                activeTab === tab.name && styles.navTextActive,
              ]}
            >
              {tab.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

function SectionTitle({ title }: { title: string }) {
  return <Text style={styles.sectionTitle}>{title}</Text>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101713',
  },
  header: {
    backgroundColor: '#101713',
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#29352E',
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 2,
  },
  logoGold: {
    color: '#D5A64A',
  },
  tagline: {
    color: '#849087',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 3,
  },
  headerProfile: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: '#26332B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerProfileText: {
    color: '#D5A64A',
    fontSize: 22,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 18,
    paddingBottom: 30,
  },
  hero: {
    backgroundColor: '#1B2920',
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#354639',
  },
  eyebrow: {
    color: '#D5A64A',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  heroIcon: {
    fontSize: 65,
    textAlign: 'center',
    marginVertical: 18,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 1,
  },
  heroMeta: {
    color: '#D5A64A',
    fontSize: 12,
    marginTop: 8,
  },
  heroDescription: {
    color: '#C3CDC5',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 12,
  },
  goldButton: {
    backgroundColor: '#D5A64A',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 18,
  },
  goldButtonText: {
    color: '#101713',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    textAlign: 'center',
  },
  membershipBanner: {
    backgroundColor: '#202B24',
    borderRadius: 12,
    padding: 18,
    marginBottom: 25,
  },
  membershipTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  membershipText: {
    color: '#AEBBB1',
    fontSize: 12,
    marginTop: 7,
  },
  goldLink: {
    color: '#D5A64A',
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 15,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 5,
  },
  movieGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  movieCard: {
    width: '48%',
    marginBottom: 20,
  },
  poster: {
    height: 155,
    backgroundColor: '#26382C',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3B4A3E',
  },
  posterIcon: {
    fontSize: 43,
  },
  posterLabel: {
    color: '#D5A64A',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 12,
  },
  movieTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 9,
  },
  movieInfo: {
    color: '#929F95',
    fontSize: 10,
    marginTop: 4,
  },
  detailsOnly: {
    color: '#D5A64A',
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 8,
  },
  pageTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 8,
  },
  pageSubtitle: {
    color: '#9EACA2',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 22,
  },
  searchInput: {
    backgroundColor: '#202B24',
    color: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#354639',
    fontSize: 14,
  },
  notice: {
    backgroundColor: '#202B24',
    padding: 14,
    borderRadius: 9,
    marginBottom: 22,
  },
  noticeText: {
    color: '#C3CDC5',
    fontSize: 12,
    lineHeight: 19,
  },
  noResults: {
    color: '#D5A64A',
    fontSize: 13,
    paddingVertical: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 12,
    marginBottom: 15,
  },
  backButtonText: {
    color: '#D5A64A',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  detailPoster: {
    height: 240,
    backgroundColor: '#26382C',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3B4A3E',
    marginBottom: 22,
  },
  detailPosterIcon: {
    fontSize: 85,
  },
  detailTitle: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
  },
  detailMeta: {
    color: '#D5A64A',
    fontSize: 12,
    marginTop: 10,
    marginBottom: 20,
  },
  planCard: {
    backgroundColor: '#1B2920',
    borderRadius: 16,
    padding: 22,
    borderWidth: 1,
    borderColor: '#D5A64A',
    marginTop: 10,
  },
  planLabel: {
    color: '#D5A64A',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  planName: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 15,
  },
  planDescription: {
    color: '#AFBDB2',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 18,
  },
  benefitText: {
    color: '#E0E8E1',
    fontSize: 13,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#354639',
  },
  comingSoon: {
    color: '#D5A64A',
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 22,
  },
  planNote: {
    color: '#9EACA2',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 9,
  },
  profileCard: {
    backgroundColor: '#1B2920',
    borderRadius: 14,
    padding: 25,
    alignItems: 'center',
    marginBottom: 20,
  },
  profileIcon: {
    color: '#D5A64A',
    fontSize: 50,
  },
  profileName: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 17,
    marginTop: 12,
  },
  categoryScroll: {
  marginBottom: 20,
},

categoryButton: {
  paddingVertical: 10,
  paddingHorizontal: 18,
  backgroundColor: '#1B241E',
  borderRadius: 20,
  marginRight: 10,
  borderWidth: 1,
  borderColor: '#344238',
},

activeCategoryButton: {
  backgroundColor: '#D5A64A',
  borderColor: '#D5A64A',
},

categoryText: {
  color: '#C5CEC7',
  fontSize: 13,
  fontWeight: '600',
},

activeCategoryText: {
  color: '#101713',
  fontWeight: 'bold',
},
  profileStatus: {
    color: '#AEBBB1',
    fontSize: 12,
    marginTop: 6,
  },
  menuCard: {
    backgroundColor: '#1B2920',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#354639',
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 13,
  },
  menuArrow: {
    color: '#D5A64A',
    fontSize: 20,
  },
  footer: {
    color: '#657269',
    textAlign: 'center',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 20,
    marginBottom: 10,
  },
  navigation: {
    flexDirection: 'row',
    backgroundColor: '#151F19',
    borderTopWidth: 1,
    borderTopColor: '#354639',
    paddingVertical: 12,
    paddingBottom: 16,
    justifyContent: 'space-around',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navIcon: {
    color: '#87948A',
    fontSize: 21,
  },
  navIconActive: {
    color: '#D5A64A',
  },
  navText: {
    color: '#87948A',
    fontSize: 10,
    marginTop: 5,
  },
  navTextActive: {
    color: '#D5A64A',
    fontWeight: 'bold',
  },
});
