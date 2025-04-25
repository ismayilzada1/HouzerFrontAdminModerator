import React, { useState } from 'react';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { Box, SimpleGrid, useDisclosure } from '@chakra-ui/react';
import PropertyCard from '/components/propertyCard';
import ReviewModal from '/components/ReviewModal';
import { getPendingAnnouncements } from '/services/listingService';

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

    return (
        <Box maxW="1280px" mx="auto" p={6}>
            <SimpleGrid columns={[1, 1, 2, 3]} spacing={6}>
                {announcements.map((a) => (
                    <PropertyCard key={a.id} property={a} onReview={handleReview} />
                ))}
            </SimpleGrid>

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
