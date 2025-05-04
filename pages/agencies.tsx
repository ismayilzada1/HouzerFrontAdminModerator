import React, { useEffect, useState } from 'react';
import { Box, SimpleGrid, useColorModeValue, Text, Spinner } from '@chakra-ui/react';
import { AiOutlineInfoCircle } from 'react-icons/ai';
import PageHeader from '../components/page-header';
import AgencyCard from '../components/AgencyCard';
import { getAllAgencies } from '../services/agencyService';

const Agencies = () => {
    const [agencyList, setAgencyList] = useState([]);
    const [loading, setLoading] = useState(true);

    const bg = useColorModeValue('gray.50', 'gray.700');
    const borderColor = useColorModeValue('gray.200', 'gray.600');
    const iconColor = useColorModeValue('#4299E1', '#63B3ED');
    const textColor = useColorModeValue('gray.600', 'gray.300');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');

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

    return (
        <Box maxW="1280px" mx="auto" p={6}>


            {loading ? (
                <Box textAlign="center" mt={12}>
                    <Spinner size="xl" color="blue.400" />
                </Box>
            ) : !agencyList || agencyList.length === 0 ? (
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

                <Box mb={6}>
                    <PageHeader>
                        <PageHeader.Title>Pending Agencies</PageHeader.Title>
                        <PageHeader.Description>
                            Please be careful when reviewing agencies.
                        </PageHeader.Description>
                    </PageHeader>
                </Box>

                <SimpleGrid columns={[1, 1, 2, 3]} spacing={6}>
                    {agencyList?.map((agency) => (
                        <AgencyCard
                            key={agency.id}
                            id={agency.id}
                            name={agency.name}
                            description={agency.description}
                            profileImage={agency.profileImage}
                            announcementCount={agency.announcementCount}
                        />
                    ))}
                </SimpleGrid>
                </>
            )}
        </Box>
    );
};

export default Agencies;
