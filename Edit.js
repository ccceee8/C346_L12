import React from 'react';
import {View, Text, Button, TextInput, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from "./Data";

const Edit = ({navigation, route}) => {
    const [name, setName] = React.useState(route.params.name);
    const [card, setCard] = React.useState(
        String(route.params.card)
    );
    const [type, setType] = React.useState(route.params.type);

    return (
        <View>
            <Text>Pokemon Name:</Text>
            <TextInput
                value={name}
                style={{borderWidth: 1, borderColor: 'gray'}}
                onChangeText={(text) => setName(text)}
            />

            <Text>Card Number:</Text>
            <TextInput
                value={String(card)}
                keyboardType="numeric"
                style={{borderWidth: 1, borderColor: 'gray'}}
                onChangeText={(text) => setCard(text)}
            />
            <Picker
                selectedValue={type}
                onValueChange={(value) => setType(value)}
            >
                <Picker.Item label="Fire" value="Fire"/>
                <Picker.Item label="Electric" value="Electric"/>
            </Picker>
            <Button title="Save" onPress={() => {
                const cardNumber = Number(card);

                if (!name.trim() || !card.trim() ||
                    !Number.isInteger(cardNumber) || cardNumber <= 0) {
                    Alert.alert(
                        'Invalid Input',
                        'Please enter a Pokemon name and a valid card number.'
                    );
                    return;
                }

                let oldIndex = route.params.type === 'Fire' ? 0 : 1;
                let newIndex = type === 'Fire' ? 0 : 1;

                let updatedPokemon = {
                    name: name.trim(),
                    card: cardNumber
                };

                if (oldIndex === newIndex) {
                    datasource[oldIndex].data[route.params.index] = updatedPokemon;
                } else {
                    datasource[oldIndex].data.splice(route.params.index, 1);
                    datasource[newIndex].data.push(updatedPokemon);
                }

                navigation.navigate('Home');
            }}/>
            <Button title='Delete' onPress={() => {
                let indexnum = 1;
                if (route.params.type === "Fire") {
                    indexnum = 0;
                }
                Alert.alert('Confirm Delete', 'Are you sure?', [
                    {
                        text: 'Yes', onPress: () => {
                            datasource[indexnum].data.splice(route.params.index, 1);
                            navigation.navigate('Home');
                        }
                    },
                    {text: 'No'}
                ]);
            }}/>

        </View>
    )
}

export default Edit;