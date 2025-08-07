import { View, Text } from 'react-native'
import React from 'react'

const MovieDetails = ({ id }: { id: string }) => {
  {console.log(`Showing details of movie with ID: ${id}`)}
  return (
    <View className="flex-1 bg-primary items-center justify-center">
      
      <Text className="text-white">Movie details for {id}</Text>
    </View>
  )
}

export default MovieDetails