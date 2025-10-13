import React, { useState } from 'react'; // 1. Import React and useState
import {
    Alert,
    Button,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native'; // 2. Import necessary React Native components
/**
 * This needs to be rewriten to represent salesmen and their sales
 * 
 * Work on the activities they do as well. 
 * 
 */
// Define the type for your form data
interface FormData {
    recipeName: string;
    ingredients: string;
    steps: string;
    calories: string; // Keep as string if you plan to validate/convert later
    imageUrl: string;
}

// Use React.FC (Functional Component) for clarity, though it's often optional now
export default function TabTwoScreen() {

    // Initialize state with the FormData type
    const [formData, setFormData] = useState<FormData>({
        recipeName: "",
        ingredients: "",
        steps: "",
        calories: "",
        imageUrl: "",
    });

    // 3. Updated handleChange function for React Native: 
    // It's a curried function that returns the actual change handler.
    const handleChange = (name: keyof FormData) => (value: string) => {
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = () => {
        // No e.preventDefault() in React Native Button onPress

        fetch("https://v554zq-8080.csb.app/api/recipes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        })
            .then((response) => response.json())
            // Use Alert.alert instead of web 'alert'
            .then((data) => Alert.alert("Success", "Recipe added!"))
            .catch((error) => console.error("Error adding recipe:", error));
    };

    // 4. Replace web components with React Native components
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Hello World!</Text>
            <Text style={styles.subtitle}>it works</Text>

            {/* Use View as a container instead of <form> */}
            <View>
                <TextInput
                    placeholder="Recipe Name"
                    value={formData.recipeName}
                    onChangeText={handleChange('recipeName')} // Correct native handler
                    style={styles.input}
                />
                <TextInput
                    placeholder="Ingredients"
                    value={formData.ingredients}
                    onChangeText={handleChange('ingredients')}
                    multiline={true} // For a textarea-like field
                    style={styles.inputMultiline}
                />
                <TextInput
                    placeholder="Steps"
                    value={formData.steps}
                    onChangeText={handleChange('steps')}
                    multiline={true}
                    style={styles.inputMultiline}
                />
                <TextInput
                    placeholder="Calories"
                    value={formData.calories}
                    onChangeText={handleChange('calories')}
                    keyboardType="numeric" // Better UX for numeric input
                    style={styles.input}
                />
                <TextInput
                    placeholder="Image URL"
                    value={formData.imageUrl}
                    onChangeText={handleChange('imageUrl')}
                    style={styles.input}
                />
                <Button
                    title="Add Recipe"
                    onPress={handleSubmit} // Use onPress for Button
                />
            </View>
        </View>
    );
}

// Add simple styles for the new components
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 18,
        marginBottom: 15,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
    },
    inputMultiline: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
        minHeight: 100,
        textAlignVertical: 'top', // Make sure text starts at the top
    },
    // Your original styles are here, though I've only used the new ones
    // that apply to the form structure.
    headerImage: {
        color: '#808080',
        bottom: -90,
        left: -35,
        position: 'absolute',
    },
    titleContainer: {
        flexDirection: 'row',
        gap: 8,
    },
});