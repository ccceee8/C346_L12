import {StatusBar} from 'expo-status-bar';
import {StyleSheet, Text, View, TouchableOpacity, SectionList, Image, Button} from 'react-native';
import React from 'react';
import {FontAwesome6} from '@expo/vector-icons';
import {datasource} from './Data';

const Home = ({navigation}) => {

    const renderItem = ({item, index, section}) => {
        return (
            <TouchableOpacity
                style={styles.opacityStyle}
                onPress={() => {
                    navigation.navigate('Edit', {
                        index: index,
                        type: section.title,
                        name: item.name,
                        card: item.card
                    });
                }}
            >
                <Text style={styles.textStyle}>{item.name}</Text>
                {item.card ? (
                    <Image
                        source={{
                            uri: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_'
                                + item.card + '-2x.png'
                        }}
                        style={{width: 200, height: 300}}
                        resizeMode="contain"
                        onLoad={() => {
                            console.log('Image loaded:', item.name);
                        }}
                        onError={(error) => {
                            console.log('Image failed:', item.name);
                            console.log('Card Number:', item.card);
                            console.log('Error:', error.nativeEvent.error);
                        }}
                    />
                ) : null}
            </TouchableOpacity>
                    );
                };

    return (
        <View style={[styles.container, styles.titleStyle]}>
            <Button
                title="Add Pokemon"
                onPress={() => navigation.navigate('Add')}
            />

            <SectionList
                contentContainerStyle={{padding: 10}}
                sections={datasource}
                renderItem={renderItem}
                keyExtractor={(item, index) =>
                    `${item.name}-${index}`
                }
                renderSectionHeader={({
                                          section: {title, bgcolor, icon, iconColor}
                                      }) => (
                    <View
                        style={[
                            styles.headerContainer,
                            {backgroundColor: bgcolor}
                        ]}
                    >
                        <FontAwesome6
                            name={icon}
                            size={20}
                            color={iconColor}
                        />

                        <Text
                            style={[
                                styles.headerText,
                                {color: iconColor}
                            ]}
                        >
                            {title}
                        </Text>
                    </View>
                )}
            />
            <StatusBar style="auto"/>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 20,
    },

    titleStyle: {
        backgroundColor: '#2196F3',
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        padding: 10,
        margin: 15,
    },

    opacityStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        padding: 15,
        backgroundColor: 'white',
    },

    textStyle: {
        fontSize: 20,
        margin: 10,
        textAlign: 'left',
        fontWeight: 'bold',
    },

    headerText: {
        fontSize: 20,
        margin: 10,
        textAlign: 'center',
        fontWeight: 'bold',
    },

    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
        padding: 5,
        borderWidth: 1,
        borderColor: 'grey',
    },
});

export default Home;
