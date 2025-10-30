import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Swiper from 'react-native-swiper';
import SliderItem from '../components/Slider';
import ButtonPrimary from '../components/ButtonPrimary';
import colors from '../styles/colors';

const slides = [
  {
    id: 1,
    title: 'Welcome to MyApp',
    description: 'Manage your team and tasks efficiently with modern tools.',
    image: require('../assets/images/slide1.png'),
  },
  {
    id: 2,
    title: 'Track Performance',
    description: 'Visualize reports and monitor growth easily.',
    image: require('../assets/images/slide2.png'),
  },
  {
    id: 3,
    title: 'Collaborate Easily',
    description: 'Work together with your team in real-time.',
    image: require('../assets/images/slide3.png'),
  },
];

export default function LandingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Skip Button */}
      <TouchableOpacity style={styles.skipBtn} onPress={() => navigation.replace('Login')}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Slider */}
      <Swiper
        autoplay
        loop
        showsPagination
        dotStyle={{ backgroundColor: '#ccc' }}
        activeDotStyle={{ backgroundColor: colors.primary }}
      >
        {slides.map((item) => (
          <SliderItem key={item.id} item={item} />
        ))}
      </Swiper>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <ButtonPrimary title="Login" onPress={() => navigation.navigate('Login')} />
        <ButtonPrimary title="Sign Up" onPress={() => navigation.navigate('Signup')} />
      </View>
    </View>
  );
}

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'flex-end',
  },
  skipBtn: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
  skipText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
});
