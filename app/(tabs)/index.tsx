import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { useEffect, useState } from "react";

export default function HomeScreen() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    // Fetch recipe data from the provided API endpoint
    fetch("https://v554zq-8080.csb.app/api/recipes")
      .then((response) => response.json())
      .then((data) => setRecipes(data))
      .catch((error) => console.error("Error fetching recipes:", error));
  }, []);


  return (
    
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
       {/* Recipe List Section */}
       <ThemedView style={styles.recipeListContainer}>
        <ThemedText type="subtitle" style={{ marginBottom: 16 }}>All Recipes</ThemedText> 
        {recipes.map((recipe) => (
            <ThemedView key={recipe.slug} style={styles.recipeCard}> 
                {/* Displaying recipe name and ingredients */}
                <ThemedText type="defaultSemiBold">{recipe.recipeName}</ThemedText> 
                {/* Note: ingredients often need more styling/parsing if it's a long string */}
                <ThemedText style={{ marginTop: 4, marginBottom: 8 }}>{recipe.ingredients}</ThemedText> 
                
                {/* Link for navigation to recipe details */}
                <Link href={`/recipes/${recipe.slug}`} style={styles.linkText}>
                    <ThemedText type="link" style={{ textDecorationLine: 'underline' }}>View Details</ThemedText>
                </Link>
            </ThemedView>
        ))}
    </ThemedView>
    {/* End Recipe List Section */}

      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 1: Try it</ThemedText>
        <ThemedText>
          Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
          Press{' '}
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: 'cmd + d',
              android: 'cmd + m',
              web: 'F12',
            })}
          </ThemedText>{' '}
          to open developer tools.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Step 2: Explore</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            {/* Replaced alert() with console.log() to prevent blocking UI */}
            <Link.MenuAction title="Action" icon="cube" onPress={() => console.log('Action pressed')} />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => console.log('Share pressed')}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => console.log('Delete pressed')}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
          <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
          <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  // --- ADDED MISSING STYLES HERE ---
  recipeListContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  recipeCard: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  linkText: {
    // The link text itself is styled by the ThemedText component within the Link
    alignSelf: 'flex-start',
  },
  // --- END ADDED MISSING STYLES ---
});
