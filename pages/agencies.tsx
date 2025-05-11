import React, { useEffect, useState } from 'react';
import {
    Box,
    SimpleGrid,
    useColorModeValue,
    Text,
    Spinner,
    useDisclosure,
} from '@chakra-ui/react';
import { AiOutlineInfoCircle } from 'react-icons/ai';
import PageHeader from '../components/page-header';
import AgencyCard from '../components/AgencyCard';
import ReviewAgencyModal from '../components/ReviewAgencyModal';
import { getAllAgencies } from '../services/agencyService';
import useSearchStore from "../lib/searchStore";
import {withAuth} from "../lib/withAuth";

const Agencies = () => {
    const [agencyList, setAgencyList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedAgency, setSelectedAgency] = useState(null);

    const { isOpen, onOpen, onClose } = useDisclosure();

    const bg = useColorModeValue('gray.50', 'gray.700');
    const borderColor = useColorModeValue('gray.200', 'gray.600');
    const iconColor = useColorModeValue('#4299E1', '#63B3ED');
    const textColor = useColorModeValue('gray.600', 'gray.300');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');

    const searchTerm = useSearchStore((state) => state.searchTerm);

    useEffect(() => {
        const fetchAgencies = async () => {
            const { success, agencies } = await getAllAgencies();
            if (success) {
                setAgencyList(agencies);
            }
            setLoading(false);
        };
        fetchAgencies();
    }, []);

    const handleReviewClick = (agency) => {
        setSelectedAgency(agency);
        onOpen();
    };

    const handleReviewSubmit = async (action, reason) => {
        await fetch(`/api/agencies/${selectedAgency.id}/${action}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reason ? { reason } : {}),
        });

        setAgencyList((prev) =>
            prev.filter((a) => a.id !== selectedAgency.id)
        );
        setSelectedAgency(null);
        onClose();
    };

    const filteredAgencies = searchTerm
        ? agencyList.filter((agency) => {
            const term = searchTerm.toLowerCase();
            return (
                agency.name?.toLowerCase().includes(term) ||
                agency.email?.toLowerCase().includes(term) ||
                agency.phoneNumber?.toLowerCase().includes(term)
            );
        })
        : agencyList;

    return (
        <Box maxW="1280px" mx="auto" p={6}>
            {loading ? (
                <Box textAlign="center" mt={12}>
                    <Spinner size="xl" color="blue.400" />
                </Box>
            ) : !filteredAgencies || filteredAgencies.length === 0 ? (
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
                    <Text fontWeight="semibold">No pending agencies currently</Text>
                    <Text fontSize="sm" color={subTextColor}>
                        Please come back later.
                    </Text>
                </Box>
            ) : (
                <>

                    <Box mb={10}>
                        <PageHeader>
                            <PageHeader.Title>Pending Agencies</PageHeader.Title>
                            <PageHeader.Description>
                                Use the search bar above to find a agency account by name, email, or phone number.
                            </PageHeader.Description>
                        </PageHeader>
                    </Box>

                    <SimpleGrid columns={[1, 1, 2, 3]} spacing={6}>
                        {filteredAgencies.map((agency) => (
                            <AgencyCard
                                key={agency.id}
                                id={agency.id}
                                name={agency.name}
                                description={agency.description}
                                profileImage={agency.profileImage}
                                announcementCount={agency.announcementCount}
                                onReview={() => handleReviewClick(agency)}  // Pass onReview to each AgencyCard
                            />
                        ))}
                    </SimpleGrid>

                    {selectedAgency && (
                        <ReviewAgencyModal
                            isOpen={isOpen}
                            onClose={() => {
                                setSelectedAgency(null);
                                onClose();
                            }}
                            agency={selectedAgency}
                            onSubmit={handleReviewSubmit}
                        />
                    )}
                </>
            )}
        </Box>
    );
};


export default withAuth(Agencies, ['admin','moderator']);
