import React from 'react';
import { Card, CardBody, CardFooter, Image, Heading, Text, Button } from '@chakra-ui/react';
import { useRouter } from 'next/router';

type AgencyCardProps = {
    id: string;
    name: string;
    description: string;
    profileImage: string;
    announcementCount: number;
    onReview: () => void;  // Added onReview as a prop
};

const AgencyCard: React.FC<AgencyCardProps> = ({
                                                   id,
                                                   name,
                                                   description,
                                                   profileImage,
                                                   announcementCount,
                                                   onReview,  // Destructure the onReview function here
                                               }) => {
    const router = useRouter();

    const handleViewDetails = () => {
        router.push(`/agencies/${id}`);
    };

    return (
        <Card boxShadow="lg" borderRadius="md" overflow="hidden">
            <Image src={profileImage} alt={name} objectFit="cover" height="200px" width="100%" />
            <CardBody>
                <Heading as="h3" size="lg" mb={2}>
                    {name}
                </Heading>
                <Text fontSize="md" color="gray.600" mb={4}>
                    {description}
                </Text>
                <Text fontSize="sm" color="gray.500">
                    {announcementCount} Announcements
                </Text>
            </CardBody>
            <CardFooter>
                <Button size="sm" onClick={onReview} colorScheme="blue">
                    Review
                </Button>
            </CardFooter>
        </Card>
    );
};

export default AgencyCard;
