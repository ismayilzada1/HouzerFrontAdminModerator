import React, { useState, useEffect } from 'react';
import { Box, SimpleGrid, useDisclosure, Text, useColorModeValue } from '@chakra-ui/react';
import PropertyCard from '/components/propertyCard';
import ReportedAnnouncementReviewModal from '/components/ReportedAnnouncementReviewModal';
import { AiOutlineInfoCircle } from 'react-icons/ai';
import PageHeader from "../components/page-header";
import useSearchStore from "../lib/searchStore";
import { getReportedAnnouncements } from '/services/listingService';
import {withAuth} from "../lib/withAuth";

const ReportedAnnouncements = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);
    const { isOpen, onOpen, onClose } = useDisclosure();
    const searchTerm = useSearchStore((state) => state.searchTerm);

    useEffect(() => {
        const fetchData = async () => {
            const { success, reportedAnnouncements } = await getReportedAnnouncements();
            if (success && Array.isArray(reportedAnnouncements)) {
                setAnnouncements(reportedAnnouncements);
            } else {
                setAnnouncements([]);
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    const handleReview = (announcement: any) => {
        setSelected(announcement);
        onOpen();
    };

    const handleSubmit = async (action: 'ignore' | 'reject', reason?: string) => {

        setAnnouncements((prev) => prev.filter((a) => a.announcementId !== selected.announcementId));
        setSelected(null);
        onClose();
    };

    const handleClose = () => {
        setSelected(null);
        onClose();
    };

    const bg = useColorModeValue('gray.50', 'gray.700');
    const borderColor = useColorModeValue('gray.200', 'gray.600');
    const iconColor = useColorModeValue('#4299E1', '#63B3ED');
    const textColor = useColorModeValue('gray.600', 'gray.300');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');

    const filteredAnnouncements = searchTerm
        ? announcements.filter((announcement) => {
            const term = searchTerm.toLowerCase();
            return (
                announcement.name?.toLowerCase().includes(term) ||
                announcement.email?.toLowerCase().includes(term) ||
                announcement.phoneNumber?.toLowerCase().includes(term)
            );
        })
        : announcements;

    return (
        <Box maxW="1280px" mx="auto" p={6}>
            {loading ? (
                <Text textAlign="center" mt={12}>Loading...</Text>
            ) : filteredAnnouncements.length === 0 ? (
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
                    <Text fontWeight="semibold">No current reported announcements</Text>
                    <Text fontSize="sm" color={subTextColor}>
                        Check back later to review new reported property listings.
                    </Text>
                </Box>
            ) : (
                <>
                    <Box mb={6}>
                        <PageHeader>
                            <PageHeader.Title>Reported Announcements</PageHeader.Title>
                            <PageHeader.Description>
                                Please refresh the page by pressing F5 to get the newest announcements
                            </PageHeader.Description>
                        </PageHeader>
                    </Box>

                    <SimpleGrid columns={[1, 1, 2, 3]} spacing={6}>
                        {filteredAnnouncements.map((a) => (
                            <PropertyCard key={a.id} property={a} onReview={handleReview} />
                        ))}
                    </SimpleGrid>
                </>
            )}

            {selected && (
                <ReportedAnnouncementReviewModal
                    isOpen={isOpen}
                    onClose={handleClose}
                    announcement={selected}
                    onSubmit={handleSubmit}
                />
            )}
        </Box>
    );
};


export default withAuth(ReportedAnnouncements, ['admin','moderator']);
