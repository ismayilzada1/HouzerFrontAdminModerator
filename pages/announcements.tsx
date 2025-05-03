import React, { useState } from 'react';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import {Box, SimpleGrid, useDisclosure, Icon, Text, useColorModeValue} from '@chakra-ui/react';
import PropertyCard from '/components/propertyCard';
import ReviewModal from '/components/ReviewModal';
import { getPendingAnnouncements } from '/services/listingService';
import { AiOutlineInfoCircle } from 'react-icons/ai';

const Announcements = ({
                           pendingAnnouncements,
                       }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
    const [announcements, setAnnouncements] = useState(pendingAnnouncements);
    const [selected, setSelected] = useState(null);
    const { isOpen, onOpen, onClose } = useDisclosure();

    const handleReview = (announcement: any) => {
        setSelected(announcement);
        onOpen();
    };

    const handleSubmit = async (action: 'accept' | 'reject', reason?: string) => {
        await fetch(`/api/announcements/${selected.id}/${action}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reason ? { reason } : {}),
        });

        setAnnouncements((prev) => prev.filter((a) => a.id !== selected.id));
        setSelected(null); // Clear the selected property
        onClose(); // Close the modal
    };

    // Handle modal close, resetting the state
    const handleClose = () => {
        setSelected(null); // Clear the selected property
        onClose(); // Close the modal
    };

    const bg = useColorModeValue('gray.50', 'gray.700');
    const borderColor = useColorModeValue('gray.200', 'gray.600');
    const iconColor = useColorModeValue('#4299E1', '#63B3ED');
    const textColor = useColorModeValue('gray.600', 'gray.300');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');

    return (
        <Box maxW="1280px" mx="auto" p={6}>


            {announcements.length === 0 ? (

                <Box
                    textAlign="center"
                    fontSize="lg"
                    color={textColor}
                    mt={12}
                    p={6}
                    border="1px"
                    borderColor={borderColor}
                    borderRadius="md"
                    bg={bg}
                >
                    <Box display="flex" justifyContent="center" mb={2}>
                        <AiOutlineInfoCircle size={32} color={iconColor} />
                    </Box>
                    <Text fontWeight="semibold">No current pending announcements</Text>
                    <Text fontSize="sm" color={subTextColor}>
                        Check back later to review new property listings.
                    </Text>
                </Box>

            ) : (
                <SimpleGrid columns={[1, 1, 2, 3]} spacing={6}>
                    {announcements.map((a) => (
                        <PropertyCard key={a.id} property={a} onReview={handleReview} />
                    ))}
                </SimpleGrid>
            )}

            {selected && (
                <ReviewModal
                    isOpen={isOpen}
                    onClose={handleClose}
                    announcement={selected}
                    onSubmit={handleSubmit}
                />
            )}
        </Box>
    );
};

export default Announcements;

export const getServerSideProps: GetServerSideProps = async () => {
    const { success, pendingAnnouncements } = await getPendingAnnouncements();

    if (!success) {
        return {
            notFound: true,
        };
    }

    return {
        props: {
            pendingAnnouncements,
        },
    };
};
