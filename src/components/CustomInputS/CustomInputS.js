import React from 'react';
import { Controller } from 'react-hook-form';
import { View, Text, TextInput, StyleSheet } from 'react-native';

const CustomInput = ({ control, name, placeholder, rules = {} }) => {
    return (
        <Controller
            control={control}
            name={name}
            rules={rules}
            render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <View style={[styles.container, { borderColor: error ? 'red' : '#647CFA' }]}>
                    <TextInput
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder={placeholder}
                        placeholderTextColor='#C3C7EA'
                        style={styles.input} />
                    <View>
                        {error && (
                            <Text style={{
                                color: 'red',
                                fontFamily: "Montserrat-Medium",
                                fontSize: 12,
                            }}> {error.message || 'Error'} </Text>
                        )}
                    </View>
                </View>

            )}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        width: 70,
        height: 44,
        borderColor: '#647CFA',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 10,
        marginLeft: 5,
        marginTop : 5,
        marginBottom : 25,
       
    },
    input: {
      
        fontFamily: "Montserrat-Medium",
        fontSize: 13,
        color: '#000000'
    },
})

export default CustomInput;