import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={require('./assets/images/lucario.png')}/>
      <Text>Wellcome to my app, My name is Javier</Text>
      <Text>Throughout these past days I have learned many things about coding. I have learned HTML stands for HyperText Markup Language, and that it is used to create and structure the content on a website. I learned that CSS stands for Cascading Style sheets, and it is used to design the website. I learned that JavaScript is used to give functions of a website. An example of this would be making a button click. I also learned that you want to keep your codes separate, have your html in one file, Css in another, and another file for JS. You can link the Css to html with 'link rel="stylesheet" href="./css/style.css"/'. You can link JS to html with 'script src="./js/app.js"'' at the end of your code, right before the body tags closes.</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#15d0dd',
    alignItems: 'center',
    justifyContent: 'center', 
    textDecorationColor: "#fff",
  },
});
