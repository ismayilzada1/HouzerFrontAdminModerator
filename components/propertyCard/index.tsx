import React, {useEffect} from 'react';
import {Box, Badge, Flex, Text, HStack, useColorMode} from '@chakra-ui/react';
import {TbBed, TbRuler} from 'react-icons/tb';
import Link from 'next/link';
import Image from 'next/image';

interface PropertyCardProps {
    property: any;
    onReview?: (property: any) => void;
}

const PropertyCard = ({property, onReview}: PropertyCardProps) => {
    const {
        announcementId,
        price,
        currency,
        city,
        town,
        street,
        rooms,
        area,
        floor,
        floors,
        mainImage,
        propertyType,
        createdAt,
        isPremium,
    } = property;

    const formattedPrice = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency || 'USD',
    }).format(price);

    const formattedDate = new Date(createdAt).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const {colorMode} = useColorMode();

    const handleClick = () => {
        if (onReview) onReview(property);
    };

    const cardBgColor = colorMode === 'light' ? 'white' : 'gray.800';
    const textColor = colorMode === 'light' ? 'gray.800' : 'whiteAlpha.900';
    const priceColor = colorMode === 'light' ? 'green.600' : 'green.400';

    return (
        <Box
            marginBottom="2rem"
            backgroundColor={cardBgColor}
            borderRadius="8px"
            overflow="hidden"
            boxShadow="lg"
            maxWidth="350px"
            _hover={{ transform: 'scale(1.05)', transition: '0.3s ease-in-out' }}
            cursor={onReview ? 'pointer' : 'default'}
            onClick={handleClick}
        >

                <Box as="a" position="relative" display="block">
                    <Box position="relative" width="100%" height="0" paddingBottom="62.5%">
                        <Image
                            src={mainImage}
                            alt="Property Image"
                            layout="fill"
                            objectFit="cover"
                            style={{borderTopLeftRadius: 8, borderTopRightRadius: 8}}
                        />
                        <Box position="absolute" top="1rem" left="1rem">
                            <Badge colorScheme={isPremium ? 'purple' : 'green'}>
                                {isPremium ? 'Premium' : 'For Sale'}
                            </Badge>
                        </Box>
                        <Box
                            position="absolute"
                            bottom="0"
                            width="100%"
                            padding="0.5rem 1rem"
                            bgGradient="linear(to-t, rgba(0,0,0,0.6), transparent)"
                            color="whiteAlpha.800"
                        >
                            <Text fontSize="2xl" fontWeight="medium">
                                {formattedPrice} {currency}
                            </Text>
                        </Box>
                    </Box>
                </Box>


            <Box padding="1rem">
                <Text fontSize="xl" fontWeight="medium" color={textColor} marginBottom="0.5rem">
                    {city}, {town}, {street}
                </Text>

                <HStack spacing="1.3rem" marginTop="0.5rem">
                    <Flex alignItems="center" gap="0.3rem">
                        <TbBed/>
                        {rooms} Rooms
                    </Flex>
                    <Flex alignItems="center" gap="0.3rem">
                        <TbRuler/>
                        {area} m²
                    </Flex>
                </HStack>

                {propertyType === 'apartment' ? (
                    <Text marginTop="0.5rem" color={textColor}>
                        Floor: {floor}
                    </Text>
                ) : propertyType === 'villa' || propertyType === 'yard house' ? (
                    <Text marginTop="0.5rem" color={textColor}>
                        Floors: {floors}
                    </Text>
                ) : null}

                <Text marginTop="1rem" fontSize="sm" color={colorMode === 'light' ? 'gray.500' : 'gray.300'}>
                    {formattedDate}
                </Text>
            </Box>
        </Box>
    );
};

export default PropertyCard;
