import React from 'react';
import {View, Text, Button, TextInput} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from "./Data";

const Add = ({navigation}) => {
    const [name, setName] = React.useState('');
    const [card, setCard] = React.useState('');
    const [type, setType] = React.useState('Fire');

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
                value={card}
                keyboardType="numeric"
                style={{borderWidth: 1, borderColor: 'gray'}}
                onChangeText={(text) => setCard(text)}
            />
            <Picker
                selectedValue={type}
                onValueChange={(value) => setType(value)}>
                <Picker.Item label = 'Fire' value='Fire'/>
                <Picker.Item label = 'Electric' value='Electric'/>
            </Picker>
            <Button title="Add" onPress={()=> {
                let item = {
                    name: name,
                    card: Number(card)
                };
                let indexnum = 1;
                if (type === "Fire") {
                    indexnum = 0;
                }
                datasource[indexnum].data.push(item);
                navigation.navigate('Home')
            }
            }
            />
        </View>
    )
}

export default Add;