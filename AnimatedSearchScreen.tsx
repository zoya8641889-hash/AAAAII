import React, { useState, useRef } from 'react';
import { View, TextInput, TouchableOpacity, Dimensions, Keyboard } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  withSpring, 
  useSharedValue, 
  interpolate,
  withTiming
} from 'react-native-reanimated';
import { Search, X } from 'lucide-react-native'; // Standard icons
import { styled } from 'nativewind';

// --- Styled Components ---
const StyledView = styled(View);
const StyledTextInput = styled(TextInput);

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SEARCH_BAR_WIDTH = SCREEN_WIDTH - 40;

// --- Main Component ---
const AnimatedSearchBar = ({ onSearch }: { onSearch: (val: string) => void }) => {
  const [expanded, setExpanded] = useState(false);
  const [searchText, setSearchText] = useState('');
  const inputRef = useRef<TextInput>(null);
  
  // Animation Shared Values
  const animation = useSharedValue(0);

  const toggleSearch = () => {
    if (expanded) {
      // Collapse
      animation.value = withSpring(0);
      setSearchText('');
      setExpanded(false);
      Keyboard.dismiss();
    } else {
      // Expand
      animation.value = withSpring(1);
      setExpanded(true);
      inputRef.current?.focus();
    }
  };

  // Animated Styles
  const animatedContainerStyle = useAnimatedStyle(() => {
    return {
      width: interpolate(animation.value, [0, 1], [50, SEARCH_BAR_WIDTH]),
      borderRadius: 25,
      backgroundColor: 'white',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 5,
    };
  });

  const animatedInputStyle = useAnimatedStyle(() => {
    return {
      opacity: animation.value,
      paddingLeft: interpolate(animation.value, [0, 1], [0, 45]),
    };
  });

  return (
    <StyledView className="flex-row items-center justify-center h-20">
      <Animated.View style={[animatedContainerStyle, { height: 50, flexDirection: 'row', alignItems: 'center', overflow: 'hidden' }]}>
        
        {/* Search Icon / Button */}
        <TouchableOpacity 
          onPress={toggleSearch} 
          activeOpacity={0.7}
          className="absolute left-3 z-10"
          accessibilityLabel="Toggle Search"
          accessibilityRole="button"
        >
          <Search color={expanded ? "#3b82f6" : "#666"} size={24} />
        </TouchableOpacity>

        {/* Text Input */}
        <Animated.View style={[{ flex: 1 }, animatedInputStyle]}>
          <StyledTextInput
            ref={inputRef}
            placeholder="Search products, news..."
            className="h-full text-base text-gray-800"
            value={searchText}
            onChangeText={(txt) => {
              setSearchText(txt);
              onSearch(txt);
            }}
            placeholderTextColor="#999"
          />
        </Animated.View>

        {/* Clear/Close Icon */}
        {expanded && (
          <TouchableOpacity onPress={toggleSearch} className="pr-3">
            <X color="#999" size={20} />
          </TouchableOpacity>
        )}
      </Animated.View>
    </StyledView>
  );
};

// --- Full Page Implementation ---
export default function App() {
  const handleSearch = (val: string) => {
    console.log("Searching for:", val);
  };

  return (
    <StyledView className="flex-1 bg-gray-100 pt-12 px-5">
      {/* Header Area */}
      <StyledView className="mb-8">
        <Animated.Text className="text-3xl font-bold text-gray-900">
          Explore
        </Animated.Text>
        <Animated.Text className="text-gray-500">
          Find what you need today
        </Animated.Text>
      </StyledView>

      {/* Search Bar Component */}
      <AnimatedSearchBar onSearch={handleSearch} />

      {/* Placeholder Content */}
      <StyledView className="mt-10 p-5 bg-blue-50 rounded-2xl border border-blue-100">
        <Animated.Text className="text-blue-800 text-center font-medium">
          Try searching "New Architecture" or "TurboModules"
        </Animated.Text>
      </StyledView>
    </StyledView>
  );
}
